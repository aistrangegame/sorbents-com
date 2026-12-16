/* Inside the mat: the WebGL engine.
   One clock, one state. Everything drawn is a function of (chapter, liquid clock T, rain clock, eased dials).
   three.js r187 (MIT), vendored in ../vendor. All shaders are ours; the value noise is a plain hash lattice.
   No numbers shown to the reader come from here: sizes and speeds below are picture tuning, not product figures. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Mesh, Points,
  PlaneGeometry, BoxGeometry, SphereGeometry, TextureLoader, RepeatWrapping, LinearMipmapLinearFilter,
  LinearFilter, NoColorSpace, LinearSRGBColorSpace, NoBlending, Vector3, Color, DoubleSide, AdditiveBlending, NormalBlending
} from '../vendor/three.module.js';

const HX = 1.25;                // half width of the mat sample
const Y_TOP = 0.55, Y_MID = 0.27, Y_BOT = -0.55, Y_FLOOR = -0.65;   // layers are drawn thicker than true so each can be seen
const TOP_LIFT = 0.6, BAR_DROP = 0.45, Y_GROUND = -1.3;
const BG = [0x05 / 255, 0x17 / 255, 0x0c / 255];          // night ground, under #0B2A18 so the lit floor can glow up to it

const LIQUIDS = {
  oil:     { deep: '#221105', mid: '#7c4310', glow: '#ffb03a', speed: 1.0 },
  water:   { deep: '#0c3470', mid: '#2f7fd0', glow: '#8fd2ff', speed: 1.55 },
  coolant: { deep: '#55520a', mid: '#c2be1c', glow: '#f3f56a', speed: 1.3 }
};

/* chapter table. cam/tgt are for a wide stage; portrait is derived in frame(). */
const CH = [
  { id: 'drop', body: 0,     cam: [0.0, 2.3, 2.5],   tgt: [0, 0.55, 0.0],   dissolve: 0, cut: 9, cutX: 9, explode: 0, cap: 1.25, startT: -1.25, enter: 'drop', still: -0.07,
    p: { cam: [0.0, 2.7, 2.3], tgt: [0, 0.55, 0.25] } },
  { id: 'top', body: 0,      cam: [0.55, 1.42, 1.3], tgt: [0, 0.42, 0],     dissolve: 1, cut: 9, cutX: 9, explode: 0, cap: 2.6, startT: 0.15, minT: 0.15, still: 2.3,
    p: { cam: [0.4, 1.75, 1.35] } },
  { id: 'wick', body: 1,     cam: [0.55, 0.3, 3.1],  tgt: [0, -0.02, 0.2],  dissolve: 1, cut: 0.2, cutX: 9, explode: 0, cap: 99, startT: 1.0, minT: 1.0, still: 5.4,
    p: { cam: [0.35, 0.5, 3.7] } },
  { id: 'layers', body: 1,   cam: [2.1, 1.2, 4.6],   tgt: [0.3, 0.02, 0.1],   dissolve: 1, cut: 0.3, cutX: 9, explode: 1, cap: 99, startT: 20, minT: 5, labels: 1, still: 20,
    p: { cam: [1.75, 1.35, 5.4], cutX: 0.8, tgt: [-0.12, 0.3, 0.1] } },
  { id: 'liquids', body: 1,  cam: [1.0, 0.7, 3.5],   tgt: [0, 0.0, 0.2],    dissolve: 1, cut: 0.2, cutX: 9, explode: 0, cap: 99, startT: 20, minT: 5, user: 1, still: 20,
    p: { cam: [0.5, 0.8, 3.9] } },
  { id: 'rain', body: 1,     cam: [1.5, 1.9, 3.5],   tgt: [0, 0.3, 0],      dissolve: 1, cut: 0.25, cutX: 9, explode: 0, cap: 99, startT: 20, minT: 20, outdoor: 1, still: 20,
    p: { cam: [1.1, 2.2, 4.3] } },
  { id: 'concrete', body: 1, cam: [1.6, 2.0, 3.5],   tgt: [0, 0.35, 0],     dissolve: 1, cut: 0.6, cutX: 9, explode: 0, cap: 99, startT: -1.0, enter: 'drop', surface: 'concrete', user: 1, still: 20,
    p: { cam: [0.85, 2.5, 4.9], tgt: [0, 0.15, -0.3] } },
  { id: 'sandbox', body: 1,  cam: [1.7, 1.25, 4.3],  tgt: [0, 0.0, 0.1],    dissolve: 1, cut: 0.3, cutX: 9, explode: 0, cap: 99, startT: -1.0, minT: 5, user: 1, sandbox: 1, still: 20,
    p: { cam: [1.6, 1.4, 5.2], cutX: 0.8, tgt: [-0.2, 0.0, 0.1] } }
];

const NOISE = /* glsl */`
float h31(vec3 p){ p=fract(p*0.3183099+vec3(0.71,0.113,0.419)); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn2(vec2 x){ vec2 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm2(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<4;i++){ s+=a*vn2(p); p=p*2.03+17.1; a*=0.5; } return s; }
`;

/* how full a point of the mat is: the one rule the fibres and the beads share */
const SAT = /* glsl */`
uniform float uRt,uDt,uTopKeep,uRc,uDc,uPool,uRainWet;
float satAt(vec3 p,float layer,float lead){
  float dxz=length(p.xz);
  if(layer<0.5){
    float col=1.0-smoothstep(uRt*(0.7+lead*0.6),uRt*(1.12+lead*0.6)+0.02,dxz);
    float dep=smoothstep(${Y_TOP.toFixed(2)}-uDt-0.05,${Y_TOP.toFixed(2)}-uDt+0.03,p.y);
    return col*dep*uTopKeep;
  }
  float ry=${Y_MID.toFixed(2)}-p.y;
  float pool=1.0+uPool*smoothstep(0.45,0.8,ry);
  float d=length(vec2(dxz/(uRc*pool+1e-4),ry/(uDc+1e-4)));
  return (1.0-smoothstep(0.52+lead*0.5,1.0+lead*0.5,d))*step(1e-3,uRc);
}
float rainAt(vec3 p,float layer,float rnd){
  if(layer>0.5) return 0.0;
  float m=vn3(vec3(p.xz*2.6,3.7))*0.72+rnd*0.28;
  return smoothstep(m-0.12,m+0.1,uRainWet*1.15)*smoothstep(0.3,0.46,p.y);
}
`;

function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const sm = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const eo = (x) => { x = clamp(x, 0, 1); return 1 - Math.pow(1 - x, 3); };
const col = (hex) => new Color(hex);

