/*! Sorbents live hero: a liquid you pour with your finger onto the real mat surface. Ours; no third-party code. See CREDITS.md */
(function () {
  'use strict';

  /* ---------- the four liquids and the mat the finder names for each ----------
     Every number below is picture tuning (how the drawing moves), not a product figure. */
  var LIQ = {
    oil:    { mat: 'w282', floor: 0, damp: 0.86, grav: 0.085, hv: 0.20, hc: 0.105, abs: 0.0095, wick: 0.075, resid: 0.24, rate: 0.050,
              sig: [3.4, 5.2, 9.5], opt: 3.0, scat: [0.022, 0.011, 0.003], stain: [0.42, 0.34, 0.25], wetk: 0.17, rim: 0.0, rip: 0.35, stream: [0.030, 0.015, 0.005], sop: 0.97 },
    water:  { mat: 'w278', floor: 0, damp: 0.965, grav: 0.21, hv: 0.045, hc: 0.060, abs: 0.030, wick: 0.085, resid: 0.30, rate: 0.050,
              sig: [0.22, 0.10, 0.07], opt: 0.8, scat: [0.010, 0.016, 0.020], stain: [0.40, 0.42, 0.44], wetk: 0.46, rim: 0.35, rip: 1.0, stream: [0.62, 0.74, 0.82], sop: 0.42 },
    chem:   { mat: 'w446', floor: 0, damp: 0.94, grav: 0.16, hv: 0.07, hc: 0.075, abs: 0.022, wick: 0.075, resid: 0.32, rate: 0.050,
              sig: [2.6, 0.30, 2.2], opt: 1.3, scat: [0.03, 0.15, 0.05], stain: [0.42, 0.62, 0.38], wetk: 0.50, rim: 0.30, rip: 0.8, stream: [0.20, 0.62, 0.26], sop: 0.74 },
    fluids: { mat: 'w401', floor: 1, damp: 0.93, grav: 0.14, hv: 0.09, hc: 0.080, abs: 0.020, wick: 0.070, resid: 0.32, rate: 0.050,
              sig: [0.5, 3.0, 3.3], opt: 1.6, scat: [0.16, 0.03, 0.022], stain: [0.66, 0.40, 0.36], wetk: 0.50, rim: 0.25, rip: 0.7, stream: [0.46, 0.10, 0.07], sop: 0.86 }
  };
  var MATS = { w282: { tile: 0.34, gain: 0.62 }, w278: { tile: 0.24, gain: 0.29 }, w446: { tile: 0.10, gain: 0.30 }, w401: { tile: 0.11, gain: 0.44 } };

  var VS = '#version 300 es\nin vec2 a;out vec2 vUv;void main(){vUv=a*.5+.5;gl_Position=vec4(a,0.,1.);}';

  var COMMON = [
    '#version 300 es', 'precision highp float;', 'precision highp sampler2D;',
    'uniform vec4 uDom;uniform vec4 uMat;uniform vec2 uRot;',
    'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}',
    'vec2 matUv(vec2 p){vec2 q=p-uMat.xy;return vec2(uRot.x*q.x+uRot.y*q.y,-uRot.y*q.x+uRot.x*q.y);}',
    'float matSd(vec2 p){vec2 d=abs(matUv(p))-uMat.zw+.006;return length(max(d,0.))+min(max(d.x,d.y),0.)-.006;}'
  ].join('\n');

  /* pass 0, once per layout: what never changes. r = on the mat, g = floor relief, b = how open the fibres are here, a = a grain for the wicking front */
  var FS_MAP = COMMON + [
    'uniform float uCell;in vec2 vUv;out vec4 o;',
    'void main(){vec2 p=uDom.xy+vUv/uDom.zw;float m=step(matSd(p),0.);vec2 c=p/uCell;float rl=fbm(c*.021)*.16+vn(c*.14)*.045;o=vec4(m,rl*(1.-m),.45+1.1*vn(p/uCell*.9),vn(p/uCell*.41+3.));}'
  ].join('\n');

  /* pass 1: outflow through four virtual pipes (L,R,D,U). Conservative; momentum lives in the flux. */
  var FS_FLUX = [
    '#version 300 es', 'precision highp float;', 'precision highp sampler2D;',
    'uniform sampler2D uS,uF,uM;uniform vec2 uTx;uniform float uCell,uDamp,uGrav,uHv,uHc;uniform vec4 uKick[2];uniform vec4 uDom;',
    'in vec2 vUv;out vec4 o;',
    'float pipe(float f,vec2 d,vec4 c,float H,float m,vec2 p,float vis){',
    ' vec2 uv=vUv+d*uTx;if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return 0.;',
    ' vec4 n=texture(uS,uv);vec4 mp=texture(uM,uv);float mn=mp.r;',
    ' float Hn=n.r+mp.g;',
    ' float k=0.;for(int i=0;i<2;i++){if(uKick[i].z!=0.||uKick[i].w!=0.){vec2 e=p-uKick[i].xy;k+=max(0.,dot(d,uKick[i].zw))*exp(-dot(e,e)/(uCell*uCell*30.));}}',
    ' f=max(0.,f*uDamp+uGrav*(H-Hn)*vis+k*c.r);',
    ' float dry=(1.-mn)*(1.-smoothstep(0.,.012,n.r))*(1.-.55*n.g);',
    ' f*=mix(1.,smoothstep(uHc*.55,uHc,c.r),dry);',
    ' f*=mix(1.,mix(.20,.8,smoothstep(.82,1.,c.g)),m);',
    ' return f;}',
    'void main(){vec4 c=texture(uS,vUv);vec4 f=texture(uF,vUv);if(c.r<=0.&&f==vec4(0.)){o=vec4(0.);return;}',
    ' vec2 p=uDom.xy+vUv/uDom.zw;vec4 mp=texture(uM,vUv);float m=mp.r;',
    ' float H=c.r+mp.g;float vis=c.r*c.r/(c.r*c.r+uHv*uHv);',
    ' f.r=pipe(f.r,vec2(-1,0),c,H,m,p,vis);f.g=pipe(f.g,vec2(1,0),c,H,m,p,vis);',
    ' f.b=pipe(f.b,vec2(0,-1),c,H,m,p,vis);f.a=pipe(f.a,vec2(0,1),c,H,m,p,vis);',
    ' float s=f.r+f.g+f.b+f.a;o=f*min(1.,c.r/(s+1e-6));}'
  ].join('\n');

  /* pass 2: height from the fluxes, the pour, the mat taking it in (saturation), wicking between fibres, ripples */
  var FS_STATE = [
    '#version 300 es', 'precision highp float;', 'precision highp sampler2D;',
    'uniform sampler2D uS,uF,uM;uniform vec2 uTx;uniform float uCell,uAbs,uWick,uResid,uKeep,uTime,uRip;uniform vec4 uDom;',
    'uniform vec4 uPa[2];uniform vec4 uPb[2];',
    'in vec2 vUv;out vec4 o;',
    'float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/(dot(ba,ba)+1e-9),0.,1.);return length(pa-ba*h);}',
    'float wk(vec2 d,float so,float fa){vec2 uv=vUv+d*uTx;vec4 n=texture(uS,uv);vec4 mp=texture(uM,uv);',
    ' float w=smoothstep(uResid,uResid+.22,max(so,n.g));float fn=.10+1.8*(fa+mp.a)*.5;',
    ' return uWick*w*fn*(n.g-so)*mp.r;}',
    'void main(){vec4 c=texture(uS,vUv);vec4 f=texture(uF,vUv);vec2 p=uDom.xy+vUv/uDom.zw;vec4 mp=texture(uM,vUv);float m=mp.r;',
    ' float fin=texture(uF,vUv-vec2(uTx.x,0)).g+texture(uF,vUv+vec2(uTx.x,0)).r+texture(uF,vUv-vec2(0,uTx.y)).a+texture(uF,vUv+vec2(0,uTx.y)).b;',
    ' float h=c.r+fin-(f.r+f.g+f.b+f.a);float imp=0.;',
    ' for(int i=0;i<2;i++){float r=uPb[i].y;if(uPb[i].x>0.){float d=seg(p,uPa[i].xy,uPa[i].zw);float g=exp(-d*d/(r*r));h+=uPb[i].x*g;imp+=g;}}',
    ' float s=c.g;',
    ' if(m>.5){float a=min(h,uAbs*mp.b*(1.-s));a=min(a,(1.-s)/.55);h-=a;float so=s;s+=a*.55;',
    '  s+=wk(vec2(-1,0),so,mp.a)+wk(vec2(1,0),so,mp.a)+wk(vec2(0,-1),so,mp.a)+wk(vec2(0,1),so,mp.a);}',
    ' else{s=max(s,smoothstep(0.,.09,h)*.999);}',
    ' float wet=smoothstep(.02,.12,h);',
    ' float lap=texture(uS,vUv-vec2(uTx.x,0)).b+texture(uS,vUv+vec2(uTx.x,0)).b+texture(uS,vUv-vec2(0,uTx.y)).b+texture(uS,vUv+vec2(0,uTx.y)).b-4.*c.b;',
    ' float v=(c.a+.22*lap)*.94;float r=(c.b+v+.04*lap)*wet*.985+imp*sin(uTime*34.)*.012*uRip*wet;',
    ' if(vUv.x<uTx.x*1.5||vUv.x>1.-uTx.x*1.5||vUv.y<uTx.y*1.5||vUv.y>1.-uTx.y*1.5)h=0.;',
    ' o=vec4(max(h,0.)*uKeep,clamp(s,0.,1.)*uKeep,r*uKeep,v*uKeep);}'
  ].join('\n');

  /* pass 3: what the picture reads. Smoothed height, saturation, and the slope of the surface (Sobel). */
  var FS_VIEW = [
    '#version 300 es', 'precision highp float;', 'precision highp sampler2D;',
    'uniform sampler2D uS,uM;uniform vec2 uTx;in vec2 vUv;out vec4 o;',
    'vec3 t(float x,float y){vec2 u=vUv+vec2(x,y)*uTx;vec4 c=texture(uS,u);float w=smoothstep(.0,.02,c.r);return vec3(c.r,c.g,c.r+(texture(uM,u).g-.1)*w+c.b*w);}',
    'void main(){vec3 a=t(-1.,-1.),b=t(0.,-1.),c=t(1.,-1.),d=t(-1.,0.),e=t(0.,0.),f=t(1.,0.),g=t(-1.,1.),h=t(0.,1.),i=t(1.,1.);',
    ' vec3 bl=(a+c+g+i)*.0625+(b+d+f+h)*.125+e*.25;',
    ' o=vec4(bl.x,bl.y,((c.z+2.*f.z+i.z)-(a.z+2.*d.z+g.z))*.125,((g.z+2.*h.z+i.z)-(a.z+2.*b.z+c.z))*.125);}'
  ].join('\n');

  /* the picture */
  var FS_DRAW = COMMON + [
    'uniform sampler2D uV,uTa,uTb;uniform vec2 uRes,uVs;uniform vec3 uCam,uCr,uCu,uCf;uniform float uTh,uTime,uMix,uTileA,uTileB,uFloor,uCell,uView,uFz;',
    'uniform vec3 uSig,uScat,uStain,uStreamC;uniform float uOpt,uWetK,uRim,uSop,uLit,uCov,uGain;uniform vec2 uFocus;uniform vec4 uBox;uniform vec3 uVg;',
    'uniform vec4 uSa[2];uniform vec4 uSb[2];',
    'out vec4 o;',
    'vec4 cub(float v){vec4 n=vec4(1.,2.,3.,4.)-v;vec4 s=n*n*n;float x=s.x,y=s.y-4.*s.x,z=s.z-4.*s.y+6.*s.x,w=6.-x-y-z;return vec4(x,y,z,w)/6.;}',
    'vec4 bic(sampler2D t,vec2 uv){vec2 tc=uv*uVs-.5;vec2 f=fract(tc);tc-=f;vec4 xc=cub(f.x),yc=cub(f.y);vec4 c=tc.xxyy+vec2(-.5,1.5).xyxy;',
    ' vec4 s=vec4(xc.xz+xc.yw,yc.xz+yc.yw);vec4 of=c+vec4(xc.yw,yc.yw)/s;of/=uVs.xxyy;',
    ' float sx=s.x/(s.x+s.y),sy=s.z/(s.z+s.w);',
    ' return mix(mix(texture(t,of.yw),texture(t,of.xw),sx),mix(texture(t,of.yz),texture(t,of.xz),sx),sy);}',
    /* the room the liquid mirrors: a softbox over the mat pour, a strip light over the floor pour, a dim ceiling, a bright far wall. k widens the lights for rough surfaces */
    'vec3 env(vec3 r,float k){r.y=max(r.y,.03);vec2 q=r.xz/r.y;',
    ' vec2 a=abs(q-uBox.xy)-vec2(.30,.115);float sb=1.-smoothstep(-.07-k,.07+k,max(a.x,a.y));sb*=.62+.38*smoothstep(-.3,.3,(q.x-uBox.x)/.3);',
    ' vec2 b=abs(q-uBox.zw)-vec2(.26,.030);float st=1.-smoothstep(-.03-k,.03+k,max(b.x,b.y));',
    ' float far=smoothstep(-1.15,-2.6,q.y);',
    ' vec3 c=vec3(.016,.019,.018)+vec3(.030,.034,.032)*smoothstep(1.4,.0,length(q));',
    ' return c+vec3(1.,.985,.95)*sb*(5.2/(1.+k*9.))+vec3(.95,.90,.80)*st*(4.2/(1.+k*9.))+vec3(.62,.68,.70)*far*1.5;}',
    'vec3 matTex(vec2 u,float bias,out float lum,out vec2 gr){',
    ' vec3 c=vec3(0.);float lx=0.,lz=0.;float e=.0030;',
    ' if(uMix<.999){vec2 w=u/uTileA;c=texture(uTa,w,bias).rgb;lx=texture(uTa,w+vec2(e,0),bias).g;lz=texture(uTa,w+vec2(0,e),bias).g;}',
    ' if(uMix>.001){vec2 w=u/uTileB;vec3 c2=texture(uTb,w,bias).rgb;float x2=texture(uTb,w+vec2(e,0),bias).g,z2=texture(uTb,w+vec2(0,e),bias).g;',
    '  if(uMix<.999){c=mix(c,c2,uMix);lx=mix(lx,x2,uMix);lz=mix(lz,z2,uMix);}else{c=c2;lx=x2;lz=z2;}}',
    ' lum=c.g;gr=vec2(lx-c.g,lz-c.g);return pow(c,vec3(2.2));}',
    'void main(){',
    ' vec2 nd=(gl_FragCoord.xy*2.-uRes)/uRes.y;vec3 rd=normalize(uCf+nd.x*uTh*uCr+nd.y*uTh*uCu);',
    ' float tt=-uCam.y/rd.y;vec2 p=uCam.xz+tt*rd.xz;vec2 uv=(p-uDom.xy)*uDom.zw;',
    ' vec4 V=bic(uV,uv);float h=max(V.r,0.),s=clamp(V.g,0.,1.);',
    ' vec3 L=normalize(vec3(-.40,.78,-.48));',
    /* a long lens: sharp where the pour lands, soft toward the far floor and the near edge */
    ' float zf=dot(vec3(p.x,0.,p.y)-uCam,uCf);float dof=clamp(abs(zf-uFz)/uFz*2.6-.10,0.,1.);float sharp=1.-dof;',
    ' float cov0=smoothstep(uCov*.45,uCov*1.25,h);',
    ' vec2 gs=V.ba*1.05/(2.*sqrt(h+.05));',
    ' vec3 n=normalize(vec3(-gs.x,1.,-gs.y));',
    ' vec2 pr=p+n.xz*min(h,1.6)*uCell*3.2*cov0;',
    ' float fray=(vn(pr*2600.)-.5)*.0009+(vn(pr*300.)-.5)*.0008;',
    ' float d=matSd(pr)+fray;float m=smoothstep(.0007,-.0007,d);',
    ' vec3 col=vec3(0.);float lum=.5;',
    ' vec2 fo=pr-uFocus;float lp=exp(-dot(fo,fo)/(uView*uView*.80));float light=(.10+1.0*lp)*uLit;',
    /* ---- the floor ---- */
    ' if(m<1.){',
    '  float big=fbm(pr*8.5),mid=fbm(pr*58.+3.);float fine=vn(pr*1500.)*.6+vn(pr*3300.+5.)*.4,pit=smoothstep(.86,.95,vn(pr*1150.+7.))*sharp;',
    '  vec2 sw=vec2(pr.x*.83+pr.y*.56,-pr.x*.56+pr.y*.83);float scuff=vn(sw*vec2(7.,95.))*vn(sw*vec2(2.5,14.)+3.);',
    '  vec3 shop=vec3(.086,.084,.080)*(.62+.70*big)*(.84+.32*mid)*(.86+.28*fine*sharp)*(1.-.16*smoothstep(.30,.62,scuff));',
    '  shop*=mix(vec3(1.05,1.,.94),vec3(.95,1.,1.05),mid);shop*=1.-.6*pit;shop+=.03*smoothstep(.93,.99,vn(pr*1900.+2.))*sharp;',
    '  float ck=abs(pr.x*.62-pr.y*.78+.021*(fbm(pr*26.)-.5)+uView*.33);shop*=1.-.7*smoothstep(.0009,.0001,ck)*smoothstep(.2,.6,fbm(pr*14.+5.));',
    '  vec3 clin=vec3(.20,.215,.215)*(.90+.16*big);clin=mix(clin,vec3(.10,.125,.135),.55*smoothstep(.72,.86,vn(pr*900.))*(.4+.6*sharp));clin=mix(clin,vec3(.32,.33,.32),.5*smoothstep(.82,.94,vn(pr*640.+40.))*(.4+.6*sharp));',
    '  vec3 cc=mix(shop,clin,uFloor);',
    '  cc*=mix(vec3(1.),mix(vec3(.42),uStain,.55)*.50,s*(1.-.2*uFloor));',
    '  float bh=mid*.45+fine*.22*sharp-pit*.4;vec3 cn=normalize(vec3(-dFdx(bh)*uRes.y*.0016,1.,dFdy(bh)*uRes.y*.0016));',
    '  float ao=1.-.55*exp(-max(d,0.)/.0022)-.20*exp(-max(d,0.)/.012);',
    '  float dif=.52+.60*dot(cn,L);',
    '  col=cc*dif*light*ao;',
    '  float gl=mix(.22+.5*s,.8,uFloor)*(.5+.5*big)*(1.-.5*pit);vec3 r=reflect(rd,normalize(mix(vec3(0,1,0),cn,.35)));float fr=.04+.96*pow(1.-max(dot(-rd,cn),0.),5.);',
    '  col+=env(r,mix(.30,.10,uFloor)-.12*s)*fr*gl*uLit*ao;',
    ' }',
    /* ---- the mat, from its photograph ---- */
    ' if(m>0.){',
    '  vec2 mu=matUv(pr);vec2 gr;vec3 tc=matTex(mu,dof*2.6,lum,gr);gr*=sharp;',
    /* the photograph carries the felt; these two crossed grains carry the single fibres a macro lens would resolve */
    '  vec2 f1=vec2(mu.x*.80+mu.y*.60,-mu.x*.60+mu.y*.80),f2=vec2(mu.x*.34-mu.y*.94,mu.x*.94+mu.y*.34);',
    '  float fa=vn(f1*vec2(5200.,900.)),fb=vn(f2*vec2(4600.,700.)+9.);float fib=(max(fa,fb)-.62)*sharp;',
    '  float fl=smoothstep(.88,.97,vn(f2*vec2(2500.,260.)+31.))*sharp;',
    '  tc*=1.+1.15*fib;tc+=vec3(.05,.05,.052)*fl;lum=clamp(lum+.5*fib+.3*fl,0.,1.);',
    '  vec2 fg=vec2(dFdx(fib),-dFdy(fib))*uRes.y*.0011;',
    '  vec3 mn=normalize(vec3(-gr.x*2.2-fg.x,1.,-gr.y*2.2-fg.y));',
    '  float d2=matSd(pr);float rimd=smoothstep(.0,-.0035,d2);vec2 e=vec2(matSd(pr+vec2(.001,0.))-d2,matSd(pr+vec2(0.,.001))-d2)/.001;',
    '  float edgeL=dot(normalize(vec3(e.x,.8,e.y)),L);',
    '  float wet=smoothstep(.04,.40,s+.05*(lum-.45)*s);',
    '  vec3 mc=tc*mix(vec3(1.),mix(vec3(1.),uStain,.45)*uWetK,wet);',
    '  float dif=.42+.82*dot(mn,L);',
    '  mc*=dif*light*uGain;mc*=mix(.50+.85*edgeL,1.,rimd);',
    /* wet fibres: a broken, sparkling mirror of the softbox, the way the photographs show it */
    '  vec3 gn2=normalize(vec3(-gr.x*9.-fg.x*2.,1.,-gr.y*9.-fg.y*2.));vec3 r=reflect(rd,gn2);',
    '  mc+=env(r,.16)*(.02+.05*lum)*wet*uLit*.6;',
    '  col=mix(col,mc,m);',
    ' }',
    /* ---- the liquid on top ---- */
    ' float he=h+(vn(p/uCell*.45)-.5)*.3*uCov*smoothstep(.0,uCov,h)-(lum-.42)*.07*m*smoothstep(.0,.05,h)*sharp;',
    ' float cov=smoothstep(uCov*.45,uCov*1.25,he);',
    ' if(cov>0.){',
    '  float th=(h+.10*cov)*uOpt;vec3 T=exp(-uSig*th);',
    '  float dens=1.-exp(-th*1.6);vec3 lc=col*T+uScat*dens*light*(.5+.5*n.y);',
    '  float sl=length(gs);lc+=uRim*vec3(.9,.95,1.)*smoothstep(.15,.9,sl)*light*.22;',
    '  lc*=1.-.45*smoothstep(uCov*1.4,uCov*.45,he);',
    '  vec3 r=reflect(rd,n);float fr=.04+.96*pow(1.-max(dot(-rd,n),0.),5.);',
    '  vec3 rf=env(r,0.)*uLit;float sun=pow(max(dot(r,L),0.),1400.)*18.;',
    '  lc=mix(lc,rf,fr)+vec3(1.,.98,.94)*sun*uLit;',
    '  col=mix(col,lc,cov);',
    ' }else{col*=1.-.30*smoothstep(.0,uCov*.45,he)*(1.-m);}',
    /* ---- the falling stream, drawn in screen space along the true vertical ---- */
    ' for(int i=0;i<2;i++){if(uSa[i].z>0.){vec2 a=uSa[i].xy,b=uSb[i].xy;vec2 ab=b-a;float L2=dot(ab,ab);vec2 fp=gl_FragCoord.xy-a;float u=dot(fp,ab)/L2;',
    '  if(u>uSb[i].z&&u<uSb[i].w+.0001){float w=uSa[i].z*(1.+1.5*u)*(1.+.07*sin(u*46.-uTime*19.+float(i)*2.))*(1.+1.5*exp(-u*120.));',
    '   float x=(fp.x*ab.y-fp.y*ab.x)/sqrt(L2)/w;float ax=abs(x);if(ax<1.){float nz=sqrt(1.-x*x);',
    '    vec3 sn=normalize(uCr*x+uCu*.15-uCf*nz);vec3 rr=reflect(rd,sn);',
    '    vec3 sc=uStreamC*(.25+.75*nz)*(.2+light)+env(rr,.02)*(.05+.4*pow(1.-nz,3.))*uLit;',
    '    float hl=smoothstep(.16,.0,abs(x+.42))*(.75+.25*sin(u*31.-uTime*11.));sc+=vec3(1.,.98,.95)*hl*.9*uLit;',
    '    sc=mix(col+vec3(.02)*uLit,sc,uSop+(1.-uSop)*pow(ax,2.5));',
    '    float al=smoothstep(1.,.80,ax)*smoothstep(uSb[i].w,uSb[i].w-.02,u)*smoothstep(1.,.86,u);col=mix(col,sc,al);}}}}',
    /* ---- grade: filmic curve, a touch of the brand night in the shadows, grain ---- */
    ' vec2 q=gl_FragCoord.xy/uRes;float vg=smoothstep(1.15,.20,length((q-uVg.xy)*vec2(1.2,uVg.z)));',
    ' col*=(.30+.70*vg)*1.6;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);col=pow(clamp(col,0.,1.),vec3(.4545));',
    ' float lm=dot(col,vec3(.3,.59,.11));col=mix(col,col*vec3(.94,1.02,.98)+vec3(.006,.020,.012),1.-smoothstep(.0,.45,lm));',
    ' col+=(hash(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.022*(1.-.6*lm);',
    ' o=vec4(col,1.);}'
  ].join('\n');

  function compile(gl, vs, fs) {
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
    var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var inf = gl.getActiveUniform(p, i); var nm = inf.name.replace(/\[0\]$/, ''); u[nm] = gl.getUniformLocation(p, inf.name); }
    return { p: p, u: u };
  }

  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

  function Engine(root, canvas, opts) {
    var gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opts.keep });
    if (!gl) throw new Error('webgl2');
    if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw new Error('no float target');
    gl.getExtension('OES_texture_float_linear');
    var E = this; E.gl = gl; E.canvas = canvas; E.root = root;
    var P = { map: compile(gl, VS, FS_MAP), flux: compile(gl, VS, FS_FLUX), state: compile(gl, VS, FS_STATE), view: compile(gl, VS, FS_VIEW), draw: compile(gl, VS, FS_DRAW) };
    var vao = gl.createVertexArray(); gl.bindVertexArray(vao); var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);

    function target(w, h) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('fbo');
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { t: t, f: f };
    }
    var S, S2, F, F2, Vw, Mp, simW = 0, simH = 0;
    function freeT(x) { if (x) { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); } }

    /* ---- camera and layout ---- */
    var cam = {}, dom = [0, 0, 1, 1], mat = { c: [0, 0], h: [1.6, 1.6], rot: 0 }, cell = 0.003, focus = [0, 0];
    var cssW = 1, cssH = 1, pxW = 1, pxH = 1, scale = 1, layW = 0, layH = 0, box = [0, 0, 0, 0], fz = 1;
    function setCam(aspect) {
      var wide = cssW >= 900, hw = wide ? 0.30 : 0.150, th = wide ? 0.34 : 0.50, d = hw / (th * aspect);
      var dir = norm([0, 1.02, 0.66]), pos = [0, dir[1] * d, dir[2] * d];
      var f = [-dir[0], -dir[1], -dir[2]], r = norm(cross(f, [0, 1, 0])), u = cross(r, f);
      cam = { pos: pos, f: f, r: r, u: u, th: th, d: d, hw: hw };
    }
    function qOf(fx, fy) { var a = cssW / cssH, nx = (fx * 2 - 1) * a, ny = 1 - fy * 2, c = cam; var rd = norm([c.f[0] + nx * c.th * c.r[0] + ny * c.th * c.u[0], c.f[1] + nx * c.th * c.r[1] + ny * c.th * c.u[1], c.f[2] + nx * c.th * c.r[2] + ny * c.th * c.u[2]]); return [rd[0] / -rd[1], rd[2] / -rd[1]]; }
    function unproject(fx, fy) { /* fractions of the box, y down */
      var a = cssW / cssH, nx = (fx * 2 - 1) * a, ny = 1 - fy * 2, c = cam;
      var rd = norm([c.f[0] + nx * c.th * c.r[0] + ny * c.th * c.u[0], c.f[1] + nx * c.th * c.r[1] + ny * c.th * c.u[1], c.f[2] + nx * c.th * c.r[2] + ny * c.th * c.u[2]]);
      var t = -c.pos[1] / rd[1]; return [c.pos[0] + t * rd[0], c.pos[2] + t * rd[2]];
    }
    function project(x, y, z) { /* world → fractions of the box */
      var c = cam, v = [x - c.pos[0], y - c.pos[1], z - c.pos[2]];
      var zf = v[0] * c.f[0] + v[1] * c.f[1] + v[2] * c.f[2], xr = v[0] * c.r[0] + v[1] * c.r[1] + v[2] * c.r[2], yu = v[0] * c.u[0] + v[1] * c.u[1] + v[2] * c.u[2];
      var a = cssW / cssH; return [(xr / (zf * c.th) / a + 1) / 2, (1 - yu / (zf * c.th)) / 2, zf];
    }
    E.unproject = unproject; E.project = project;

    function layout(force) {
      var r = canvas.getBoundingClientRect(); var w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      var changed = force || w !== layW || Math.abs(h - layH) > 140;
      cssW = w; cssH = h;
      var dpr = Math.min(window.devicePixelRatio || 1, opts.dpr || 2) * scale;
      pxW = Math.max(2, Math.round(w * dpr)); pxH = Math.max(2, Math.round(h * dpr));
      if (canvas.width !== pxW || canvas.height !== pxH) { canvas.width = pxW; canvas.height = pxH; }
      if (!changed) return false;
      layW = w; layH = h; setCam(w / h);
      var wide = w >= 900;
      E.wide = wide;
      /* where the mat's far-left corner sits on screen, and the two places the opening pour lands */
      E.anchors = wide ? { corner: [0.575, 0.345], mat: [0.790, 0.640], floor: [0.800, 0.205], rot: -0.085, tagM: [0.605, 0.405], tagF: [0.605, 0.105] }
                       : { corner: [0.13, 0.262], mat: [0.47, 0.372], floor: [0.60, 0.172], rot: -0.06, tagM: [0.045, 0.283], tagF: [0.045, 0.088] };
      var A = E.anchors, k = unproject(A.corner[0], A.corner[1]);
      mat.rot = A.rot; var co = Math.cos(mat.rot), si = Math.sin(mat.rot); mat.h = [0.9, 0.9];
      /* corner = centre + R(-hx,-hz) → centre = corner + R(hx,hz) */
      mat.c = [k[0] + co * mat.h[0] - si * mat.h[1], k[1] + si * mat.h[0] + co * mat.h[1]];
      var fm = unproject(A.mat[0], A.mat[1]), ff = unproject(A.floor[0], A.floor[1]); focus = [fm[0] * 0.6 + ff[0] * 0.4, fm[1] * 0.6 + ff[1] * 0.4];
      var qm = qOf(A.mat[0], A.mat[1]), qf = qOf(A.floor[0], A.floor[1]); box = [qm[0] + 0.05, qm[1] - 0.035, qf[0] - 0.04, qf[1] - 0.02];
      fz = (fm[0] - cam.pos[0]) * cam.f[0] + (0 - cam.pos[1]) * cam.f[1] + (fm[1] - cam.pos[2]) * cam.f[2];
      var cs = [unproject(0, 0), unproject(1, 0), unproject(0, 1), unproject(1, 1)], x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
      cs.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); });
      var mx = (x1 - x0) * 0.03, mz = (z1 - z0) * 0.03; x0 -= mx; x1 += mx; z0 -= mz; z1 += mz;
      var N = opts.sim || (wide ? 352 : 272), ww = x1 - x0, hh = z1 - z0; cell = Math.max(ww, hh) / N;
      var sw = Math.max(16, Math.round(ww / cell)), sh = Math.max(16, Math.round(hh / cell));
      dom = [x0, z0, 1 / ww, 1 / hh];
      if (sw !== simW || sh !== simH) { [S, S2, F, F2, Vw, Mp].forEach(freeT); simW = sw; simH = sh; S = target(sw, sh); S2 = target(sw, sh); F = target(sw, sh); F2 = target(sw, sh); Vw = target(sw, sh); Mp = target(sw, sh); gl.bindTexture(gl.TEXTURE_2D, Mp.t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); }
      else clearSim();
      gl.viewport(0, 0, sw, sh); gl.useProgram(P.map.p); common(P.map); gl.uniform1f(P.map.u.uCell, cell); gl.bindFramebuffer(gl.FRAMEBUFFER, Mp.f); gl.drawArrays(gl.TRIANGLES, 0, 3);
      E.sim = [sw, sh]; E.cell = cell;
      return true;
    }
    function clearSim() { [S, S2, F, F2, Vw].forEach(function (x) { gl.bindFramebuffer(gl.FRAMEBUFFER, x.f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }); }
    E.clear = clearSim;

    /* ---- mat photographs ---- */
    var texs = {}, texA = null, texB = null, tileA = 0.34, tileB = 0.34, mix = 0, mixTo = 0, gain = 0.62, gainTo = 0.62;
    function loadTex(key) {
      if (texs[key]) return texs[key].ready;
      var t = gl.createTexture(), rec = { t: t }; texs[key] = rec;
      rec.ready = new Promise(function (res, rej) {
        var im = new Image(); im.decoding = 'async';
        im.onload = function () {
          gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
          var af = gl.getExtension('EXT_texture_filter_anisotropic'); if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 4);
          res(rec);
        };
        im.onerror = function () { rej(new Error('texture ' + key)); };
        im.src = opts.base + 'mat-' + key + '.webp';
      });
      return rec.ready;
    }
    E.preload = function () { Object.keys(MATS).forEach(function (k) { loadTex(k).catch(function () {}); }); };

    /* ---- pours ---- */
    var FALL = 0.20, pours = [null, null], kicks = [[0, 0, 0, 0], [0, 0, 0, 0]];
    var liq = LIQ.oil, liqKey = 'oil', floorNow = 0, floorTo = 0, keep = 1, wipeT = 0, time = 0, lastActive = 0, lit = 0;
    E.count = 0;
    function startPour(slot, x, z, rate) { E.count++; pours[slot] = { x: x, z: z, px: x, pz: z, t0: time, t1: -1, rate: rate == null ? 1 : rate, vx: 0, vz: 0 }; lastActive = time; wake(); }
    function movePour(slot, x, z) { var p = pours[slot]; if (!p || p.t1 >= 0) return; p.x = x; p.z = z; lastActive = time; }
    function endPour(slot) { var p = pours[slot]; if (p && p.t1 < 0) { p.t1 = Math.max(time, p.t0 + 0.5); lastActive = p.t1; } } /* a tap is a short pour, never nothing */
    E.startPour = startPour; E.movePour = movePour; E.endPour = endPour;
    E.pourAt = function (fx, fy, slot) { var w = unproject(fx, fy); startPour(slot || 0, w[0], w[1]); };
    E.moveTo = function (fx, fy, slot) { var w = unproject(fx, fy); movePour(slot || 0, w[0], w[1]); };

    /* a scripted pour: same amount on the bare floor and on the mat, side by side */
    var script = null;
    E.demo = function () {
      var A = E.anchors, a = unproject(A.floor[0], A.floor[1]), b = unproject(A.mat[0], A.mat[1]);
      script = { t0: time + 0.35, a: a, b: b, dur: 1.9, on: false, done: false }; wake();
    };
    E.cancelDemo = function () { if (script && !script.done) { script.done = true; if (script.on) { endPour(0); endPour(1); } } };
    function runScript() {
      if (!script || script.done) return; var t = time - script.t0;
      if (t < 0) return;
      if (!script.on) { startPour(0, script.a[0], script.a[1]); startPour(1, script.b[0], script.b[1]); script.on = true; }
      var w = cell * 1.6 * Math.min(1, t / 0.5), an = t * 2.6;
      movePour(0, script.a[0] + Math.cos(an) * w, script.a[1] + Math.sin(an) * w * 0.7);
      movePour(1, script.b[0] + Math.cos(an + 2) * w, script.b[1] + Math.sin(an + 2) * w * 0.7);
      if (t > script.dur) { endPour(0); endPour(1); script.done = true; }
    }

    E.setLiquid = function (key, instant) {
      if (!LIQ[key]) return Promise.resolve();
      var L = LIQ[key];
      return loadTex(L.mat).then(function (rec) {
        E.cancelDemo(); pours = [null, null];
        liqKey = key; E.liquid = key;
        if (!texA || instant) { texA = rec.t; tileA = MATS[L.mat].tile; texB = rec.t; tileB = tileA; mix = 0; mixTo = 0; liq = L; floorNow = floorTo = L.floor; gain = gainTo = MATS[L.mat].gain; if (instant) clearSim(); }
        else { if (mix > 0.5) { texA = texB; tileA = tileB; } texB = rec.t; tileB = MATS[L.mat].tile; mix = 0; mixTo = 1; wipeT = time; pending = L; floorTo = L.floor; gainTo = MATS[L.mat].gain; }
        lastActive = time; wake();
      });
    };
    var pending = null;

    /* ---- one frame ---- */
    function bindTex(unit, t) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); }
    function common(pr) { var u = pr.u; gl.uniform4f(u.uDom, dom[0], dom[1], dom[2], dom[3]); if (u.uMat) gl.uniform4f(u.uMat, mat.c[0], mat.c[1], mat.h[0], mat.h[1]); if (u.uRot) gl.uniform2f(u.uRot, Math.cos(mat.rot), Math.sin(mat.rot)); }
    function simStep(k, n) {
      var i, p, pa = [0, 0, 0, 0, 0, 0, 0, 0], pb = [0, 0, 0, 0, 0, 0, 0, 0], kk = [0, 0, 0, 0, 0, 0, 0, 0];
      for (i = 0; i < 2; i++) {
        p = pours[i]; if (!p) continue;
        var live = time > p.t0 + FALL && (p.t1 < 0 || time < p.t1 + FALL);
        if (live) {
          var u0 = k / n, u1 = (k + 1) / n, dx = p.x - p.px, dz = p.z - p.pz;
          pa[i * 4] = p.px + dx * u0; pa[i * 4 + 1] = p.pz + dz * u0; pa[i * 4 + 2] = p.px + dx * u1; pa[i * 4 + 3] = p.pz + dz * u1;
          var cps = Math.hypot(dx, dz) / n / cell;
          var rk = Math.min(1, simW / 300); pb[i * 4] = liq.rate * p.rate * (0.45 + 0.55 * rk) * (1 + Math.min(2.2, cps * 0.55)); pb[i * 4 + 1] = cell * (1.9 + 0.7 * rk);
          var sp = Math.hypot(p.vx, p.vz), kf = Math.min(1, sp / (cam.hw * 1.6)) * 0.10;
          if (sp > 1e-4) { kk[i * 4] = p.x; kk[i * 4 + 1] = p.z; kk[i * 4 + 2] = p.vx / sp * kf; kk[i * 4 + 3] = p.vz / sp * kf; }
        }
      }
      gl.viewport(0, 0, simW, simH);
      var u = P.flux.u; gl.useProgram(P.flux.p); common(P.flux); bindTex(0, S.t); bindTex(1, F.t); bindTex(2, Mp.t); gl.uniform1i(u.uS, 0); gl.uniform1i(u.uF, 1); gl.uniform1i(u.uM, 2);
      gl.uniform2f(u.uTx, 1 / simW, 1 / simH); gl.uniform1f(u.uCell, cell); gl.uniform1f(u.uDamp, liq.damp); gl.uniform1f(u.uGrav, liq.grav); gl.uniform1f(u.uHv, liq.hv); gl.uniform1f(u.uHc, liq.hc);
      gl.uniform4fv(u.uKick, kk); gl.bindFramebuffer(gl.FRAMEBUFFER, F2.f); gl.drawArrays(gl.TRIANGLES, 0, 3);
      var t = F; F = F2; F2 = t;
      u = P.state.u; gl.useProgram(P.state.p); common(P.state); bindTex(0, S.t); bindTex(1, F.t); bindTex(2, Mp.t); gl.uniform1i(u.uS, 0); gl.uniform1i(u.uF, 1); gl.uniform1i(u.uM, 2);
      gl.uniform2f(u.uTx, 1 / simW, 1 / simH); gl.uniform1f(u.uCell, cell); gl.uniform1f(u.uAbs, liq.abs); gl.uniform1f(u.uWick, liq.wick); gl.uniform1f(u.uResid, liq.resid);
      gl.uniform1f(u.uKeep, keep); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uRip, liq.rip); gl.uniform4fv(u.uPa, pa); gl.uniform4fv(u.uPb, pb);
      gl.bindFramebuffer(gl.FRAMEBUFFER, S2.f); gl.drawArrays(gl.TRIANGLES, 0, 3);
      t = S; S = S2; S2 = t;
    }
    var stepsPerFrame = 3, acc = 0;
    function frame(dt, draw) {
      dt = Math.min(dt, 0.05); time += dt; runScript();
      var i, p;
      for (i = 0; i < 2; i++) { p = pours[i]; if (p) { if (p.t1 >= 0 && time > p.t1 + FALL + 0.05) pours[i] = null; } }
      /* a change of liquid: the floor is wiped while the next mat fades in */
      if (pending) { var w = (time - wipeT) / 0.55; keep = 0.80; mix = Math.min(1, w); if (w >= 0.5 && liq !== pending) liq = pending; if (w >= 1) { pending = null; keep = 1; mix = 1; } }
      floorNow += (floorTo - floorNow) * Math.min(1, dt * 6); gain += (gainTo - gain) * Math.min(1, dt * 6);
      lit += (1 - lit) * Math.min(1, dt * 2.2);
      acc += dt * 60 * stepsPerFrame; var n = Math.min(8, Math.floor(acc)); acc -= n;
      for (i = 0; i < n; i++) {
        /* interpolate the pointer across the sub-steps so a fast drag lays a line, not beads */
        simStep(i, n);
      }
      if (n) for (i = 0; i < 2; i++) { p = pours[i]; if (p) { p.px = p.x; p.pz = p.z; } }
      for (i = 0; i < 2; i++) { p = pours[i]; if (p) { var k = Math.min(1, dt * 14); p.vx += ((p.x - (p.lx == null ? p.x : p.lx)) / Math.max(dt, 1e-3) - p.vx) * k; p.vz += ((p.z - (p.lz == null ? p.z : p.lz)) / Math.max(dt, 1e-3) - p.vz) * k; p.lx = p.x; p.lz = p.z; } }
      if (draw === false) return;
      var u = P.view.u; gl.viewport(0, 0, simW, simH); gl.useProgram(P.view.p); bindTex(0, S.t); bindTex(2, Mp.t); gl.uniform1i(u.uS, 0); gl.uniform1i(u.uM, 2); gl.uniform2f(u.uTx, 1 / simW, 1 / simH);
      gl.bindFramebuffer(gl.FRAMEBUFFER, Vw.f); gl.drawArrays(gl.TRIANGLES, 0, 3);
      u = P.draw.u; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, pxW, pxH); gl.useProgram(P.draw.p); common(P.draw);
      bindTex(0, Vw.t); bindTex(1, texA); bindTex(2, texB); gl.uniform1i(u.uV, 0); gl.uniform1i(u.uTa, 1); gl.uniform1i(u.uTb, 2);
      gl.uniform2f(u.uRes, pxW, pxH); gl.uniform2f(u.uVs, simW, simH); gl.uniform3fv(u.uCam, cam.pos); gl.uniform3fv(u.uCr, cam.r); gl.uniform3fv(u.uCu, cam.u); gl.uniform3fv(u.uCf, cam.f);
      gl.uniform1f(u.uTh, cam.th); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uMix, mix); gl.uniform1f(u.uTileA, tileA); gl.uniform1f(u.uTileB, tileB); gl.uniform1f(u.uFloor, floorNow); gl.uniform1f(u.uCell, cell); gl.uniform1f(u.uView, E.wide ? cam.hw : cam.hw * 1.7); gl.uniform1f(u.uFz, fz); gl.uniform4f(u.uBox, box[0], box[1], box[2], box[3]); if (E.wide) gl.uniform3f(u.uVg, 0.60, 0.55, 1.0); else gl.uniform3f(u.uVg, 0.5, 0.74, 1.9);
      gl.uniform3fv(u.uSig, liq.sig); gl.uniform3fv(u.uScat, liq.scat); gl.uniform3fv(u.uStain, liq.stain); gl.uniform3fv(u.uStreamC, liq.stream);
      gl.uniform1f(u.uCov, liq.hc * 0.40); gl.uniform1f(u.uGain, gain); gl.uniform1f(u.uOpt, liq.opt); gl.uniform1f(u.uWetK, liq.wetk); gl.uniform1f(u.uRim, liq.rim); gl.uniform1f(u.uSop, liq.sop); gl.uniform1f(u.uLit, 0.35 + 0.65 * lit); gl.uniform2f(u.uFocus, focus[0], focus[1]);
      var sa = [0, 0, 0, 0, 0, 0, 0, 0], sb = [0, 0, 0, 0, 0, 0, 0, 0];
      for (i = 0; i < 2; i++) {
        p = pours[i]; if (!p) continue;
        var top = cam.pos[1] * 0.80, a = project(p.x, 0, p.z), b = project(p.x, top, p.z);
        var head = Math.max(0, 1 - (time - p.t0) / FALL), tail = p.t1 < 0 ? 1 : Math.max(0, 1 - (time - p.t1) / FALL);
        if (tail <= head) continue;
        sa[i * 4] = a[0] * pxW; sa[i * 4 + 1] = (1 - a[1]) * pxH; sa[i * 4 + 2] = 0.0021 / (a[2] * cam.th) * pxH * 0.5 * Math.sqrt(p.rate); sa[i * 4 + 3] = 0;
        sb[i * 4] = b[0] * pxW; sb[i * 4 + 1] = (1 - b[1]) * pxH; sb[i * 4 + 2] = head; sb[i * 4 + 3] = tail;
      }
      gl.uniform4fv(u.uSa, sa); gl.uniform4fv(u.uSb, sb);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    /* ---- the loop: runs only while something is moving and the hero is on screen ---- */
    var raf = 0, last = 0, visible = true, running = false, st = { dts: [], cpu: [], scale: 1, drops: 0 }; E.stats = st;
    var slow = 0, fast = 0;
    function tick(now) {
      raf = 0; if (!running) return;
      var dt = last ? (now - last) / 1000 : 1 / 60; last = now;
      var c0 = performance.now(); frame(dt); var c1 = performance.now();
      if (st.dts.length < 600) { st.dts.push(dt * 1000); st.cpu.push(c1 - c0); }
      if (!opts.fixed) {
        if (dt > 0.0235) { slow++; fast = 0; } else { fast++; if (fast > 30) slow = 0; }
        if (slow > 24 && scale > 0.5) { scale = Math.max(0.5, scale - 0.17); st.scale = scale; st.drops++; slow = 0; layout(false); if (scale < 0.7) stepsPerFrame = 2; }
      }
      var busy = pours[0] || pours[1] || pending || (script && !script.done) || time - lastActive < (opts.settle || 16) || lit < 0.995;
      if (busy && visible) raf = requestAnimationFrame(tick); else { running = false; last = 0; }
    }
    function wake() { if (!running && visible && !E.manual) { running = true; last = 0; raf = requestAnimationFrame(tick); } }
    E.wake = wake;
    E.setVisible = function (v) { visible = v; if (v) { lastActive = Math.max(lastActive, time - (opts.settle || 16) + 0.3); wake(); } };
    E.resize = function () { var ch = layout(false); if (ch && E.onLayout) E.onLayout(); lastActive = Math.max(lastActive, time - (opts.settle || 16) + 0.3); wake(); if (E.manual) frame(0.0001); };
    /* test hook: run the piece forward by hand */
    E.advance = function (sec, fps) { E.manual = true; running = false; var n = Math.round(sec * (fps || 60)); for (var i = 0; i < n; i++) frame(1 / (fps || 60), i === n - 1); gl.finish(); };
    E.release = function () { E.manual = false; wake(); };
    E.dispose = function () { running = false; if (raf) cancelAnimationFrame(raf); var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
    layout(true);
  }

  /* ================= the page side ================= */
  function mount(root) {
    if (root.__hero) return root.__hero;
    var q = new URLSearchParams(location.search), mode = q.get('hero');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var api = { engine: null, state: 'still' }; root.__hero = api;
    if (mode === 'still' || (reduce && mode !== 'live')) { root.classList.add('hero--still'); return api; }
    var script = document.currentScript || document.querySelector('script[src*="hero.js"]');
    var base = root.getAttribute('data-hero-base') || (script ? script.src.replace(/[^/]*$/, '') : '/assets/hero/');
    var stage = root.querySelector('.hl'); if (!stage) return api;
    var canvas = document.createElement('canvas'); canvas.className = 'hl__c'; canvas.setAttribute('aria-hidden', 'true'); stage.appendChild(canvas);
    var eng;
    try { eng = new Engine(root, canvas, { base: base, dpr: +(q.get('dpr') || 2), fixed: q.get('fixed') === '1', keep: q.get('keep') === '1', sim: +(q.get('sim') || 0) || null }); }
    catch (err) { canvas.remove(); root.classList.add('hero--still'); api.error = String(err && err.message || err); return api; }
    api.engine = eng;
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); root.classList.remove('is-live'); root.classList.add('hero--still'); });

    var tiles = [].slice.call(root.querySelectorAll('[data-spill]')), tagM = root.querySelector('.hl__mat'), tagF = root.querySelector('.hl__floor'), hint = root.querySelector('.hl__hint'), again = root.querySelector('.hl__again');
    function place() {
      var A = eng.anchors; if (!A) return;
      var ch = canvas.getBoundingClientRect().height;
      if (tagM) { tagM.style.left = (A.tagM[0] * 100) + '%'; tagM.style.top = (A.tagM[1] * ch) + 'px'; }
      if (tagF) { tagF.style.left = (A.tagF[0] * 100) + '%'; tagF.style.top = (A.tagF[1] * ch) + 'px'; }
    }
    eng.onLayout = place; place();
    function label(key) {
      tiles.forEach(function (t) { var on = t.getAttribute('data-spill') === key; t.classList.toggle('is-on', on); if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
      var t = tiles.filter(function (x) { return x.getAttribute('data-spill') === key; })[0];
      if (t && tagM) { var n = tagM.querySelector('[data-hl-name]'); if (n) n.textContent = t.getAttribute('data-mat') || ''; }
      if (t && tagF) { var f = tagF.querySelector('[data-hl-floor]'); if (f) f.textContent = t.getAttribute('data-floor') || f.textContent; }
      root.setAttribute('data-liquid', key);
    }
    var first = (tiles[0] && tiles[0].getAttribute('data-spill')) || 'oil';
    if (q.get('liquid')) first = q.get('liquid');

    /* the finger is the spill */
    var active = null, touched = false;
    function frac(e) { var r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
    function free(e) { return !(e.target.closest && e.target.closest('a,button,input,select,textarea,label,summary,[data-hl-solid]')); }
    root.addEventListener('pointerdown', function (e) {
      if (api.state !== 'live' || !free(e) || (e.pointerType === 'mouse' && e.button !== 0)) return;
      var f = frac(e); if (f[1] > 1) return; eng.cancelDemo(); eng.pourAt(f[0], f[1], 0); active = e.pointerId;
      if (!touched) { touched = true; root.classList.add('is-touched'); }
    });
    root.addEventListener('pointermove', function (e) { if (e.pointerId !== active) return; var f = frac(e); eng.moveTo(f[0], f[1], 0); });
    function up(e) { if (e.pointerId !== active) return; active = null; eng.endPour(0); }
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up); root.addEventListener('pointerleave', up);
    /* keyboard and switch users pour with the same button that replays it */
    if (again) again.addEventListener('click', function () { eng.cancelDemo(); eng.setLiquid(eng.liquid, true).then(function () { eng.demo(); }); });
    tiles.forEach(function (t) {
      t.addEventListener('click', function (e) {
        if (api.state !== 'live' || e.metaKey || e.ctrlKey || e.shiftKey) return;
        var key = t.getAttribute('data-spill'); if (!LIQ[key]) return;
        e.preventDefault();
        if (eng.liquid === key) { eng.setLiquid(key, true).then(function () { eng.demo(); }); return; }
        label(key); eng.setLiquid(key).then(function () { eng.demo(); });
      });
    });

    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (en) { eng.setVisible(en[0].isIntersecting); }, { threshold: 0 }) : null;
    if (io) io.observe(root);
    document.addEventListener('visibilitychange', function () { eng.setVisible(!document.hidden); });
    var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { eng.resize(); }, 120); });

    api.ready = eng.setLiquid(first, true).then(function () {
      label(first); eng.advance(0.02); eng.manual = false;
      api.state = 'live'; root.classList.add('is-live');
      if (q.get('demo') !== '0') eng.demo(); else eng.wake();
      var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1500); }; idle(function () { eng.preload(); });
      return api;
    }).catch(function (err) { canvas.remove(); root.classList.add('hero--still'); api.error = String(err); return api; });
    return api;
  }

  window.SorbentsHero = { mount: mount, LIQ: LIQ };
  function boot() { [].forEach.call(document.querySelectorAll('[data-hero-live]'), mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