/* ---------- the fibres: every fibre a ribbon that faces the eye and is shaded as a round thread ---------- */
function buildFibres(nTop, nCore) {
  const R = rng(20261216);
  const fibres = [];
    const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
  function walk(layer) {
    const top = layer === 0, y0 = top ? Y_MID : Y_BOT, y1 = top ? Y_TOP : Y_MID;
    const K = 7, S = top ? 17 : 15, step = top ? 0.2 : 0.21;
    let x = (R() * 2 - 1) * (HX + 0.3), z = (R() * 2 - 1) * (HX + 0.3), y = y0 + R() * (y1 - y0);
    let h = R() * 6.283, pitch = (R() - 0.5) * (top ? 0.5 : 1.3);
    const needle = top && R() < 0.16;            // needle-punched: some fibres are driven down through the layer
    const P = [];
    for (let k = 0; k < K; k++) {
      P.push([x, y, z]);
      h += (R() - 0.5) * (top ? 1.3 : 2.0); pitch += (R() - 0.5) * (top ? 0.6 : 1.5); pitch = clamp(pitch, -1.2, 1.2);
      let dy = Math.sin(pitch) * step * (top ? 0.45 : 0.8);
      if (needle && (k === 2 || k === 3)) dy = (k === 2 ? -1 : 1) * (y1 - y0) * 0.8;
      x += Math.cos(h) * Math.cos(pitch) * step; z += Math.sin(h) * Math.cos(pitch) * step; y += dy;
      if (y > y1 - 0.006) { y = y1 - 0.006 - R() * 0.02; pitch = -Math.abs(pitch); } if (y < y0 + 0.006) { y = y0 + 0.006 + R() * 0.02; pitch = Math.abs(pitch); }
    }
    const pts = [];
    for (let s = 0; s < S; s++) {
      const u = s / (S - 1) * (K - 3), i = Math.min(K - 4, Math.floor(u)), t = u - i;
      pts.push([0, 1, 2].map(c => cr(P[i][c], P[i + 1][c], P[i + 2][c], P[i + 3][c], t)));
    }
    let c;
    if (top) { const g = 0.17 + R() * 0.2; c = [g, g, g * 1.04]; if (R() < 0.06) c = [0.5, 0.5, 0.52]; }       // BSM: dark grey needle-punched felt
    else { const g = 0.46 + R() * 0.2; c = [g, g, g * 1.02]; }
    return { pts, layer, rnd: R(), rad: top ? 0.0042 + R() * 0.0034 : 0.0024 + R() * 0.0022, c };
  }
  const total = nTop + nCore;
  for (let i = 0; i < total; i++) fibres.push(walk((i * nTop / total | 0) !== ((i + 1) * nTop / total | 0) ? 0 : 1));   // interleaved, so drawing fewer thins both layers evenly
  let nv = 0, ni = 0; for (const f of fibres) { nv += f.pts.length * 2; ni += (f.pts.length - 1) * 6; }
  const pos = new Float32Array(nv * 3), tan = new Float32Array(nv * 3), info = new Float32Array(nv * 4), colr = new Float32Array(nv * 3), idx = new Uint32Array(ni);
  let v = 0, q = 0; const beadsSrc = [];
  for (const f of fibres) {
    const S = f.pts.length;
    for (let s = 0; s < S; s++) {
      const a = f.pts[Math.max(0, s - 1)], b = f.pts[Math.min(S - 1, s + 1)], p = f.pts[s];
      let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2]; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l;
      for (let side = -1; side <= 1; side += 2) {
        pos.set(p, v * 3); tan.set([tx, ty, tz], v * 3); info.set([side, f.layer, f.rnd, f.rad], v * 4); colr.set(f.c, v * 3);
        v++;
      }
      if (s < S - 1) { const o = v - 2; idx.set([o, o + 1, o + 2, o + 1, o + 3, o + 2], q); q += 6; }
      if (s % 2 === 1) beadsSrc.push([p[0], p[1], p[2], f.layer, f.rnd]);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('aTan', new BufferAttribute(tan, 3));
  g.setAttribute('aInfo', new BufferAttribute(info, 4)); g.setAttribute('aColor', new BufferAttribute(colr, 3));
  g.setIndex(new BufferAttribute(idx, 1));
  return { geometry: g, indexCount: ni, beadsSrc, R };
}

export function createEngine({ canvas, textureUrl, coarse = false, onFrame = null, forceDpr = 0, quality = 0 }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false });
  const gl = renderer.getContext();
  if (!gl || typeof WebGL2RenderingContext === 'undefined' || !(gl instanceof WebGL2RenderingContext)) { renderer.dispose(); throw new Error('webgl2'); }
  renderer.outputColorSpace = LinearSRGBColorSpace;      // our shaders write display colour themselves
  renderer.setClearColor(new Color().setRGB(BG[0], BG[1], BG[2], LinearSRGBColorSpace), 1);
  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.05, 40);

  /* shared uniforms */
  const U = {
    uTime: { value: 0 }, uCam: { value: new Vector3() }, uPx: { value: 800 }, uBg: { value: new Vector3(...BG) },
    uFog: { value: new Vector3(2, 7, 0) }, uLight: { value: new Vector3(-0.45, 0.85, 0.55).normalize() },
    uExplode: { value: 0 }, uMatX: { value: 0 }, uCut: { value: HX + 0.4 }, uCutX: { value: 9 }, uOutdoor: { value: 0 }, uAmount: { value: 1 },
    uRt: { value: 0 }, uDt: { value: 0 }, uTopKeep: { value: 1 }, uRc: { value: 0 }, uDc: { value: 0 }, uPool: { value: 0 }, uRainWet: { value: 0 },
    uLiqDeep: { value: col(LIQUIDS.oil.deep) }, uLiqMid: { value: col(LIQUIDS.oil.mid) }, uLiqGlow: { value: col(LIQUIDS.oil.glow) },
    uWatDeep: { value: col(LIQUIDS.water.deep) }, uWatGlow: { value: col(LIQUIDS.water.glow) }, uFront: { value: 1 }
  };
  const mk = (extra) => Object.assign({}, U, extra);

  /* fibres */
  const tier = quality || (coarse ? 1 : 2);
  const F = buildFibres(tier >= 2 ? 2600 : 1900, tier >= 2 ? 4200 : 3000);
  const fibreMat = new ShaderMaterial({
    uniforms: mk({}), side: DoubleSide, alphaToCoverage: true, transparent: true, blending: NoBlending,
    vertexShader: /* glsl */`
      attribute vec3 aTan; attribute vec4 aInfo; attribute vec3 aColor;
      uniform vec3 uCam; uniform float uTime,uPx,uExplode,uMatX;
      varying vec3 vT,vV,vCol,vRest; varying float vAcross,vSat,vRain,vLayer,vFade,vDist,vRnd;
      ${NOISE}${SAT}
      void main(){
        float side=aInfo.x, layer=aInfo.y, rnd=aInfo.z, rad=aInfo.w;
        vec3 rest=position; vec3 wp=rest;
        wp.y+= layer<0.5 ? uExplode*${TOP_LIFT.toFixed(2)} : 0.0; wp.x+=uMatX;
        wp.y+=0.0035*sin(uTime*0.9+rnd*40.0+rest.x*3.0);
        vec3 V=normalize(uCam-wp); vec3 S=normalize(cross(aTan,V));
        vec4 mv=viewMatrix*vec4(wp,1.0);
        float minR=0.75*(-mv.z)/uPx; float r=max(rad,minR);
        vFade=clamp(rad/r,0.0,1.0);
        wp+=S*side*r;
        float lead=(rnd-0.5)*0.55+(vn3(rest*4.0)-0.5)*0.6;
        vSat=satAt(rest,layer,lead); vRain=rainAt(rest,layer,rnd);
        vT=aTan; vV=V; vCol=aColor; vRest=rest; vAcross=side; vLayer=layer; vRnd=rnd; vDist=-mv.z;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uBg,uFog,uLight,uLiqDeep,uLiqMid,uLiqGlow,uWatDeep,uWatGlow; uniform float uCut,uCutX,uOutdoor,uAmount,uFront;
      varying vec3 vT,vV,vCol,vRest; varying float vAcross,vSat,vRain,vLayer,vFade,vDist,vRnd;
      void main(){
        if(vRest.z>uCut+(vRnd-0.5)*0.07) discard;
        if(abs(vRest.x)>min(${(HX + 0.02).toFixed(2)},uCutX+(vRnd-0.5)*0.07)||vRest.z<-${(HX + 0.02).toFixed(2)}) discard;
        float c=vAcross; vec3 T=normalize(vT), V=normalize(vV), L=uLight;
        vec3 S=normalize(cross(T,V)); vec3 Nf=normalize(cross(S,T));
        vec3 N=normalize(S*c*0.92+Nf*sqrt(max(0.0,1.0-c*c*0.85)));
        float w=vSat*uAmount;
        vec3 base=mix(vCol*mix(1.0,0.5,uOutdoor),vec3(0.9,0.9,0.87)*(0.9+0.1*vRnd),uOutdoor*vLayer);
        float e1=smoothstep(0.0,0.2,w), e2=smoothstep(0.1,0.55,w);
        vec3 wet=mix(uLiqMid,uLiqDeep,e2);
        vec3 alb=mix(base,wet,e1*0.96);
        alb=mix(alb,mix(alb*0.45,uWatDeep,0.35),vRain*0.8);
        float gloss=max(w,vRain);
        float dif=max(dot(N,L),0.0)*0.72+0.2;
        float depth=mix(0.72,1.0,smoothstep(${Y_BOT.toFixed(2)},${Y_TOP.toFixed(2)},vRest.y));
        vec3 amb=mix(vec3(0.05,0.22,0.11),vec3(0.62,0.66,0.64),N.y*0.5+0.5);
        vec3 colr=alb*(dif*vec3(1.0,0.97,0.9)+amb*0.42)*depth;
        vec3 H=normalize(L+V); float th=dot(T,H); float sp=sqrt(max(0.0,1.0-th*th));
        float spec=pow(sp,mix(26.0,120.0,gloss))*(0.12+1.25*gloss)*(1.0-c*c*0.6);
        colr+=spec*mix(vec3(1.0),mix(uLiqGlow,uWatGlow,step(w,vRain)),0.55*gloss);
        colr+=uLiqGlow*e1*(1.0-e2)*0.38*uFront;
        float fog=smoothstep(uFog.x,uFog.y,vDist); colr=mix(colr,uBg,fog*0.94);
        float edge=1.0-smoothstep(1.0-fwidth(c)*1.6,1.0,abs(c));
        float a=edge*mix(0.8,1.0,vFade)*smoothstep(0.08,0.4,vDist);
        if(a<0.02) discard;
        gl_FragColor=vec4(colr,a);
      }`
  });
  const fibres = new Mesh(F.geometry, fibreMat); fibres.frustumCulled = false; fibres.renderOrder = 1; scene.add(fibres);


  /* the body of each layer: a soft backing behind its fibres, so the section reads from across a room */
  const bodyMat = (layer) => new ShaderMaterial({
    uniforms: mk({ uLayer: { value: layer }, uBody: { value: 0 } }), transparent: true, depthWrite: false,
    vertexShader: /* glsl */`
      uniform float uExplode,uMatX,uCut,uCutX,uLayer; varying vec3 vRest,vN; varying float vDist;
      void main(){ vec3 r=position; r.z=min(r.z,uCut); float cx=min(${HX.toFixed(2)},uCutX); r.x=clamp(r.x,-cx,cx); vRest=r; vN=normal;
        vec3 wp=r; wp.y+= uLayer<0.5 ? uExplode*${TOP_LIFT.toFixed(2)} : 0.0; wp.x+=uMatX;
        vec4 mv=viewMatrix*vec4(wp,1.0); vDist=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: /* glsl */`
      uniform vec3 uBg,uFog,uLiqDeep,uLiqMid,uLiqGlow,uWatDeep; uniform float uLayer,uBody,uOutdoor,uAmount,uFront;
      varying vec3 vRest,vN; varying float vDist;
      ${NOISE}${SAT}
      void main(){
        vec3 p=vRest; vec3 N=normalize(vN);
        float lead=(vn3(p*4.0)-0.5)*0.6+(vn3(p*15.0)-0.5)*0.22;
        float w=satAt(p,uLayer,lead)*uAmount; float rw=rainAt(p,uLayer,0.5);
        vec3 base= uLayer<0.5 ? mix(vec3(0.24,0.24,0.26),vec3(0.07),uOutdoor) : mix(vec3(0.5,0.5,0.52),vec3(0.86,0.87,0.83),uOutdoor);
        float grain=0.72+0.28*vn3(p*vec3(26.0,70.0,26.0))+0.12*(vn3(p*vec3(90.0,40.0,90.0))-0.5);
        vec3 c=base*grain;
        float vein=vn3(p*vec3(9.0,22.0,9.0)); float e1=smoothstep(0.0,0.2,w), e2=smoothstep(0.1,0.55,w)*(0.78+0.22*vein);
        c=mix(c,mix(uLiqMid,uLiqDeep,e2),e1*0.97);
        c=mix(c,mix(c*0.5,uWatDeep,0.4),rw*0.8);
        c*= N.z>0.5 ? 0.8 : N.y>0.5 ? 0.96 : 0.52;
        c+=uLiqGlow*e1*(1.0-e2)*0.2*uFront;
        float fog=smoothstep(uFog.x,uFog.y,vDist); c=mix(c,uBg,fog*0.94);
        gl_FragColor=vec4(c,uBody*mix(0.86,0.95,smoothstep(0.0,0.4,max(w,rw))));
      }`
  });
  const bodyTopMat = bodyMat(0), bodyCoreMat = bodyMat(1);
  const bodyTop = new Mesh(new BoxGeometry(HX * 2, Y_TOP - Y_MID - 0.01, HX * 2).translate(0, (Y_TOP + Y_MID) / 2, 0), bodyTopMat);
  const bodyCore = new Mesh(new BoxGeometry(HX * 2, Y_MID - Y_BOT - 0.01, HX * 2).translate(0, (Y_MID + Y_BOT) / 2, 0), bodyCoreMat);
  bodyTop.frustumCulled = bodyCore.frustumCulled = false; bodyTop.renderOrder = -2; bodyCore.renderOrder = -3; scene.add(bodyTop, bodyCore);

  /* beads: liquid held where fibres cross */
  const nb = F.beadsSrc.length, bp = new Float32Array(nb * 3), bi = new Float32Array(nb * 3);
  { const R = rng(77); const order = F.beadsSrc.map((b, i) => [R(), i]).sort((a, b) => a[0] - b[0]);
    order.forEach(([, i], k) => { const b = F.beadsSrc[i]; bp.set([b[0] + (R() - 0.5) * 0.02, b[1] + (R() - 0.5) * 0.012, b[2] + (R() - 0.5) * 0.02], k * 3); bi.set([b[3], b[4], R()], k * 3); }); }
  const bg = new BufferGeometry(); bg.setAttribute('position', new BufferAttribute(bp, 3)); bg.setAttribute('aInfo', new BufferAttribute(bi, 3));
  const beadMat = new ShaderMaterial({
    uniforms: mk({}), alphaToCoverage: true, transparent: true, blending: NoBlending,
    vertexShader: /* glsl */`
      attribute vec3 aInfo; uniform vec3 uCam; uniform float uTime,uPx,uExplode,uMatX,uAmount,uCut,uCutX;
      varying float vSat,vRain,vDist,vK;
      ${NOISE}${SAT}
      void main(){
        float layer=aInfo.x, rnd=aInfo.y, k=aInfo.z; vec3 rest=position; vec3 wp=rest;
        wp.y+= layer<0.5 ? uExplode*${TOP_LIFT.toFixed(2)} : 0.0; wp.x+=uMatX;
        float lead=(rnd-0.5)*0.55+(vn3(rest*4.0)-0.5)*0.6;
        float s=satAt(rest,layer,lead)*uAmount; float rw=rainAt(rest,layer,rnd)*step(0.55,k);
        vSat=s; vRain=rw; vK=k;
        vec4 mv=viewMatrix*vec4(wp,1.0); vDist=-mv.z;
        float show=max(smoothstep(0.3,0.85,s)*step(0.45,k),rw);
        float cutOk=step(rest.z,uCut-0.01)*step(abs(rest.x),min(${HX.toFixed(2)},uCutX-0.01))*step(-${HX.toFixed(2)},rest.z);
        float rad=mix(0.006,0.017,k*k)*(0.9+0.1*sin(uTime*1.7+k*31.0));
        gl_PointSize=show*cutOk*rad*2.0*uPx/max(0.05,-mv.z);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uBg,uFog,uLiqDeep,uLiqMid,uLiqGlow,uWatDeep,uWatGlow; varying float vSat,vRain,vDist,vK;
      void main(){
        vec2 p=gl_PointCoord*2.0-1.0; float r=dot(p,p); if(r>1.0) discard;
        float z=sqrt(1.0-r); vec3 N=vec3(p.x,-p.y,z);
        float isRain=step(vSat,vRain);
        vec3 deep=mix(uLiqDeep,uWatDeep,isRain), glow=mix(uLiqGlow,uWatGlow,isRain), mid=mix(uLiqMid,vec3(0.18,0.5,0.82),isRain);
        float fres=pow(1.0-z,2.2);
        vec3 c=mix(deep*0.8,mid,0.3*max(0.0,dot(N,normalize(vec3(-0.4,0.7,0.6)))));
        c+=glow*fres*0.75+glow*0.35*smoothstep(0.5,0.0,length(p-vec2(0.3,0.35)));
        float hl=smoothstep(0.24,0.0,length(p-vec2(-0.34,-0.38))); c+=vec3(1.0)*hl*0.95;
        float fog=smoothstep(uFog.x,uFog.y,vDist); c=mix(c,uBg,fog*0.94);
        float a=1.0-smoothstep(0.82,1.0,r);
        gl_FragColor=vec4(c,a);
      }`
  });
  const beads = new Points(bg, beadMat); beads.frustumCulled = false; beads.renderOrder = 2; scene.add(beads);

  /* the photographed surface (BSM barrier mat W-282, AK-1897) and the film of liquid sitting on it */
  const tex = new TextureLoader().load(textureUrl, () => { ready.tex = true; });
  tex.wrapS = tex.wrapT = RepeatWrapping; tex.minFilter = LinearMipmapLinearFilter; tex.magFilter = LinearFilter; tex.colorSpace = NoColorSpace; tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const ready = { tex: false };
  const surfMat = new ShaderMaterial({
    uniforms: mk({ uTex: { value: tex }, uDissolve: { value: 0 }, uFilmR: { value: 0 }, uStainR: { value: 0 }, uRipple: { value: -1 }, uDropH: { value: 9 } }),
    alphaToCoverage: true, side: DoubleSide, transparent: true, blending: NoBlending,
    vertexShader: /* glsl */`
      uniform float uExplode,uMatX; varying vec3 vRest; varying float vDist;
      void main(){ vRest=position; vec3 wp=position; wp.y+=uExplode*${TOP_LIFT.toFixed(2)}; wp.x+=uMatX;
        vec4 mv=viewMatrix*vec4(wp,1.0); vDist=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uTex; uniform vec3 uBg,uFog,uLiqDeep,uLiqMid,uLiqGlow,uCam; uniform float uDissolve,uFilmR,uStainR,uRipple,uAmount,uTime,uCut,uCutX,uDropH;
      varying vec3 vRest; varying float vDist;
      ${NOISE}
      void main(){
        vec2 xz=vRest.xz; vec2 uv=xz/1.2+0.5; vec3 t=texture2D(uTex,uv).rgb; t+=(t-texture2D(uTex,uv,2.5).rgb)*0.85;   /* a little unsharp mask: the photograph is shown larger than it was taken */
        vec2 uv2=mat2(0.8,0.6,-0.6,0.8)*xz/1.33+0.37, uv3=mat2(-0.5,0.866,-0.866,-0.5)*xz/1.5+0.71;
        float w2=pow(vn2(xz*0.9+3.1),7.0), w3=pow(vn2(xz*0.7+9.4),7.0), w1=pow(vn2(xz*0.8+5.9),7.0)+0.05*(1.0-smoothstep(0.4,1.1,length(xz)))+1e-4;
        t=(t*w1+texture2D(uTex,uv2).rgb*w2+texture2D(uTex,uv3).rgb*w3)/(w1+w2+w3);   /* three turned copies, mixed by slow noise: no visible repeat */
        t=(t-0.3)*1.15+0.3;
        float lum=dot(t,vec3(0.333)); float n=vn2(xz*8.0);
        float th=lum*0.6+n*0.4; float d=uDissolve*1.25-0.12;
        float keep=smoothstep(d,d+0.06,th);
        float dxz=length(xz); float ang=atan(xz.y,xz.x);
        float e=0.8+0.3*vn2(vec2(ang*1.6,2.3))+(n-0.5)*0.22;
        float stain=(1.0-smoothstep(uStainR*e-0.04,uStainR*e+0.04,dxz))*uAmount*step(0.001,uStainR);
        float film=(1.0-smoothstep(uFilmR*e-0.025,uFilmR*e+0.008,dxz))*uAmount*step(0.001,uFilmR);
        float r=length(xz)/5.2; float mask=1.0-smoothstep(0.4,1.0,r);
        vec3 c=t*1.05;
        float shr=0.1+uDropH*0.22; c*=1.0-0.55*smoothstep(shr,shr*0.25,length(xz-vec2(0.05,-0.04)*uDropH))/(1.0+uDropH*1.6)*step(uDropH,8.0);
        c=mix(c,c*mix(vec3(0.5),uLiqMid,0.5)*0.75,stain*0.82);
        /* the film: dark body, a bright meniscus at its edge, one soft window of light */
        vec3 fc=uLiqDeep*1.1+uLiqMid*0.25*n;
        float rim=film*(1.0-film)*4.0; fc+=uLiqGlow*rim*0.9;
        vec2 hp=(xz-vec2(-0.07,-0.06)*max(uFilmR,0.05)*3.0)/max(uFilmR,0.05);
        fc+=vec3(0.9,0.97,0.93)*smoothstep(0.5,0.0,length(hp*vec2(1.0,2.2)))*0.65; fc+=uLiqMid*0.5*smoothstep(0.2,0.9,dxz/max(uFilmR,0.05));
        float rp=uRipple; if(rp>=0.0){ float rr=abs(dxz-rp*0.75); fc+=uLiqGlow*smoothstep(0.035,0.0,rr)*(1.0-rp)*0.7*film; }
        c=mix(c,fc,film);
        float fog=smoothstep(uFog.x,uFog.y,vDist); c=mix(c,uBg,max(fog*0.9,1.0-mask));
        float a=max(keep*step(uDissolve,0.999),film);
        if(vRest.z>uCut||abs(vRest.x)>uCutX) a=0.0;
        if(a<0.02) discard;
        gl_FragColor=vec4(c,a);
      }`
  });
  const surf = new Mesh(new PlaneGeometry(18, 18).rotateX(-Math.PI / 2).translate(0, Y_TOP + 0.004, 0), surfMat); surf.frustumCulled = false; surf.renderOrder = 3; scene.add(surf);

  /* the barrier: one solid sheet under the tangle */
  const barMat = new ShaderMaterial({
    uniforms: mk({}),
    vertexShader: /* glsl */`
      uniform float uExplode,uMatX,uCut,uCutX; varying vec3 vRest,vN,vW; varying float vDist;
      void main(){ vec3 r=position; r.z=min(r.z,uCut); float cx=min(${HX.toFixed(2)},uCutX); r.x=clamp(r.x,-cx,cx); vRest=r; vN=normal; vec3 wp=r; wp.y-=uExplode*${BAR_DROP.toFixed(2)}; wp.x+=uMatX; vW=wp;
        vec4 mv=viewMatrix*vec4(wp,1.0); vDist=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: /* glsl */`
      uniform vec3 uBg,uFog,uLight,uCam,uLiqMid; uniform float uCut,uCutX,uRc,uPool,uAmount,uDc;
      varying vec3 vRest,vN,vW; varying float vDist;
      ${NOISE}
      void main(){
        vec3 N=normalize(vN); vec3 V=normalize(uCam-vW);
        vec2 g=fract(vRest.xz*9.0)-0.5; float dim=smoothstep(0.34,0.1,length(g));
        vec3 base=vec3(0.05,0.065,0.06)*(0.7+0.3*dim);
        if(N.y<0.5) base*=0.72;
        float dif=max(dot(N,uLight),0.0)*0.8+0.25;
        vec3 H=normalize(uLight+V); float spec=pow(max(dot(N,H),0.0),40.0)*0.5;
        float fres=pow(1.0-max(dot(N,V),0.0),3.0);
        vec3 c=base*dif+spec+vec3(0.3,0.8,0.5)*fres*0.5+vec3(0.1,0.36,0.2)*0.22;
        c+=vec3(0.5,1.0,0.65)*smoothstep(0.025,0.0,abs(vRest.y-(${Y_BOT.toFixed(2)})))*step(N.y,0.5)*0.55;   /* the sheet's top edge catches the light */
        float fog=smoothstep(uFog.x,uFog.y,vDist); c=mix(c,uBg,fog*0.94);
        gl_FragColor=vec4(c,1.0);
      }`
  });
  const barrier = new Mesh(new BoxGeometry(HX * 2, Y_BOT - Y_FLOOR, HX * 2).translate(0, (Y_BOT + Y_FLOOR) / 2, 0), barMat); barrier.frustumCulled = false; scene.add(barrier);

  /* bare concrete: the same drop with nothing to hold it */
  const CZ = 0.62;
  const conMat = new ShaderMaterial({
    uniforms: mk({ uConX: { value: 7 }, uCT: { value: -2 } }),
    vertexShader: /* glsl */`
      uniform float uConX; varying vec3 vRest,vN,vW; varying float vDist;
      void main(){ vRest=position; vN=normal; vec3 wp=position; wp.x+=uConX; vW=wp; vec4 mv=viewMatrix*vec4(wp,1.0); vDist=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: /* glsl */`
      uniform vec3 uBg,uFog,uLight,uCam,uLiqDeep,uLiqMid,uLiqGlow; uniform float uCT,uAmount;
      varying vec3 vRest,vN,vW; varying float vDist;
      ${NOISE}
      float filmAt(vec2 xz,float R){ float a=atan(xz.y,xz.x); float e=0.62+0.5*fbm2(vec2(a*1.3,1.7)+xz*0.9)+0.22*(vn2(xz*6.0)-0.5); return 1.0-smoothstep(R*e-0.05,R*e+0.02,length(xz)); }
      void main(){
        vec3 N=normalize(vN); vec3 V=normalize(uCam-vW); bool top=N.y>0.5;
        vec2 p=top?vRest.xz:vec2(vRest.x+vRest.z*0.7,vRest.y*2.0);
        float f=fbm2(p*5.0), sp=vn2(p*46.0), pore=smoothstep(0.82,0.9,vn2(p*23.0));
        vec3 alb=vec3(0.62,0.6,0.56)*(0.8+0.34*f)+(sp-0.5)*0.1; alb*=1.0-pore*0.35;
        float t=max(uCT,0.0);
        float R=0.3*min(1.0,t/0.3)+1.05*(1.0-exp(-max(t-0.15,0.0)/2.4));
        float soakR=0.3*min(1.0,t/0.5)+1.05*(1.0-exp(-max(t-0.6,0.0)/2.6));
        vec3 c;
        if(top){
          float film=filmAt(vRest.xz,R)*uAmount*step(0.0,uCT);
          float soak=filmAt(vRest.xz,soakR+0.05)*uAmount*step(0.0,uCT);
          float thin=mix(1.0,0.72,smoothstep(3.0,10.0,t));           /* it sinks in: the shine goes, the stain stays */
          c=alb*(max(dot(N,uLight),0.0)*0.75+0.3);
          c=mix(c,c*mix(vec3(0.34),uLiqMid,0.4)*0.9,soak*0.9);
          vec2 e=vec2(0.05,0.0);
          float hx=vn2((vRest.xz+e.xy)*1.6)-vn2((vRest.xz-e.xy)*1.6), hz=vn2((vRest.xz+e.yx)*1.6)-vn2((vRest.xz-e.yx)*1.6);
          vec3 Nf=normalize(vec3(-hx*0.9,1.0,-hz*0.9)); vec3 H=normalize(uLight+V); vec3 Rf=reflect(-V,Nf);
          float spec=pow(max(dot(Nf,H),0.0),260.0)*2.2+smoothstep(0.2,0.75,Rf.y)*smoothstep(0.35,0.9,vn2(Rf.xz*2.2+vRest.xz*0.35))*0.32+pow(1.0-max(dot(Nf,V),0.0),4.0)*0.35;
          vec3 fc=uLiqDeep*0.9+uLiqMid*0.1+spec*mix(vec3(0.85,0.95,0.9),uLiqGlow,0.25);
          float rim=film*(1.0-film)*4.0; fc+=uLiqGlow*rim*0.5;
          c=mix(c,fc,film*thin);
        } else {
          c=alb*(max(dot(N,uLight),0.0)*0.6+0.28)*0.8;
          float reach=filmAt(vec2(vRest.x,${CZ.toFixed(2)}),soakR)*uAmount*step(0.0,uCT)*step(0.5,N.z);
          float dep=reach*0.16*smoothstep(1.0,7.0,t)*(0.6+0.8*vn2(vec2(vRest.x*7.0,1.0)));
          float inS=smoothstep(${Y_TOP.toFixed(2)}-dep-0.02,${Y_TOP.toFixed(2)}-dep+0.015,vRest.y)*step(0.001,dep);
          c=mix(c,c*mix(vec3(0.3),uLiqMid,0.4)*0.85,inS*0.92);
        }
        float fog=smoothstep(uFog.x,uFog.y,vDist); c=mix(c,uBg,fog*0.94);
        gl_FragColor=vec4(c,1.0);
      }`
  });
  const concrete = new Mesh(new BoxGeometry(HX * 2, Y_TOP - Y_FLOOR, HX + CZ).translate(0, (Y_TOP + Y_FLOOR) / 2, (CZ - HX) / 2), conMat); concrete.frustumCulled = false; scene.add(concrete);

  /* the ground: a pool of brand green light and the sample's soft shadow */
  const floorMat = new ShaderMaterial({
    uniforms: mk({ uBlockX: { value: 0 } }),
    vertexShader: `varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */`
      uniform vec3 uBg; uniform float uExplode; varying vec3 vW;
      ${NOISE}
      void main(){
        float r=length(vW.xz); vec3 glow=vec3(0.051,0.404,0.180);
        vec3 c=mix(uBg,glow*0.7,exp(-r*r*0.13)*0.7);
        vec2 q=abs(vW.xz)-vec2(${(HX * 0.85).toFixed(2)}); float sd=length(max(q,0.0))+min(max(q.x,q.y),0.0);
        float sh=1.0-smoothstep(-0.5,0.9+uExplode*0.5,sd); c*=1.0-sh*0.62;
        vec2 gq=abs(fract(vW.xz*0.5)-0.5); float gridl=smoothstep(0.012,0.0,min(gq.x,gq.y))*exp(-r*0.42)*0.16;
        c+=vec3(0.2,0.7,0.36)*gridl;
        c+=(h21(gl_FragCoord.xy)-0.5)*0.012;
        gl_FragColor=vec4(c,1.0);
      }`
  });
  const floor = new Mesh(new PlaneGeometry(40, 40).rotateX(-Math.PI / 2).translate(0, Y_GROUND, 0), floorMat); scene.add(floor);

  /* the drop */
  const dropMat = new ShaderMaterial({
    uniforms: mk({ uDrop: { value: new Vector3(0, 3, 0) }, uSq: { value: new Vector3(1, 1, 1) } }),
    vertexShader: /* glsl */`
      uniform vec3 uDrop,uSq; varying vec3 vN,vW;
      void main(){ vec3 p=position; float up=smoothstep(-0.2,1.0,p.y/0.105); p.xz*=1.0-0.55*up*step(1.05,uSq.y); p*=uSq; vN=normalize(normal/uSq); vec3 wp=p+uDrop; vW=wp; gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.0); }`,
    fragmentShader: /* glsl */`
      uniform vec3 uCam,uLight,uLiqDeep,uLiqMid,uLiqGlow,uSq; varying vec3 vN,vW;
      void main(){ vec3 N=normalize(vN), V=normalize(uCam-vW); float fr=pow(1.0-max(dot(N,V),0.0),2.4);
        vec3 Rf=reflect(-V,N);
        vec3 c=uLiqDeep*0.9+uLiqMid*0.9*pow(max(0.0,-N.y*0.6+0.4),2.0)*(1.0-fr);       /* light coming up through it */
        c+=uLiqGlow*fr*0.95;
        c+=vec3(0.9,0.97,0.93)*smoothstep(0.55,0.95,Rf.y)*0.5*smoothstep(0.5,1.0,uSq.y);                          /* the lamp overhead */
        c+=vec3(0.1,0.5,0.25)*smoothstep(-0.2,-0.9,Rf.y)*0.35;                          /* the green ground below */
        vec3 H=normalize(uLight+V); c+=vec3(1.0)*pow(max(dot(N,H),0.0),220.0)*1.5;
        gl_FragColor=vec4(c,1.0); }`
  });
  const drop = new Mesh(new SphereGeometry(0.105, 32, 20), dropMat); drop.frustumCulled = false; scene.add(drop);

  /* small things that fly: splash crown, rain, vapour, dust. One shader, kinds by attribute. */
  const NS = 34, NR = 110, NV = 420, ND = 240, NP = NS + NR + NV + ND;
  const pa = new Float32Array(NP * 3), pb = new Float32Array(NP * 4);
  { const R = rng(4242); let k = 0;
    for (let i = 0; i < NS; i++, k++) { const a = R() * 6.283; pa.set([Math.cos(a), 0.5 + R() * 0.9, Math.sin(a)], k * 3); pb.set([0, R(), 0.5 + R() * 0.8, R()], k * 4); }
    for (let i = 0; i < NR; i++, k++) { pa.set([(R() * 2 - 1) * (HX - 0.08), 0, -HX + R() * (HX + 0.5)], k * 3); pb.set([1, R() * 3.3, R(), R()], k * 4); }
    for (let i = 0; i < NV; i++, k++) { pa.set([(R() * 2 - 1) * (HX - 0.15), 0, -HX + R() * (HX + 0.45)], k * 3); pb.set([2, 3.6 + R() * 4.6, R(), R()], k * 4); }
    for (let i = 0; i < ND; i++, k++) { pa.set([(R() * 2 - 1) * 4.5, -0.6 + R() * 3.4, (R() * 2 - 1) * 4.5], k * 3); pb.set([3, R() * 100, R(), R()], k * 4); } }
  const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(pa, 3)); pg.setAttribute('aP', new BufferAttribute(pb, 4));
  const partMat = new ShaderMaterial({
    uniforms: mk({ uT: { value: -9 }, uRainT: { value: -9 }, uImpactY: { value: Y_TOP }, uSurfX: { value: 0 } }),
    transparent: true, depthWrite: false, blending: NormalBlending,
    vertexShader: /* glsl */`
      attribute vec4 aP; uniform float uT,uRainT,uTime,uPx,uImpactY,uSurfX,uCut; uniform vec3 uCam;
      varying float vKind,vA,vR; varying vec2 vStretch;
      void main(){
        float kind=aP.x; vec3 wp=position; float a=0.0; float size=0.02; vStretch=vec2(1.0);
        if(kind<0.5){ float t=uT-aP.y*0.04; float life=0.62; if(t>0.0&&t<life){ float v=0.55*aP.z;
            wp=vec3(position.x*v*t, uImpactY+0.02+position.y*1.5*t-3.9*t*t, position.z*v*t); wp.x+=uSurfX; a=1.0-t/life; size=0.012+0.016*aP.w; } }
        else if(kind<1.5){ float t=(uRainT-aP.y)/0.42; if(t>0.0&&t<1.0){ wp.y=${(Y_TOP + 2.3).toFixed(2)}-2.3*t*t; a=0.85; size=0.05; vStretch=vec2(0.1,1.0); } }
        else if(kind<2.5){ float t=(uRainT-aP.y)/2.4; if(t>0.0&&t<1.0){ wp.y=${(Y_TOP + 0.04).toFixed(2)}+0.95*pow(t,0.8); wp.x+=0.12*t*sin(t*6.0+aP.w*9.0); wp.z+=0.05*cos(t*4.0+aP.z*7.0);
            a=sin(3.14159*t)*0.5; size=0.1+0.13*t; vStretch=vec2(0.26,1.0); } }
        else { float t=uTime*0.03+aP.y; wp+=vec3(sin(t*1.3+aP.z*6.0),sin(t+aP.w*5.0),cos(t*1.1+aP.z*4.0))*0.25; a=0.32*aP.z; size=0.006+0.009*aP.w; }
        vec4 mv=viewMatrix*vec4(wp,1.0);
        vKind=kind; vA=a; vR=aP.w;
        gl_PointSize=a>0.0? size*2.0*uPx/max(0.05,-mv.z):0.0;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uLiqDeep,uLiqGlow,uWatGlow; varying float vKind,vA,vR; varying vec2 vStretch;
      void main(){
        vec2 p=(gl_PointCoord*2.0-1.0)/vStretch; float r=dot(p,p); if(r>1.0) discard;
        vec3 c; float a=vA;
        if(vKind<0.5){ c=uLiqDeep*1.3+uLiqGlow*pow(r,1.5)*0.9+vec3(1.0)*smoothstep(0.25,0.0,length(p-vec2(-0.3,-0.35)))*0.8; a*=1.0-smoothstep(0.8,1.0,r); }
        else if(vKind<1.5){ float yy=gl_PointCoord.y; c=uWatGlow; a*=(1.0-r)*smoothstep(0.0,0.75,yy); }
        else if(vKind<2.5){ c=mix(vec3(0.78,0.9,1.0),vec3(1.0),0.4); a*=pow(1.0-r,2.0)*0.55*smoothstep(0.05,0.95,gl_PointCoord.y); }
        else { c=vec3(0.55,0.9,0.66); a*=pow(1.0-r,2.0); }
        gl_FragColor=vec4(c,a);
      }`
  });
  const parts = new Points(pg, partMat); parts.frustumCulled = false; parts.renderOrder = 5; scene.add(parts);

  /* ---------- state ---------- */
  const st = {
    ch: 0, liquid: 'oil', userLiquid: 'oil', userSurface: 'mat', userExplode: 0, surface: 'mat',
    T: -1.25, Tshow: -1.25, rainT0: 1e9, rainOn: false, amount: 1, swap: null,
    now: 0, plain: false, paused: false, running: false, visible: true,
    cam: new Vector3(...CH[0].cam), tgt: new Vector3(...CH[0].tgt), yaw: 0, pitch: 0, yawT: 0, pitchT: 0,
    dissolve: 0, body: 0, cut: CH[0].cut, cutX: 9, explode: 0, outdoor: 0, matX: 0, conX: 7,
    w: 1, h: 1, dpr: 1, dprCap: forceDpr || Math.min(window.devicePixelRatio || 1, 2), frac: 1,
    labels: [{ x: 0, y: 0, a: 0 }, { x: 0, y: 0, a: 0 }, { x: 0, y: 0, a: 0 }]
  };
  const stats = { dts: [], cpu: [], drops: 0, dpr: st.dprCap, frac: 1, tier };
  const liqNow = { deep: col(LIQUIDS.oil.deep), mid: col(LIQUIDS.oil.mid), glow: col(LIQUIDS.oil.glow) };

  const want = (c) => ({ liquid: CH[c].user ? st.userLiquid : 'oil', surface: CH[c].surface || (CH[c].sandbox ? st.userSurface : 'mat') });
  function applyLiquid(name) { const L = LIQUIDS[name]; st.liquid = name; liqNow.deep.set(L.deep); liqNow.mid.set(L.mid); liqNow.glow.set(L.glow); }
  function swapTo(w, T) { st.swap = { w, T }; }
  function enter(c, instant) {
    st.ch = c; const C = CH[c], w = want(c);
    st.yawT = 0; st.pitchT = 0;
    if (C.outdoor) { st.rainT0 = st.now + 0.9; st.rainOn = true; } else st.rainOn = false;
    if (w.liquid !== st.liquid || w.surface !== st.surface) { swapTo(w, C.startT); if (instant) finishSwap(); }
    else if (C.enter === 'drop') { st.T = C.startT; st.Tshow = C.startT; }
    else if (st.T < (C.minT ?? -9)) { st.T = C.minT; }
    if (instant) settle();
  }
  function finishSwap() { const s = st.swap; if (!s) return; applyLiquid(s.w.liquid); st.surface = s.w.surface; st.T = s.T; st.Tshow = s.T; st.swap = null; if (st.T > 5) st.amount = 0.001; }
  function settle(still) {
    const C = CH[st.ch]; finishSwap(); st.amount = 1;
    if (still) { st.T = C.still; if (C.outdoor) st.rainT0 = st.now - 4.6; }
    st.Tshow = Math.min(st.T, C.cap);
    st.cam.set(...P(C, 'cam')); st.tgt.set(...P(C, 'tgt')); st.yaw = st.yawT; st.pitch = st.pitchT; st.cutX = P(C, 'cutX');
    st.dissolve = C.dissolve; st.body = C.body; st.cut = C.cut; st.explode = C.sandbox ? st.userExplode : C.explode; st.outdoor = C.outdoor ? 1 : 0;
    st.matX = st.surface === 'mat' ? 0 : -7; st.conX = st.surface === 'concrete' ? 0 : 7;
  }

  const v3 = new Vector3(), v3b = new Vector3();
  const P = (C, key) => (st.w / st.h < 0.8 && C.p && C.p[key] !== undefined) ? C.p[key] : C[key];
  function update(dt) {
    const C = CH[st.ch]; st.now += dt;
    /* liquid swap: what is held fades, the sample changes, a new drop falls */
    if (st.swap) { st.amount = Math.max(0, st.amount - dt * 3.2); if (st.amount <= 0.001) finishSwap(); }
    else st.amount = Math.min(1, st.amount + dt * 2.2);
    const sliding = Math.abs(st.matX - (st.surface === 'mat' ? 0 : -7)) > 0.6;
    if (!st.swap && !sliding) st.T += dt;
    const cap = Math.min(st.T, C.cap);
    st.Tshow = cap >= st.Tshow ? cap : st.Tshow + (cap - st.Tshow) * Math.min(1, dt * 4);
    const k = 1 - Math.exp(-dt * 2.6), ks = 1 - Math.exp(-dt * 3.4), kc = 1 - Math.exp(-dt * 1.9);
    st.cam.lerp(v3.set(...P(C, 'cam')), kc); st.tgt.lerp(v3.set(...P(C, 'tgt')), kc);
    st.yaw += (st.yawT - st.yaw) * ks; st.pitch += (st.pitchT - st.pitch) * ks;
    st.dissolve += (C.dissolve - st.dissolve) * (1 - Math.exp(-dt * 1.5));
    st.body += (C.body - st.body) * (1 - Math.exp(-dt * 1.6)); if (C.cut < 5 && st.cut > HX + 0.4) st.cut = HX + 0.4; st.cut += (C.cut - st.cut) * k; st.cutX += (P(C, 'cutX') - st.cutX) * k;
    st.explode += ((C.sandbox ? st.userExplode : C.explode) - st.explode) * (1 - Math.exp(-dt * 2.1));
    st.outdoor += ((C.outdoor ? 1 : 0) - st.outdoor) * k;
    st.matX += ((st.surface === 'mat' ? 0 : -7) - st.matX) * ks; st.conX += ((st.surface === 'concrete' ? 0 : 7) - st.conX) * ks;
  }

  function draw() {
    const C = CH[st.ch], L = LIQUIDS[st.liquid], T = st.Tshow, t = Math.max(0, T) * L.speed, onMat = st.surface === 'mat';
    const aspect = st.w / st.h, portrait = aspect < 0.8;
    U.uTime.value = st.now;
    U.uLiqDeep.value.copy(liqNow.deep); U.uLiqMid.value.copy(liqNow.mid); U.uLiqGlow.value.copy(liqNow.glow);
    /* the liquid's shape in the mat */
    const hit = T >= 0 && onMat ? 1 : 0;
    U.uRt.value = hit * 0.25 * eo(t / 0.7);
    U.uDt.value = hit * 0.34 * sm((t - 0.25) / 1.3);
    U.uTopKeep.value = 1 - 0.5 * sm((t - 3.2) / 4);
    const tc = Math.max(0, t - 1.1);
    U.uRc.value = hit * (tc > 0 ? 0.14 + 0.52 * (1 - Math.exp(-tc / 2.1)) : 0);
    U.uDc.value = hit * 0.92 * (1 - Math.exp(-tc / 1.5));
    U.uPool.value = 0.3 * sm((t - 3.4) / 3.2);
    U.uFront.value = 0.35 + 0.65 * (1 - sm((t - 7) / 4));
    U.uAmount.value = st.amount; U.uExplode.value = st.explode; U.uMatX.value = st.matX; U.uCut.value = st.cut; U.uCutX.value = st.cutX; U.uOutdoor.value = st.outdoor;
    const R = st.rainOn ? st.now - st.rainT0 : -9;
    U.uRainWet.value = R < 0 ? 0 : R < 3.6 ? sm(R / 3.6) : 1 - sm((R - 4.4) / 5.2);
    partMat.uniforms.uRainT.value = R; partMat.uniforms.uT.value = T; partMat.uniforms.uSurfX.value = 0;
    surfMat.uniforms.uDissolve.value = st.dissolve; bodyTopMat.uniforms.uBody.value = bodyCoreMat.uniforms.uBody.value = st.body;
    surfMat.uniforms.uFilmR.value = hit * 0.29 * eo(t / 0.28) * (1 - sm((t - 0.7) / 1.9));
    surfMat.uniforms.uStainR.value = hit * 0.3 * eo(t / 0.45);
    surfMat.uniforms.uRipple.value = hit && t < 0.9 ? t / 0.9 : -1;
    conMat.uniforms.uConX.value = st.conX; conMat.uniforms.uCT.value = onMat ? -2 : T * L.speed;
    /* the drop */
    const fall = 0.95, y0 = Y_TOP + 0.105;
    if (T < 0 && T > -fall - 0.3) { const u = clamp((T + fall) / fall, 0, 1); dropMat.uniforms.uDrop.value.set(0, y0 + 2.5 * (1 - u * u), 0); dropMat.uniforms.uSq.value.set(1 - 0.12 * u, 1 + 0.3 * u, 1 - 0.12 * u); drop.visible = true; surfMat.uniforms.uDropH.value = 2.5 * (1 - u * u); }
    else if (T >= 0 && T < 0.11) { const u = T / 0.11; dropMat.uniforms.uDrop.value.set(0, y0 - 0.085 * u, 0); dropMat.uniforms.uSq.value.set(1 + 1.6 * u, Math.max(0.06, 1 - u), 1 + 1.6 * u); drop.visible = true; }
    else drop.visible = false;
    if (!(T < 0 && T > -fall - 0.3)) surfMat.uniforms.uDropH.value = 9;
    surf.visible = st.matX > -6.5 && (st.dissolve < 0.999 || surfMat.uniforms.uFilmR.value > 0.001);
    fibres.visible = beads.visible = barrier.visible = st.matX > -6.5; bodyTop.visible = bodyCore.visible = fibres.visible && st.body > 0.01; concrete.visible = st.conX < 6.5;

    /* camera: the chapter's seat, a slow breath, the reader's hand */
    const dist0 = v3.copy(st.cam).sub(st.tgt).length();
    const widen = portrait ? clamp(0.5 / aspect, 1, 1.35) : clamp(1.45 / aspect, 1, 1.5);
    const breathe = Math.sin(st.now * 0.23) * 0.05 + st.yaw;
    v3.copy(st.cam).sub(st.tgt).multiplyScalar(widen);
    const cy = Math.cos(breathe), sy = Math.sin(breathe); const x = v3.x * cy + v3.z * sy, z = -v3.x * sy + v3.z * cy; v3.x = x; v3.z = z;
    v3.y += st.pitch * dist0 + Math.sin(st.now * 0.31) * 0.02;
    camera.position.copy(st.tgt).add(v3); camera.fov = portrait ? 40 : 34; camera.aspect = aspect;
    camera.lookAt(st.tgt); camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[9] += st.plain ? 0 : portrait ? -0.2 : 0.0;     // lens shift: the subject sits above the caption card on a phone
    camera.projectionMatrix.elements[8] += st.plain ? 0 : portrait ? 0.0 : 0.2;       // and to the right of it on a wide stage
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
    U.uCam.value.copy(camera.position);
    const d = dist0 * widen; U.uFog.value.set(d + 0.4, d + 5.5, 0);
    U.uPx.value = (st.h * st.dpr) / (2 * Math.tan(camera.fov * Math.PI / 360));
    renderer.render(scene, camera);

    /* where the three labels sit, in CSS pixels */
    const la = (C.labels ? 1 : 0) * sm((st.explode - 0.6) / 0.4) + (C.sandbox ? sm((st.explode - 0.6) / 0.4) : 0);
    const ax = -Math.min(HX, st.cutX), ys = [Y_TOP + st.explode * TOP_LIFT, Y_MID, Y_BOT - st.explode * BAR_DROP];
    const ym = [(Y_TOP + Y_MID) / 2 + st.explode * TOP_LIFT, (Y_MID + Y_BOT) / 2, (Y_BOT + Y_FLOOR) / 2 - st.explode * BAR_DROP];
    for (let i = 0; i < 3; i++) { const L = st.labels[i]; v3b.set(ax + st.matX, ys[i], st.cut).project(camera); L.x = (v3b.x * 0.5 + 0.5) * st.w; L.y = (-v3b.y * 0.5 + 0.5) * st.h;
      v3b.set(-ax + st.matX, ym[i], st.cut).project(camera); L.xr = (v3b.x * 0.5 + 0.5) * st.w; L.ym = (-v3b.y * 0.5 + 0.5) * st.h; L.a = Math.min(1, la); L.side = portrait ? 0 : 1; }
    if (onFrame) onFrame(st);
  }

  /* ---------- loop, with quality that follows the device ---------- */
  let raf = 0, last = 0, slow = 0, fast = 0, warm = 0;
  const steps = [[1, 1], [0.8, 1], [0.8, 0.75], [0.65, 0.75], [0.65, 0.55], [0.5, 0.55]]; let stepI = 0;
  function setQuality(i) { stepI = clamp(i, 0, steps.length - 1); const [d, f] = steps[stepI]; st.dpr = Math.max(1, st.dprCap * d); st.frac = f; stats.dpr = st.dpr; stats.frac = f; stats.drops = stepI;
    renderer.setPixelRatio(st.dpr); renderer.setSize(st.w, st.h, false); F.geometry.setDrawRange(0, Math.floor(F.indexCount * f / 6) * 6); bg.setDrawRange(0, Math.floor(nb * f)); }
  function tick(ts) {
    raf = requestAnimationFrame(tick);
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; const raw = last ? ts - last : 16.7; last = ts;
    const c0 = performance.now(); update(dt); draw(); const c1 = performance.now();
    if (stats.dts.length < 4000) { stats.dts.push(raw); stats.cpu.push(c1 - c0); }
    if (++warm > 30 && !forceDpr) { if (raw > 24) slow++; else slow = Math.max(0, slow - 0.25); if (slow > 14) { slow = 0; warm = 0; if (stepI < steps.length - 1) setQuality(stepI + 1); } }
  }
  function play() { if (st.running || st.paused || !st.visible) return; st.running = true; last = 0; raf = requestAnimationFrame(tick); }
  function stop() { st.running = false; cancelAnimationFrame(raf); }

  function resize() { const r = canvas.getBoundingClientRect(); st.w = Math.max(1, Math.round(r.width)); st.h = Math.max(1, Math.round(r.height)); setQuality(stepI); if (!st.running) draw(); }
  st.dpr = st.dprCap; resize(); enter(0, true);

  /* the reader's hand: a sideways drag turns the sample; up and down is left to the page */
  let drag = null;
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: st.yawT, pitch: st.pitchT, id: e.pointerId }; });
  window.addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; st.yawT = clamp(drag.yaw - (e.clientX - drag.x) / st.w * 2.4, -0.9, 0.9); if (e.pointerType === 'mouse') st.pitchT = clamp(drag.pitch + (e.clientY - drag.y) / st.h * 0.9, -0.25, 0.4); }, { passive: true });
  const end = (e) => { if (drag && e.pointerId === drag.id) drag = null; }; window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);

  return {
    stats, state: st, chapters: CH.map(c => c.id), ready,
    setChapter(c, instant) { c = clamp(c | 0, 0, CH.length - 1); if (c === st.ch && !instant) return; enter(c, instant); if (!st.running) draw(); },
    setLiquid(name) { if (!LIQUIDS[name]) return; st.userLiquid = name; if (CH[st.ch].user) swapTo(want(st.ch), -1.0); },
    setSurface(s) { st.userSurface = s; if (CH[st.ch].sandbox) swapTo(want(st.ch), -1.0); },
    setExplode(on) { st.userExplode = on ? 1 : 0; },
    turn(d) { st.yawT = clamp(st.yawT + d, -0.9, 0.9); },
    replay() { const C = CH[st.ch]; if (C.outdoor) { st.rainT0 = st.now + 0.3; return; } swapTo(want(st.ch), -1.0); },
    setPaused(p) { st.paused = p; if (p) stop(); else play(); },
    setVisible(v) { st.visible = v; if (v) play(); else stop(); },
    still(c, opts = {}) { stop(); st.plain = !!opts.plain; if (opts.liquid) st.userLiquid = opts.liquid; if (opts.surface) st.userSurface = opts.surface; st.userExplode = opts.explode ? 1 : 0; enter(c, true); settle(true); if (opts.T != null) { st.T = opts.T; st.Tshow = opts.T; } if (opts.rain != null) st.rainT0 = st.now - opts.rain; st.yaw = st.yawT = opts.yaw || 0; draw(); },
    step(dt) { update(dt); draw(); },
    advance(sec) { stop(); for (let t = 0; t < sec; t += 1 / 30) update(1 / 30); draw(); },
    resize, play, stop,
    dispose() { stop(); renderer.dispose(); }
  };
}
