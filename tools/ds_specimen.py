#!/usr/bin/env python3
"""Builds public/v/ds/specimen/index.html: the living specimen of the Sorbents design system.
Art (take-in, layers, fibre lens, rain) is generated here as static SVG and HTML parts; motion.js moves them.
Run: python3 tools/ds_specimen.py"""
import math, random, html, pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / 'public/v/ds/specimen/index.html'
I = '../icons.svg'

def ic(name, cls=''):
    return f'<svg class="icon {cls}" aria-hidden="true" focusable="false"><use href="{I}#i-{name}"/></svg>'

# ------------------------------------------------------------------ take-in
def ti_scene(k, mat):
    slab_top = "M52 150H268a6 6 0 0 1 5.500 3.600L308 236H12l34.500-82.400A6 6 0 0 1 52 150z"
    mat_top = "M88 166H232a5 5 0 0 1 4.600 3L258 220H62l21.400-51a5 5 0 0 1 4.600-3z"
    s = f'''<svg class="ti__art" viewBox="0 56 320 244" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="{k}st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2ECDF"/><stop offset="1" stop-color="#D3C9B6"/></linearGradient>
<linearGradient id="{k}sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B3A791"/><stop offset="1" stop-color="#8E836E"/></linearGradient>
<radialGradient id="{k}gl" cx=".28" cy=".1" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="{k}sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="{k}mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5DB87A"/><stop offset="1" stop-color="#2C8A4A"/></linearGradient>
<linearGradient id="{k}mf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17703A"/><stop offset="1" stop-color="#0A4A21"/></linearGradient>
<filter id="{k}gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.600 1"/></filter>
<clipPath id="{k}cs"><path d="{slab_top}"/></clipPath><clipPath id="{k}cm"><path d="{mat_top}"/></clipPath>
</defs>
<ellipse cx="160" cy="262" rx="158" ry="20" fill="url(#{k}sh)"/>
<path d="M12 236H308v14a9 9 0 0 1-9 9H21a9 9 0 0 1-9-9z" fill="url(#{k}sf)"/>
<path d="{slab_top}" fill="url(#{k}st)"/>
<g clip-path="url(#{k}cs)"><rect x="0" y="140" width="320" height="110" filter="url(#{k}gr)" opacity=".2"/>
<path d="M118 150 96 236M214 150l22 86" stroke="#8E836E" stroke-opacity=".35" stroke-width="1.500" fill="none"/></g>
<path d="{slab_top}" fill="url(#{k}gl)"/>
<path d="M12 236H308" stroke="#fff" stroke-opacity=".55" stroke-width="1.500"/>'''
    if mat:
        s += f'''
<ellipse cx="160" cy="226" rx="112" ry="13" fill="url(#{k}sh)"/>
<path d="M62 220H258v6.500a5.500 5.500 0 0 1-5.500 5.500h-185a5.500 5.500 0 0 1-5.500-5.500z" fill="url(#{k}mf)"/>
<path d="{mat_top}" fill="url(#{k}mt)"/>
<g clip-path="url(#{k}cm)"><rect x="50" y="160" width="220" height="70" filter="url(#{k}gr)" opacity=".34"/></g>
<path d="{mat_top}" fill="url(#{k}gl)" opacity=".55"/>
<path d="M62 220H258" stroke="#BFE9CC" stroke-opacity=".7" stroke-width="1.200"/>'''
    return s + '</svg>'

def drop_svg(k):
    return f'''<svg viewBox="0 0 28 40" aria-hidden="true"><defs><radialGradient id="{k}d" cx=".36" cy=".62" r=".7"><stop offset="0" class="liq-hi"/><stop offset=".75" class="liq-0"/></radialGradient></defs>
<path d="M14 1C14 1 3 17 3 26a11 11 0 0 0 22 0C25 17 14 1 14 1z" fill="url(#{k}d)"/><ellipse cx="9.500" cy="25" rx="2.200" ry="4.500" fill="#fff" opacity=".6"/></svg>'''

def takein():
    floor = f'''<div class="ti ti--floor"><div class="mg__stage">{ti_scene('tf', False)}
<div data-p="puddle" style="--x:60;--y:160;--w:200"><svg viewBox="0 0 220 84" aria-hidden="true"><defs><radialGradient id="tfp" cx=".42" cy=".4" r=".7"><stop offset="0" class="liq-hi" stop-opacity=".38"/><stop offset=".6" class="liq-0"/></radialGradient></defs>
<path d="M110 6C150 2 196 12 208 34c10 20-20 40-58 44-30 4-54-2-80 0C36 80 6 66 8 44 10 20 60 10 110 6z" fill="#000" opacity=".25" transform="translate(0 3)"/>
<path d="M110 6C150 2 196 12 208 34c10 20-20 40-58 44-30 4-54-2-80 0C36 80 6 66 8 44 10 20 60 10 110 6z" fill="url(#tfp)"/>
<path d="M38 34C66 16 118 12 156 17" stroke="#fff" stroke-opacity=".5" stroke-width="3.500" stroke-linecap="round" fill="none"/><ellipse cx="172" cy="24" rx="7" ry="2.500" fill="#fff" opacity=".45"/></svg></div>
<div data-p="run" style="--x:92;--y:230;--w:34;transform-origin:50% 0"><svg viewBox="0 0 34 30" aria-hidden="true"><path class="liq" d="M4 0h26c1 9-3 13-4 19-1 7-5 11-9 11s-7-5-8-11C8 12 3 9 4 0z"/><path d="M11 5c0 7 2 11 3 16" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round" fill="none"/></svg></div>
<div data-p="ring" style="--x:118;--y:181;--w:84"><svg viewBox="0 0 84 32" aria-hidden="true"><ellipse cx="42" cy="16" rx="40" ry="14" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/></svg></div>
<div data-p="drop" style="--x:149;--y:165;--w:22">{drop_svg('tf')}</div>
</div><p class="cap"><b>Bare floor</b><span>It spreads.</span></p></div>'''
    mat = f'''<div class="ti ti--mat"><div class="mg__stage">{ti_scene('tm', True)}
<div data-p="stain" style="--x:92;--y:171;--w:136"><svg viewBox="0 0 136 50" aria-hidden="true"><defs><radialGradient id="tms" cx=".5" cy=".5" r=".5"><stop offset="0" class="stain-c"/><stop offset=".62" class="stain-c" stop-opacity=".92"/><stop offset="1" class="stain-c" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="68" cy="25" rx="66" ry="24" fill="url(#tms)"/><ellipse cx="58" cy="22" rx="40" ry="14" fill="url(#tms)" opacity=".7"/></svg></div>
<div data-p="wick" style="--x:112;--y:220.500;--w:96"><svg viewBox="0 0 96 11" aria-hidden="true"><defs><linearGradient id="tmw" x1="0" x2="1"><stop offset="0" class="stain-c" stop-opacity="0"/><stop offset=".3" class="stain-c"/><stop offset=".7" class="stain-c"/><stop offset="1" class="stain-c" stop-opacity="0"/></linearGradient></defs><path d="M0 0h96v5c-20 6-76 6-96 0z" fill="url(#tmw)"/></svg></div>
<div data-p="bead" style="--x:126;--y:183;--w:68"><svg viewBox="0 0 68 28" aria-hidden="true"><defs><radialGradient id="tmb" cx=".4" cy=".35" r=".7"><stop offset="0" class="liq-hi"/><stop offset=".6" class="liq-0"/></radialGradient></defs><ellipse cx="34" cy="17" rx="32" ry="10" fill="#000" opacity=".3"/><ellipse cx="34" cy="14" rx="32" ry="12" fill="url(#tmb)"/><path d="M12 11c10-6 26-7 38-4" stroke="#fff" stroke-opacity=".55" stroke-width="2.500" stroke-linecap="round" fill="none"/></svg></div>
<div data-p="ring" style="--x:124;--y:183;--w:72"><svg viewBox="0 0 84 32" aria-hidden="true"><ellipse cx="42" cy="16" rx="40" ry="14" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/></svg></div>
<div data-p="drop" style="--x:149;--y:165;--w:22">{drop_svg('tm')}</div>
</div><p class="cap"><b>On the mat</b><span>It is held.</span></p></div>'''
    return f'''<div class="mg takein l-oil" data-mg="take-in" role="group" aria-label="A drop on bare floor spreads. The same drop on the mat is held.">
<div class="takein__pair">{floor}{mat}</div>
<div class="mg__ctl motion-only">
<div class="seg" role="radiogroup" aria-label="Liquid in the drawing"><label><input type="radio" name="ti-liq" data-liq="oil" checked>Oil</label><label><input type="radio" name="ti-liq" data-liq="water">Water</label></div>
<button class="btn btn--glass btn--sm" type="button" data-replay>{ic('replay')}Play again</button></div></div>'''

# ------------------------------------------------------------------ layers
def slab(k, t, top, left, right, extra=''):
    h = 150 + t
    return f'''<svg viewBox="0 0 300 {h}" aria-hidden="true" focusable="false"><defs>
<linearGradient id="{k}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{top[0]}"/><stop offset="1" stop-color="{top[1]}"/></linearGradient>
<linearGradient id="{k}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{left[0]}"/><stop offset="1" stop-color="{left[1]}"/></linearGradient>
<linearGradient id="{k}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{right[0]}"/><stop offset="1" stop-color="{right[1]}"/></linearGradient>
<clipPath id="{k}cl"><path d="M8 70 150 132v{t}L8 {70+t}z"/></clipPath><clipPath id="{k}cr"><path d="M150 132 292 70v{t}L150 {132+t}z"/></clipPath><clipPath id="{k}ct"><path d="M150 8 292 70 150 132 8 70z"/></clipPath></defs>
<g stroke-linejoin="round" stroke-width="8">
<path d="M8 70 150 132v{t}L8 {70+t}z" fill="url(#{k}l)" stroke="url(#{k}l)"/>
<path d="M150 132 292 70v{t}L150 {132+t}z" fill="url(#{k}r)" stroke="url(#{k}r)"/>
<path d="M150 8 292 70 150 132 8 70z" fill="url(#{k}t)" stroke="url(#{k}t)"/></g>{extra}
<path d="M8 70 150 132 292 70" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.500" stroke-linejoin="round"/></svg>'''

def iso(i, j, n=8):  # a point on the top face grid
    return 150 + (i - j) * 142 / n, 70 + (i + j - n) * 62 / n

def layers():
    rnd = random.Random(11)
    dots = ''.join(f'<ellipse cx="{iso(i,j)[0]:.1f}" cy="{iso(i,j)[1]:.1f}" rx="2.600" ry="1.300" fill="#8FBD9E"/>' for i in range(1, 8) for j in range(1, 8))
    top = slab('lt', 10, ('#FBFEFB', '#CFE6D6'), ('#B5D6BF', '#9CC6A9'), ('#8FBD9E', '#78AD89'), f'<g clip-path="url(#ltct)">{dots}</g>')
    # core: fibres on the sides, flecks of the recycled textile it is made of
    fl = []
    for _ in range(70):
        x = rnd.uniform(10, 148); y0 = 70 + (x - 8) * 62 / 142; y = y0 + rnd.uniform(4, 40); L = rnd.uniform(6, 16); a = rnd.uniform(-.5, .9)
        c = rnd.choice(['#9ED6AE', '#9ED6AE', '#CFEFD6', '#E06A5A', '#5B8FD6', '#E8C65A'])
        fl.append(f'<path d="M{x:.1f} {y:.1f}q{L/2:.1f} {rnd.uniform(-3,3):.1f} {L*math.cos(a):.1f} {L*math.sin(a):.1f}" stroke="{c}" stroke-opacity=".75" stroke-width="1.300" fill="none" stroke-linecap="round"/>')
    fr = []
    for _ in range(70):
        x = rnd.uniform(152, 290); y0 = 132 - (x - 150) * 62 / 142; y = y0 + rnd.uniform(4, 40); L = rnd.uniform(6, 16); a = rnd.uniform(-.9, .5)
        c = rnd.choice(['#7CC493', '#7CC493', '#A9DDB8', '#C9584A', '#4A78B8', '#D9B54A'])
        fr.append(f'<path d="M{x:.1f} {y:.1f}q{L/2:.1f} {rnd.uniform(-3,3):.1f} {L*math.cos(a):.1f} {L*math.sin(a):.1f}" stroke="{c}" stroke-opacity=".7" stroke-width="1.300" fill="none" stroke-linecap="round"/>')
    sp = ''.join(f'<circle cx="{rnd.uniform(20,280):.1f}" cy="{rnd.uniform(15,125):.1f}" r="{rnd.uniform(.6,1.4):.1f}" fill="{rnd.choice(["#BFE9CC","#1F7A3E","#E06A5A","#5B8FD6","#E8C65A","#BFE9CC"])}" opacity=".7"/>' for _ in range(120))
    core = slab('lc', 42, ('#5DB87A', '#2C8A4A'), ('#23803F', '#165F2E'), ('#17703A', '#0D4F24'),
                f'<g clip-path="url(#lccl)">{"".join(fl)}</g><g clip-path="url(#lccr)">{"".join(fr)}</g><g clip-path="url(#lcct)">{sp}</g>')
    stain = '''<svg class="stain" viewBox="0 0 300 192" aria-hidden="true"><defs><radialGradient id="lcs" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#160E06" stop-opacity=".92"/><stop offset=".7" stop-color="#160E06" stop-opacity=".8"/><stop offset="1" stop-color="#160E06" stop-opacity="0"/></radialGradient>
<linearGradient id="lcv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160E06" stop-opacity=".9"/><stop offset="1" stop-color="#160E06" stop-opacity="0"/></linearGradient></defs>
<ellipse cx="150" cy="72" rx="62" ry="27" fill="url(#lcs)"/><path d="M104 112 150 132l46-20v30q-22 24-46 30-24-6-46-30z" fill="url(#lcv)"/></svg>'''
    gd = ''.join(f'<ellipse cx="{iso(i,j,10)[0]:.1f}" cy="{iso(i,j,10)[1]:.1f}" rx="2" ry="1" fill="#2C8A4A"/>' for i in range(1, 10) for j in range(1, 10))
    base = slab('lb', 8, ('#12702F', '#0A4A21'), ('#083C1A', '#052C13'), ('#062F14', '#04220E'), f'<g clip-path="url(#lbct)">{gd}</g>')
    return f'''<div class="mg layers ly" data-mg="layers" role="group" aria-label="The mat's three layers lift apart: top, core and base. A drop goes through the top, soaks into the core and stops at the base.">
<div class="mg__stage">
<div class="ly__slab" data-p="base" style="--x:6;--y:262;--w:270">{base}</div>
<div data-p="stop" style="--x:101;--y:309;--w:80"><svg viewBox="0 0 80 36" aria-hidden="true"><ellipse cx="40" cy="18" rx="37" ry="15" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2.500"/></svg></div>
<div class="ly__slab" data-p="core" style="--x:6;--y:120;--w:270">{core}{stain}</div>
<div class="ly__slab" data-p="top" style="--x:6;--y:24;--w:270">{top}</div>
<div data-p="drop" style="--x:131;--y:155;--w:20">{drop_svg('ly').replace('class="liq-hi"','stop-color="#B9812F"').replace('class="liq-0"','stop-color="#1B120A"')}</div>
<span class="ly__tag" data-p="tag" style="--x:258;--y:73"><i>1</i>Top</span>
<span class="ly__tag" data-p="tag" style="--x:258;--y:184"><i>2</i>Core</span>
<span class="ly__tag" data-p="tag" style="--x:258;--y:312"><i>3</i>Base</span>
</div>
<div class="mg__ctl motion-only"><button class="btn btn--glass btn--sm" type="button" data-replay>{ic('replay')}Play again</button></div></div>'''

# ------------------------------------------------------------------ fibre lens
def bez(p, t):
    (x0, y0), (x1, y1), (x2, y2), (x3, y3) = p; u = 1 - t
    return (u**3*x0 + 3*u*u*t*x1 + 3*u*t*t*x2 + t**3*x3, u**3*y0 + 3*u*u*t*y1 + 3*u*t*t*y2 + t**3*y3)

def fibre():
    rnd = random.Random(8); strands = []
    for n in range(62):
        a = rnd.uniform(0, math.pi); cx, cy = rnd.uniform(8, 92), rnd.uniform(8, 92)
        L = rnd.uniform(42, 62); dx, dy = math.cos(a) * L, math.sin(a) * L; nx, ny = -math.sin(a), math.cos(a)
        o1, o2 = rnd.uniform(-48, 48), rnd.uniform(-48, 48)
        p0 = (cx - dx, cy - dy); p3 = (cx + dx, cy + dy)
        p1 = (cx - dx/3 + nx*o1, cy - dy/3 + ny*o1); p2 = (cx + dx/3 + nx*o2, cy + dy/3 + ny*o2)
        strands.append((p0, p1, p2, p3))
    def path(p): return 'M%.1f %.1fC%.1f %.1f %.1f %.1f %.1f %.1f' % (p[0][0], p[0][1], p[1][0], p[1][1], p[2][0], p[2][1], p[3][0], p[3][1])
    back, mid, front = strands[:26], strands[26:48], strands[48:]
    col_mid = ['#A7AFA3', '#B8B0A0', '#98A297', '#C4BBA9', '#C2554A', '#A7AFA3', '#4A78B8', '#B8B0A0', '#D0A93E', '#98A297']
    col_front = ['#8A968B', '#9C9484', '#7D8A7F', '#B5574B', '#8A968B', '#9C9484', '#466FA9']
    wm = [rnd.uniform(1.0, 1.4) for _ in mid]; wf = [rnd.uniform(1.9, 2.6) for _ in front]
    art = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice"><defs><filter id="fbb"><feGaussianBlur stdDeviation=".55"/></filter></defs><g fill="none" stroke-linecap="round">'
    art += '<g opacity=".6" filter="url(#fbb)">' + ''.join(f'<path d="{path(p)}" stroke="{rnd.choice(["#BDB5A3","#C9C1AF","#B1B8AC"])}" stroke-width="{rnd.uniform(.7,1.2):.2f}"/>' for p in back) + '</g>'
    art += ''.join(f'<path d="{path(p)}" stroke="#4B554C" stroke-opacity=".22" stroke-width="{wm[i]+.5:.2f}" transform="translate(.35 .6)"/><path d="{path(p)}" stroke="{col_mid[i % len(col_mid)]}" stroke-width="{wm[i]:.2f}"/>' for i, p in enumerate(mid))
    art += ''.join(f'<path d="{path(p)}" stroke="#2F3A31" stroke-opacity=".28" stroke-width="{wf[i]+.7:.2f}" transform="translate(.6 1)"/><path d="{path(p)}" stroke="{col_front[i % len(col_front)]}" stroke-width="{wf[i]:.2f}"/><path d="{path(p)}" stroke="#fff" stroke-opacity=".55" stroke-width=".38" transform="translate(-.3 -.42)"/>' for i, p in enumerate(front))
    art += '</g></svg>'
    C = (50, 40)
    wet = ''
    for ring, r in enumerate((16, 30, 45)):
        wet += f'<svg class="fb__wet" data-p="wet" style="--x:0;--y:0;--w:100" data-ring="{ring}" viewBox="0 0 100 100" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><clipPath id="fbw{ring}"><circle cx="{C[0]}" cy="{C[1]}" r="{r}"/></clipPath></defs><g clip-path="url(#fbw{ring})" fill="none" stroke-linecap="round"><g style="stroke:var(--liq)" stroke-opacity=".5">'
        wet += ''.join(f'<path d="{path(p)}" stroke-width="{wm[i]:.2f}"/>' for i, p in enumerate(mid)) + ''.join(f'<path d="{path(p)}" stroke-width="{wf[i]:.2f}"/>' for i, p in enumerate(front))
        wet += '</g><g style="stroke:var(--liq-hi)" stroke-opacity=".8">' + ''.join(f'<path d="{path(p)}" stroke-width=".34" transform="translate(-.32 -.46)"/>' for p in front) + '</g></g></svg>'
    pts = []
    S = mid + front
    samp = [[bez(p, t / 60) for t in range(61)] for p in S]
    for i in range(len(S)):
        for j in range(i + 1, len(S)):
            best = None
            for a in range(0, 61, 2):
                for b in range(0, 61, 2):
                    dd = (samp[i][a][0] - samp[j][b][0])**2 + (samp[i][a][1] - samp[j][b][1])**2
                    if dd < 1.2 and (best is None or dd < best[0]): best = (dd, a, i)
            if best:
                x, y = samp[best[2]][best[1]]; x2, y2 = samp[best[2]][min(60, best[1] + 2)]
                dist = math.hypot(x - C[0], y - C[1])
                if dist < 44 and 5 < x < 95 and 5 < y < 95: pts.append((dist, x, y, math.degrees(math.atan2(y2 - y, x2 - x))))
    pts.sort(); keep = []
    for p in pts:
        if all(math.hypot(p[1] - q[1], p[2] - q[2]) > 9.5 for q in keep): keep.append(p)
    blobs = ''
    for dist, x, y, rot in keep[:40]:
        w = rnd.uniform(7.5, 13) * (1.2 - dist / 75)
        blobs += f'<i class="fb__blob" data-p="blob" data-d="{dist/44:.2f}" style="--x:{x:.1f};--y:{y:.1f};--w:{w:.1f};--ar:{rnd.uniform(1.25,1.9):.2f};--rot:{rot:.0f}deg"></i>'
    return f'''<div class="mg fibre fb l-oil" data-mg="fibre" role="group" aria-label="Inside the mat, seen close: the drop is drawn along the fibres and held where they cross.">
<div class="mg__stage"><i class="fb__pool" data-p="pool" style="--x:50;--y:40;--w:96"></i>{art}{wet}{blobs}<i class="fb__drop" data-p="drop" style="--x:50;--y:36;--w:30"></i><i class="fb__glass"></i></div>
<div class="mg__ctl motion-only" style="justify-content:center">
<div class="seg" role="radiogroup" aria-label="Liquid in the lens"><label><input type="radio" name="fb-liq" data-liq="oil" checked>Oil</label><label><input type="radio" name="fb-liq" data-liq="water">Water</label></div>
<button class="btn btn--glass btn--sm" type="button" data-replay>{ic('replay')}Play again</button></div></div>'''

# ------------------------------------------------------------------ rain
def rain():
    def xl(y): return 150 - (y - 119) * 90 / 151
    def xr(y): return 210 + (y - 119) * 90 / 151
    ties = ''
    for y in (124, 131, 141, 155, 174, 201, 240):
        s = .18 + (y - 119) / 151; ties += f'<rect x="{xl(y)-16*s:.1f}" y="{y:.1f}" width="{xr(y)-xl(y)+32*s:.1f}" height="{6*s+1:.1f}" rx="{1.5*s:.1f}" fill="#6E5236"/><rect x="{xl(y)-16*s:.1f}" y="{y:.1f}" width="{xr(y)-xl(y)+32*s:.1f}" height="{1.2*s+.4:.1f}" fill="#A07C54"/>'
    stones = ''; rnd = random.Random(3)
    for _ in range(150):
        y = rnd.uniform(121, 268); s = .15 + (y - 119) / 151; x = rnd.uniform(0, 360)
        stones += f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{3.4*s:.1f}" ry="{1.7*s:.1f}" fill="{rnd.choice(["#8E836E","#B9AE96","#7A705D","#D2C8B2"])}" opacity=".75"/>'
    mat = "M139 150H221L288 262H72z"
    art = f'''<svg class="rn__art" viewBox="0 0 360 270" aria-hidden="true" focusable="false"><defs>
<linearGradient id="rnm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E8C4C"/><stop offset="1" stop-color="#13602D"/></linearGradient>
<linearGradient id="rnr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6C6F72"/><stop offset=".5" stop-color="#D7DADC"/><stop offset="1" stop-color="#7C7F82"/></linearGradient>
<filter id="rng" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.600 1"/></filter>
<clipPath id="rnc"><path d="{mat}"/></clipPath></defs>
<path d="M0 119c40-16 80-6 120-12s70-18 120-10 80 4 120 14v8H0z" fill="#7FA795" opacity=".55"/>
<path d="M0 119c50-8 110-4 170-9s120-2 190 9z" fill="#5E8C76" opacity=".5"/>
{stones}{ties}
<path d="M146 119h5L66 270H50z" fill="url(#rnr)"/><path d="M209 119h5L310 270H294z" fill="url(#rnr)"/>
<path d="M139 150H221L288 262H72z" fill="#000" opacity=".28" transform="translate(0 4)"/>
<path d="{mat}" fill="url(#rnm)" stroke="url(#rnm)" stroke-width="5" stroke-linejoin="round"/>
<g clip-path="url(#rnc)"><rect x="60" y="145" width="240" height="125" filter="url(#rng)" opacity=".35"/></g>
<path d="M139 150H221" stroke="#BFE9CC" stroke-opacity=".55" stroke-width="1"/></svg>'''
    beads = [(150, 162, 9), (204, 170, 10), (130, 182, 11), (226, 196, 12), (114, 208, 13), (238, 224, 15), (134, 234, 15), (196, 244, 17), (98, 247, 16)]
    parts = '<i class="rn__warm"></i><i class="rn__sun" data-p="sun" style="--x:258;--y:8;--w:86"></i>'
    parts += '''<div data-p="oil" style="--x:138;--y:182;--w:72;position:absolute"><svg viewBox="0 0 72 34" aria-hidden="true"><defs><radialGradient id="rno" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0C0703"/><stop offset=".72" stop-color="#140C05" stop-opacity=".95"/><stop offset="1" stop-color="#140C05" stop-opacity="0"/></radialGradient></defs>
<path d="M36 2c16-2 32 5 33 15s-14 16-30 15C22 33 3 28 3 17S20 4 36 2z" fill="url(#rno)"/><path d="M18 13c7-5 20-6 30-4" stroke="#C08A3A" stroke-opacity=".5" stroke-width="1.500" stroke-linecap="round" fill="none"/></svg></div>'''
    parts += '<i class="rn__halo" data-p="halo" style="--x:174;--y:199;--w:92"></i>'
    for x, y, w in beads:
        parts += f'<i class="rn__ghost" data-p="g" style="--x:{x};--y:{y};--w:{w+3}"></i>'
    for x, y, w in beads:
        parts += f'<i class="rn__wisp" data-p="w" style="--x:{x};--y:{y};--w:{w*1.3:.0f}"></i><i class="rn__bead" data-p="b" style="--x:{x};--y:{y};--w:{w+4}"></i>'
    return f'''<div class="mg rain rn" data-mg="rain" data-play="ask" role="group" aria-label="An outdoor track mat after rain. The rain evaporates out of the mat. The oil stays held in it.">
<div class="mg__stage">{art}{parts}</div>
<div class="predict"><p class="predict__q" id="pq">The sun comes out. What is left in the mat?</p>
<div class="acts" role="group" aria-labelledby="pq"><button class="btn btn--solid" type="button" data-predict="both">Rain and oil</button><button class="btn btn--solid" type="button" data-predict="oil">Only the oil</button><button class="btn btn--solid" type="button" data-predict="none">Nothing</button></div></div>
<p class="result" aria-live="polite">{ic('check')}<span><b class="t-label" style="display:block;font-size:1.375rem">Only the oil.</b>The rain evaporates. The oil stays held in the mat.</span></p>
<div class="mg__ctl motion-only" style="margin-top:.75rem"><button class="btn btn--quiet" type="button" data-replay>{ic('replay')}Play again</button></div></div>'''

# ------------------------------------------------------------------ content
LIQ = {'Oil': ('oil', 'l-oil'), 'Water': ('water', 'l-water'), 'Universal': ('universal', ''), 'Chemicals': ('chemical', 'l-chem'), 'Body fluids': ('body-fluids', 'l-fluid')}
PRODUCTS = {
 'W-278': dict(name='Rag Rug', kind='Industrial absorbent mats', img='roll-open', catches=['Oil', 'Water', 'Universal'], origin='Made in Canada', benefit='Under traffic it densifies rather than tearing.', alt='A grey Rag Rug roll with a length unrolled'),
 'W-282': dict(name='BSM', kind='Barrier spill absorbent mats', img='t-w282', catches=['Oil', 'Universal'], origin='Made in USA', benefit='A barrier backing keeps the spill off the floor.', alt='A charcoal BSM roll with its black barrier backing showing'),
 'W-281': dict(name='Ultra Heavy Duty', kind='Oil absorbent mats for track and yard', img='t-w281', catches=['Oil', 'Chemicals'], origin='Made in USA', benefit='Traps oil and lets rain evaporate.', alt='A black track mat unrolled from a roll with a white dimpled back'),
 'W-280': dict(name='StickyBack', kind='Anti-slip absorbent mats', img='t-w280', catches=['Universal'], origin='Made in USA', benefit='An adhesive back holds it where you lay it.', alt='A dark grey StickyBack roll with a length unrolled'),
 'W-393': dict(name='Universal Meltblown', kind='Absorbent pads and rolls', img='t-w393', bleed=True, catches=['Universal'], origin='Made in USA', benefit='', alt='A stack of grey dimpled absorbent pads'),
 'W-401': dict(name='StickyBack Healthcare', kind='Leakproof absorbent surgical mats', img='t-w401', bleed=True, catches=['Water', 'Body fluids'], origin='Made in USA', benefit='', alt='A grey dimpled surgical mat unrolled'),
 'W-446': dict(name='Hazmat Fine Fiber', kind='Pads for aggressive chemicals', img=None, draw='pad', catches=['Chemicals', 'Universal'], origin='Made in USA', benefit='', alt=''),
 'W-649': dict(name='Non-Skid Surgical Mat', kind='Leakproof, no adhesive', img=None, draw='roll', catches=['Body fluids', 'Water'], origin='Made in USA', benefit='', alt=''),
}
def pcard(w):
    p = PRODUCTS[w]
    if p['img']:
        well = f'<div class="pcard__well{" pcard__well--bleed" if p.get("bleed") else ""}"><img src="../img/{p["img"]}-600.webp" srcset="../img/{p["img"]}-600.webp 600w, ../img/{p["img"]}-1{"000" if p["img"] in ("roll-open",) else "200"}.webp 1{"000" if p["img"] in ("roll-open",) else "200"}w" sizes="(min-width:1000px) 24rem, (min-width:640px) 50vw, 100vw" width="600" height="600" alt="{html.escape(p["alt"])}" loading="lazy">'
    else:
        well = f'<div class="pcard__well pcard__well--drawn">{ic(p["draw"])}'
    well += f'<div class="pcard__tags"><span class="chip chip--code">{w}</span><span class="chip chip--glass">{ic("made")}{p["origin"]}</span></div></div>'
    cat = ''.join(f'<li class="{LIQ[c][1]}">{ic(LIQ[c][0])}{c}</li>' for c in p['catches'])
    return f'''<article class="pcard" data-acts>{well}<div class="pcard__body">
<div><h3 class="pcard__name">{p["name"]}</h3><p class="pcard__kind">{p["kind"]}</p></div>
<ul class="catches" aria-label="What it catches">{cat}</ul>
<p class="pcard__benefit">{p["benefit"]}</p>
<div class="pcard__acts"><a class="btn btn--act btn--block" href="https://wazoodle.com" rel="noopener">See price and buy<span class="vh"> {p["name"]} on Wazoodle</span>{ic("out")}</a><a class="btn btn--quiet" href="#quote">Pallet quote<span class="vh"> for {p["name"]}</span></a></div>
</div></article>'''

SW = [('Paper', '--p-paper', '#F3EEE4', 'The page', 'ink'), ('Kraft', '--p-kraft', '#E9E1D2', 'A deeper field', 'ink'), ('Card', '--p-card', '#FBF8F2', 'Cards', 'ink'), ('Ink', '--p-ink', '#1F1C18', '14.67 on paper', 'bone'),
      ('Sig', '--p-sig', '#1A7A3A', 'Brand marks', 'white'), ('Deep', '--p-deep', '#0D672E', 'Headings, the mat. 6.06', 'white'), ('Sig dark', '--p-sig-dk', '#125A2A', 'Links. 7.20', 'white'), ('Wash', '--p-wash', '#DDEEE4', 'Spec panels', 'ink'),
      ('Spark', '--p-spark', '#FFD200', 'Act here, only', 'ink'), ('Graphite', '--p-graphite', '#17191B', 'Dark ground', 'bone'), ('Bone', '--p-bone', '#ECE6DA', 'Dark ink. 14.18', 'ink'), ('Sig light', '--p-sig-d', '#60B878', 'Dark brand. 7.24', 'ink')]
LSW = [('Oil', '--oil', 'l-oil', 'oil'), ('Water', '--water', 'l-water', 'water'), ('Chemical', '--chem', 'l-chem', 'chemical'), ('Body fluids', '--fluid', 'l-fluid', 'body-fluids')]
ICONS = [('Liquids', [('oil', 'Oil', 'l-oil'), ('water', 'Water', 'l-water'), ('chemical', 'Chemical', 'l-chem'), ('body-fluids', 'Body fluids', 'l-fluid'), ('universal', 'Universal', '')]),
         ('Places', [('shop-floor', 'Shop floor', ''), ('walkway', 'Walkway', ''), ('track', 'Track', ''), ('outdoor', 'Outdoor ground', ''), ('clinic', 'Clinic', ''), ('vehicle', 'Vehicle traffic', ''), ('on-water', 'On water', '')]),
         ('Formats', [('roll', 'Roll', ''), ('pad', 'Pad', ''), ('pallet', 'Pallet', ''), ('trailer', 'Trailer', ''), ('sock', 'Sock', ''), ('cut', 'Cut to size', '')]),
         ('Proof', [('recycled', 'Recycled', ''), ('made', 'Made in USA', ''), ('document', 'Document', ''), ('test', 'Test', ''), ('reply-clock', 'Reply time', ''), ('person', 'Person', '')]),
         ('Actions', [('buy', 'Buy', ''), ('quote', 'Quote', ''), ('email', 'Email', ''), ('call', 'Call', ''), ('sample', 'Sample', '')])]

def tiles(name, items, checked):
    return ''.join(f'<label class="tile {c}"><input type="radio" name="{name}" value="{v}"{" checked" if v == checked else ""}><span class="tile__ic">{ic(i)}</span>{l}</label>' for v, i, l, c in items)

def page():
    sw = ''.join(f'<li class="sw" style="background:var({v});color:{ {"ink":"#1F1C18","bone":"#ECE6DA","white":"#fff"}[on] }"><b>{n}</b><span>{h}</span><small>{use}</small></li>' for n, v, h, use, on in SW)
    lsw = ''.join(f'<li class="chip chip--liq {c}">{n}</li>' for n, v, c, i in LSW)
    icons = ''.join(f'<div class="ic-group"><h3 class="t-h3">{g}</h3><ul class="ic-grid">' + ''.join(f'<li><button class="ic-tile {c}" type="button">{ic(i)}<span>{l}</span></button></li>' for i, l, c in items) + '</ul></div>' for g, items in ICONS)
    cards = ''.join(pcard(w) for w in ('W-278', 'W-282', 'W-281', 'W-280', 'W-393', 'W-401', 'W-446'))
    import json
    pj = json.dumps({w: pcard(w) for w in PRODUCTS})
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#072E16">
<title>Sorbents design system: living specimen</title>
<link rel="preload" as="image" href="../img/pour-1000.webp" imagesrcset="../img/pour-1000.webp 1000w, ../img/pour-1600.webp 1600w" imagesizes="100vw">
<link rel="preload" as="font" type="font/woff2" href="../fonts/barlow-semicondensed-600-sub.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="../fonts/atkinson-next-var-sub.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="../fonts/barlow-sc-digits-400.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="../fonts/barlow-sc-digits-700.woff2" crossorigin>
<link rel="stylesheet" href="../tokens.css">
<link rel="stylesheet" href="../components.css">
<style>
/* specimen-only furniture */
.sw-grid{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem}}
@media (min-width:700px){{.sw-grid{{grid-template-columns:repeat(4,minmax(0,1fr))}}}}
.sw{{display:grid;align-content:end;gap:.1rem;min-height:8.5rem;padding:1rem;border-radius:var(--r-card);box-shadow:var(--lift-1),0 0 0 1px var(--edge) inset}}
.sw b{{font:600 1.5rem/1 var(--f-head)}} .sw span{{font:600 1.0625rem var(--f-head);font-variant-numeric:tabular-nums}} .sw small{{font-size:1rem;line-height:1.3}}
.block{{margin-top:clamp(2.5rem,2rem + 2vw,4rem)}}
.block>.t-h3{{color:var(--head);margin-bottom:1rem}}
.type-row{{display:grid;gap:.6rem;padding:1.3rem 0}} .type-row+.type-row{{box-shadow:0 -1px 0 var(--edge)}}
.type-row small{{color:var(--ink-2);font-size:1rem}}
.ic-group+.ic-group{{margin-top:2.25rem}} .ic-group .t-h3{{color:var(--head);margin-bottom:.8rem}}
.ic-grid{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}}
@media (min-width:700px){{.ic-grid{{grid-template-columns:repeat(auto-fill,minmax(8.5rem,1fr))}}}}
.ic-tile{{display:grid;justify-items:center;gap:.5rem;width:100%;min-height:7rem;padding:1rem .4rem .8rem;border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);box-shadow:var(--lift-1);font:600 1rem/1.15 var(--f-head);cursor:pointer;transition:transform var(--m-press)}}
.ic-tile:active{{transform:scale(.96)}} .ic-tile .icon{{width:40px;height:40px;color:var(--liq,var(--head))}}
.tempo{{display:grid;gap:.6rem}} .tempo li{{display:grid;grid-template-columns:7.5rem 1fr;gap:1rem;align-items:center;padding:.8rem 1rem;border-radius:var(--r-card);background:var(--surface);box-shadow:var(--lift-1)}}
.tempo b{{font:600 1.125rem/1.1 var(--f-head)}} .tempo small{{display:block;font-size:1rem;color:var(--ink-2)}}
.tempo .track{{position:relative;height:14px;border-radius:99px;background:var(--panel)}} .tempo .dot{{position:absolute;right:0;top:-5px;width:24px;height:24px;border-radius:50%;background:var(--deep);box-shadow:0 6px 10px -4px rgba(9,60,28,.8)}}
.fields{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}} .fields .field{{padding:1rem;border-radius:var(--r-card);min-height:6.5rem;display:grid;align-content:end;font:600 1.125rem var(--f-head);box-shadow:0 0 0 1px var(--edge) inset}}
.stack{{display:grid;gap:1rem}}
@media (max-width:300px){{.sw-grid,.fields,.ic-grid{{grid-template-columns:1fr}}.tempo li{{grid-template-columns:1fr}}}}
.film-note{{margin-top:.8rem}}
</style>
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#main">Skip to the system</a>
<header class="top">
<a class="brand" href="#main"><span class="brand__mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 7.200 6 10.500a6 6 0 0 1-12 0C6 10.200 9 7 12 3z" fill="#FFD200"/></svg></span><span><b>Sorbents</b><small>SupAbsorb Tech mats</small></span></a>
<div class="top__acts"><button class="round needs-js" type="button" data-theme-toggle aria-label="Switch between light and dark">{ic('sun')}</button><a class="round" href="#router" aria-label="Find the right mat">{ic('menu')}</a></div>
</header>

<main id="main">
<!-- HERO: one picture, one idea. data-film is the slot for a muted film; the photo is its poster. -->
<section class="hero" aria-labelledby="h" data-film>
<div class="hero__media"><img src="../img/pour-1000.webp" srcset="../img/pour-1000.webp 1000w, ../img/pour-1600.webp 1600w" sizes="100vw" width="1600" height="1119" alt="Motor oil poured onto the grey Rag Rug pools and soaks into the fibres instead of running across the floor" fetchpriority="high" style="--focus-x:48%"></div>
<div class="hero__shade"></div>
<div class="wrap">
<div class="chips"><span class="chip chip--code">W-278</span><span class="chip chip--glass">SupAbsorb Tech</span><span class="chip chip--glass">{ic('made')}Made in Canada</span></div>
<h1 class="t-mega hero__name" id="h">Rag Rug</h1>
<p class="hero__sub">Industrial absorbent mats</p>
<p class="t-lede">Takes oil and water off shop floors and walkways, and holds them.</p>
<div class="acts"><a class="btn btn--act" href="https://wazoodle.com" rel="noopener">See price and buy on Wazoodle{ic('out')}</a><a class="btn btn--glass" href="#quote">{ic('quote')}Pallet quote</a></div>
</div>
</section>

<!-- BIG FIGURES straight under the hero -->
<section class="field field--deep field--sheet field--tight" aria-label="Rag Rug in figures">
<div class="wrap"><ul class="band">
<li><b class="t-num"><span data-count="90">90</span><small>%</small></b><span class="t-small">recycled textile</span></li>
<li><b class="t-num"><span data-count="277">277</span><small>mils</small></b><span class="t-small">thick</span></li>
<li><b class="t-num"><span data-count="150">150</span><small>ft</small></b><span class="t-small">on every full roll</span></li>
<li><b class="t-num"><span data-count="14.5">14.5</span><small>oz</small></b><span class="t-small">per square yard</span></li>
</ul></div>
</section>

<!-- ROUTER -->
<section class="field field--sheet" id="router" aria-label="Find the right mat">
<div class="wrap">
<h2 class="vh">Find the right mat</h2>
<form class="router" id="rt" onsubmit="return false">
<fieldset><legend>What spilled?</legend><div class="tiles">{tiles('liq', [('oil','oil','Oil','l-oil'),('water','water','Water','l-water'),('chem','chemical','Chemical','l-chem'),('fluid','body-fluids','Body fluids','l-fluid'),('any','universal','A mix','')], 'oil')}</div></fieldset>
<fieldset><legend class="is-second">Where?</legend><div class="tiles">{tiles('place', [('shop','shop-floor','Shop floor',''),('walk','walkway','Walkway',''),('track','track','Track',''),('out','outdoor','Outdoor ground',''),('clinic','clinic','Clinic',''),('veh','vehicle','Vehicle traffic','')], 'shop')}</div></fieldset>
<div class="answer" aria-live="polite"><p class="answer__line" id="rt-line">{ic('check')}<span>For oil on a shop floor</span></p><div class="answer__cards" id="rt-cards">{pcard('W-278')}{pcard('W-282')}</div></div>
</form>
</div>
</section>

<!-- THE TAKE-IN -->
<section class="field field--dark field--sheet" aria-labelledby="h-ti">
<div class="wrap split split--art">
<div class="sec-head" style="margin:0"><p class="t-label">{ic('oil')}The take-in</p><h2 class="t-h2" id="h-ti">Same drop. Two floors.</h2><p class="t-lede t-2">On bare concrete a spill spreads until someone finds it. On the mat it is taken in and held.</p></div>
{takein()}
</div>
</section>

<!-- GAIN TILES and PROBLEM, ANSWER -->
<section class="field field--sheet" aria-labelledby="h-g">
<div class="wrap">
<div class="sec-head"><h2 class="t-h2" id="h-g">What you get</h2></div>
<ul class="grid grid--4">
<li class="gain" data-acts><span class="gain__ic">{ic('recycled')}</span><p class="fig">90<small>%</small></p><b>Recycled</b><span>Post-industrial textile waste.</span></li>
<li class="gain" data-acts><span class="gain__ic">{ic('roll')}</span><p class="fig">6</p><b>Roll sizes</b><span>18 to 54 in wide, and 4 pads.</span></li>
<li class="gain" data-acts><span class="gain__ic">{ic('vehicle')}</span><p class="fig">277<small>mils</small></p><b>Thick under traffic</b><span>It densifies rather than tearing.</span></li>
<li class="gain" data-acts><span class="gain__ic">{ic('reply-clock')}</span><p class="fig">1<small>day</small></p><b>To a reply</b><span>Sid answers within one business day.</span></li>
</ul>
<div class="pa block">
<div class="pa__q"><img src="../../media/liquid/pexels-2570700-1000.webp" alt="" loading="lazy"><p class="t-label">{ic('walkway')}The problem</p><h3 class="t-h3">Oil on the floor travels.</h3></div>
<div class="pa__a"><img src="../img/rr-pour-600.webp" alt="" loading="lazy"><p class="t-label">{ic('check')}The answer</p><h3 class="t-h3">A mat that takes it in where it lands.</h3></div>
</div>
</div>
</section>

<!-- PRODUCT CARDS -->
<section class="field field--kraft field--sheet" aria-labelledby="h-p">
<div class="wrap">
<div class="sec-head"><p class="t-label">{ic('pallet')}SupAbsorb Tech</p><h2 class="t-h2" id="h-p">Every mat, by what it catches.</h2></div>
<div class="grid grid--3">{cards}</div>
</div>
</section>

<!-- LAYERS and the FIBRE LENS -->
<section class="field field--night field--sheet" aria-labelledby="h-l">
<div class="wrap">
<div class="split">
<div>
<div class="sec-head"><p class="t-label">{ic('pad')}Inside the mat</p><h2 class="t-h2" id="h-l">Three layers, needle-punched into one.</h2><p class="t-lede t-2">Oil goes through the top, into the core, and stops at the base.</p></div>
<ol class="legend">
<li><span><b>Spun-bond top</b><span>Lint-free polypropylene, so nothing sheds onto parts or floors.</span></span></li>
<li><span><b>High-loft core</b><span>Cellulose that takes the spill in and holds it.</span></span></li>
<li><span><b>Low-slip base</b><span>Keeps the mat where you laid it.</span></span></li>
</ol>
</div>
{layers()}
</div>
<div class="split block">
{fibre()}
<div class="sec-head" style="margin:0"><p class="t-label">{ic('test')}Closer still</p><h2 class="t-h2">Held between the fibres.</h2><p class="t-lede t-2">The core is a tangle of recycled fibre. Liquid is drawn along each strand and kept where strands cross.</p></div>
</div>
</div>
</section>

<!-- IMMERSIVE: the full-screen room. The stage takes a film or a WebGL canvas; the photograph is its poster. -->
<section class="immersive" aria-labelledby="h-im" data-film>
<div class="immersive__stage" style="--zoom:1.55;--zoom-at:22% 30%"><img src="../img/fold-1000.webp" width="1000" height="1000" alt="The Rag Rug's surface seen close: grey recycled fibre flecked with red, blue and white threads" loading="lazy"><canvas data-immersive-canvas hidden></canvas></div>
<div class="immersive__shade"></div>
<div class="wrap"><div class="glass"><h2 class="t-h3" id="h-im" style="font-size:var(--t-h2);line-height:1">This is the fibre.</h2><p>Ninety per cent of it had a first life as textile.</p><a class="btn btn--act" href="#quote">{ic('sample')}Ask for a sample</a></div></div>
</section>

<!-- FILM BAND: a muted loop, poster first, with its pause control. Under reduced motion it stays a photograph until asked. -->
<section class="hero hero--band" aria-labelledby="h-w" data-film>
<div class="hero__media"><video muted loop playsinline preload="none" poster="../../media/machine-shop/pexels-6017441-poster.webp" aria-label="A lathe chuck turning in a machine shop"><source src="../../media/machine-shop/pexels-6017441.mp4" type="video/mp4"></video></div>
<div class="hero__shade"></div>
<button class="round media-ctl needs-js" type="button" data-film-toggle aria-label="Play the film">{ic('play')}</button>
<div class="wrap"><div class="chips"><span class="chip chip--glass">{ic('shop-floor')}Shop floor</span></div>
<h2 class="t-h1 hero__name" id="h-w">Where it works</h2>
<p class="t-lede">Shop floors, aisles, service bays, operating rooms, and the ground between the rails.</p></div>
</section>
<section class="field field--sheet field--tight" aria-label="Places">
<div class="wrap"><div class="rail"><a class="pic" href="#router"><img src="../../media/machine-shop/pexels-18569750-1000.webp" width="1000" height="666" alt="A machine shop with lathes along a concrete aisle" loading="lazy"><span class="glass"><b>{ic('shop-floor')}Shop floor</b><span>Rag Rug, BSM</span></span></a><a class="pic" href="#router"><img src="../../media/warehouse/pexels-36398150-1000.webp" width="1000" height="666" alt="A warehouse aisle between tall pallet racks with a forklift" loading="lazy"><span class="glass"><b>{ic('walkway')}Warehouse aisle</b><span>Rag Rug, StickyBack</span></span></a><a class="pic" href="#router"><img src="../../media/rail-yard/pexels-2763393-1000.webp" width="1000" height="666" alt="Rails, timber ties and ballast seen close" loading="lazy"><span class="glass"><b>{ic('track')}Track</b><span>Ultra Heavy Duty</span></span></a><a class="pic" href="#router"><img src="../../media/auto-fleet/pexels-4756887-1000.webp" width="1000" height="666" alt="A car raised on a lift in a service bay" loading="lazy"><span class="glass"><b>{ic('vehicle')}Service bay</b><span>BSM, StickyBack</span></span></a><a class="pic" href="#router"><img src="../../media/clinic/pexels-37654664-1000.webp" width="1000" height="666" alt="An operating room with a table under surgical lights" loading="lazy"><span class="glass"><b>{ic('clinic')}Operating room</b><span>StickyBack Healthcare</span></span></a></div></div>
</section>

<!-- RAIN FADES, OIL STAYS -->
<section class="field field--wash" aria-labelledby="h-r">
<div class="wrap split">
<div class="sec-head" style="margin:0"><p class="t-label">{ic('track')}Ultra Heavy Duty, W-281</p><h2 class="t-h2" id="h-r">Rain fades. Oil stays.</h2><p class="t-lede t-2">Outdoors a mat gets rained on. This one has no barrier under its centre layer, so water can leave.</p><p><span class="chip chip--code">W-281</span></p></div>
{rain()}
</div>
</section>

<!-- PHOTO CARDS with glass -->
<section class="field field--sheet" aria-labelledby="h-c">
<div class="wrap">
<div class="sec-head"><h2 class="t-h2" id="h-c">See it take a pour.</h2></div>
<div class="rail">
<a class="pic l-oil" href="#router"><img src="../img/rr-pour-600.webp" alt="Black oil poured onto a charcoal mat sits in a tight pool" loading="lazy"><span class="glass"><b>{ic('oil')}Oil</b><span>Held in a tight pool, not a running sheet.</span></span></a>
<a class="pic l-water" href="#router"><img src="../img/water-pour-600.webp" alt="Water poured onto a grey dimpled pad" loading="lazy"><span class="glass"><b>{ic('water')}Water</b><span>Taken in across the dimples.</span></span></a>
<a class="pic" href="#router"><img src="../img/h-amber-600.webp" alt="Amber oil folding onto a grey universal pad" loading="lazy"><span class="glass"><b>{ic('universal')}A mix</b><span>Oil and water-based fluids together.</span></span></a>
<a class="pic" href="#router"><img src="../img/bsm-pour-600.webp" alt="Oil poured onto the BSM barrier mat" loading="lazy"><span class="glass"><b>{ic('vehicle')}Under traffic</b><span>A barrier back for forklift lanes.</span></span></a>
</div>
</div>
</section>

<!-- SPEC, DOCUMENTS -->
<section class="field field--kraft field--sheet" aria-labelledby="h-s">
<div class="wrap split" style="align-items:start">
<div><div class="sec-head"><p class="t-label">{ic('test')}Spec block</p><h2 class="t-h2" id="h-s">The numbers, with their units.</h2></div>
<dl class="spec">
<div><dt>Weight</dt><dd>14.5 oz/sq yd<small>±10%</small></dd></div>
<div><dt>Thickness</dt><dd>277 mils</dd></div>
<div><dt>Recycled content</dt><dd>90%<small>post-industrial textile</small></dd></div>
<div><dt>Roll length</dt><dd>150 ft<small>18 in rolls also in 50 ft</small></dd></div>
</dl></div>
<div><div class="sec-head"><p class="t-label">{ic('document')}Documents</p><h2 class="t-h2">No form. Just the files.</h2></div>
<div class="docs">
<a class="doc" href="#" data-acts><span class="doc__ic">{ic('document')}</span><span><b>Spec sheet</b><small>PDF</small></span>{ic('down')}</a>
<a class="doc" href="#" data-acts><span class="doc__ic">{ic('test')}</span><span><b>Safety data sheet</b><small>PDF</small></span>{ic('down')}</a>
<a class="doc" href="#" data-acts><span class="doc__ic">{ic('recycled')}</span><span><b>Recycled content statement</b><small>PDF</small></span>{ic('down')}</a>
</div></div>
</div>
</section>

<!-- QUOTE and SID -->
<section class="field field--sheet" id="quote" aria-labelledby="h-q" data-bar-hide>
<div class="wrap split" style="align-items:start">
<div>
<div class="sec-head"><p class="t-label">{ic('quote')}Pallets, cut sizes, custom widths</p><h2 class="t-h2" id="h-q">Request a quote.</h2></div>
<form class="form" data-quote onsubmit="return false">
<div class="fld"><label for="q1">What spilled, and where?</label><select class="input" id="q1" name="spill"><option>Oil on a shop floor</option><option>Water on a walkway</option><option>Oil on track or outdoor ground</option><option>Body fluids in a clinic</option><option>Something else</option></select></div>
<div class="fld"><label for="q2">Size and how many</label><input class="input" id="q2" name="size" autocomplete="off"><small>A roll width, a pad size, or a pallet. Rough is fine.</small></div>
<div class="fld"><label for="q3">Country</label><input class="input" id="q3" name="country" autocomplete="country-name"><small>We ship abroad. Freight comes with the quote.</small></div>
<div class="fld"><label for="q4">Email</label><input class="input" id="q4" name="email" type="email" autocomplete="email"><small>Only for the reply.</small></div>
<div class="fld"><label for="q5">Anything else</label><textarea class="input" id="q5" name="note"></textarea></div>
<button class="btn btn--act btn--block" type="submit">{ic('quote')}Request a quote</button>
<p class="promise">{ic('reply-clock')}Sid answers within one business day.</p>
</form>
</div>
<aside class="sid" aria-label="Who answers">
<div class="sid__who"><span class="sid__face" aria-hidden="true">S</span><div><h3 class="t-h3">Sid answers.</h3><p>A person reads every request.</p></div></div>
<p class="sid__day">{ic('reply-clock')}Within one business day</p>
<p class="t-small" style="color:#DCEBDF">Monday to Friday, 8:30 am to 5 pm.</p>
<div class="acts"><a class="btn btn--glass" href="tel:+17323905970">{ic('call')}732-390-5970</a><a class="btn btn--glass" href="mailto:info@supabsorb.com">{ic('email')}Email</a></div>
</aside>
</div>
</section>

<!-- FOUNDATIONS: the tokens -->
<section class="field field--kraft field--sheet" aria-labelledby="h-f">
<div class="wrap">
<div class="sec-head"><p class="t-label">Foundations</p><h2 class="t-h2" id="h-f">Kraft, ink, three greens and one spark.</h2><p class="t-lede t-2">Green carries the brand. Spark yellow means act here and appears nowhere else. Liquids keep their own colours, on liquids only.</p></div>
<ul class="sw-grid">{sw}</ul>
<div class="block"><h3 class="t-h3">Liquids</h3><ul class="chips">{lsw}</ul></div>
<div class="block"><h3 class="t-h3">Colour fields</h3><div class="fields"><div class="field">Paper</div><div class="field field--kraft">Kraft</div><div class="field field--wash">Wash</div><div class="field field--deep">Deep</div><div class="field field--night">Night</div><div class="field field--dark">Graphite</div></div></div>
<div class="block"><h3 class="t-h3">Type</h3>
<div class="type-row"><p class="t-mega">Rag Rug</p><small>Mega. Barlow Semi Condensed 600, 68 to 160 px</small></div>
<div class="type-row"><p class="t-h1">What spilled?</p><small>H1. 52 to 104 px</small></div>
<div class="type-row"><p class="t-h2">Three layers, needle-punched into one.</p><small>H2. 38 to 64 px</small></div>
<div class="type-row"><p class="t-h3">Spun-bond top</p><small>H3. 24 to 30 px</small></div>
<div class="type-row"><p class="t-lede">Takes oil and water off shop floors and walkways, and holds them.</p><small>Lede. Atkinson Hyperlegible Next, 21 to 24 px</small></div>
<div class="type-row"><p>Every roll is 150 ft long, with an 18 in × 50 ft roll for tight spots. Digits 0123456789 come from Barlow, so a zero is a plain zero.</p><small>Body. 19 px on phones, 20 px from 768 px. Small text never under 16 px</small></div>
</div>
<div class="block"><h3 class="t-h3">Buttons and chips</h3>
<div class="stack"><div class="acts"><a class="btn btn--act" href="#quote">{ic('buy')}Buy on Wazoodle</a><a class="btn btn--solid" href="#quote">{ic('quote')}Request a quote</a><a class="btn btn--line" href="#quote">{ic('sample')}Ask for a sample</a><a class="btn btn--quiet" href="#quote">Spec sheet</a></div>
<div class="chips"><span class="chip chip--code">W-278</span><span class="chip chip--brand">SupAbsorb Tech</span><span class="chip">{ic('made')}Made in Canada</span><span class="chip">{ic('recycled')}90% recycled</span></div>
<div><div class="seg" role="radiogroup" aria-label="Format"><label><input type="radio" name="fmt" checked>{ic('roll')}Rolls</label><label><input type="radio" name="fmt">{ic('pad')}Pads</label><label><input type="radio" name="fmt">{ic('pallet')}Pallets</label></div></div></div>
</div>
<div class="block"><h3 class="t-h3">Two tempos</h3>
<ul class="tempo" id="tempo">
<li><span><b>Press</b><small>90 ms</small></span><span class="track"><i class="dot" data-ms="90" data-e="cubic-bezier(.4,0,.2,1)"></i></span></li>
<li><span><b>Hand</b><small>240 ms</small></span><span class="track"><i class="dot" data-ms="240" data-e="cubic-bezier(.16,1,.3,1)"></i></span></li>
<li><span><b>Arrive</b><small>420 ms</small></span><span class="track"><i class="dot" data-ms="420" data-e="cubic-bezier(.16,1,.3,1)"></i></span></li>
<li><span><b>Fall</b><small>520 ms, gravity</small></span><span class="track"><i class="dot" data-ms="520" data-e="cubic-bezier(.55,0,1,.45)"></i></span></li>
<li><span><b>Spread</b><small>1,500 ms, slowing</small></span><span class="track"><i class="dot" data-ms="1500" data-e="cubic-bezier(.05,.7,.1,1)"></i></span></li>
</ul>
<p class="acts needs-js motion-only" style="margin-top:1rem"><button class="btn btn--line btn--sm" type="button" id="tempo-go">{ic('play')}Play the tempos</button></p></div>
</div>
</section>

<!-- ICONS -->
<section class="field field--sheet" aria-labelledby="h-i">
<div class="wrap">
<div class="sec-head"><p class="t-label">Icons</p><h2 class="t-h2" id="h-i">One hand drew all of them.</h2><p class="t-lede t-2">A 24 px grid, a 2 px round stroke, always with a label. Tap one: it acts its gesture once.</p></div>
{icons}
</div>
</section>
</main>

<footer class="foot">
<div class="wrap">
<div class="foot__cols">
<div><p class="rolllabel"><span>House</span>Sorbents<span>Brand</span>SupAbsorb Tech<span>Mat</span>W-278 Rag Rug<span>Origin</span>Made in Canada</p></div>
<nav aria-label="Mats"><h3>Mats</h3><ul><li><a href="#router">Find the right mat</a></li><li><a href="#router">All mats</a></li><li><a href="#quote">Buy to resell</a></li></ul></nav>
<nav aria-label="Help"><h3>Help</h3><ul><li><a href="#quote">Request a quote</a></li><li><a href="tel:+17323905970">732-390-5970</a></li><li><a href="mailto:info@supabsorb.com">info@supabsorb.com</a></li><li><a href="../CREDITS.md">Credits and licences</a></li></ul></nav>
</div>
<p class="foot__word" aria-hidden="true">Sorbents</p>
</div>
</footer>

<aside class="bar" aria-label="Rag Rug: next step">
<div class="bar__t"><b>Rag Rug</b><small>36 in × 150 ft</small></div>
<a class="btn btn--glass" href="#quote" aria-label="Pallet quote">{ic('quote')}<span>Quote</span></a>
<a class="btn btn--act" href="https://wazoodle.com" rel="noopener">Buy on Wazoodle</a>
</aside>

<script src="../motion.js"></script>
<script>
/* specimen wiring: the router's answer (a sample mapping; the site reads the Products table) and the tempo demo */
(function(){{
var CARDS={pj};
var L={{oil:['W-278','W-282'],water:['W-278','W-401'],chem:['W-446','W-281'],fluid:['W-401','W-649'],any:['W-393','W-280']}};
var LN={{oil:'oil',water:'water',chem:'a chemical',fluid:'body fluids',any:'a mix'}};
var PN={{shop:'on a shop floor',walk:'on a walkway',track:'on track',out:'on outdoor ground',clinic:'in a clinic',veh:'under vehicle traffic'}};
var f=document.getElementById('rt'),box=document.getElementById('rt-cards'),line=document.querySelector('#rt-line span');
function pick(){{
  var l=f.elements.liq.value,p=f.elements.place.value,list=L[l].slice();
  if((p==='track'||p==='out')&&(l==='oil'||l==='chem'))list=['W-281',list[0]==='W-281'?list[1]:list[0]];
  if(p==='veh'&&(l==='oil'||l==='any'))list=l==='oil'?['W-282','W-280']:['W-280','W-393'];
  if(p==='clinic'&&l!=='fluid')list=['W-401',list[0]];
  box.innerHTML=list.map(function(w){{return CARDS[w]}}).join('');
  line.textContent='For '+LN[l]+' '+PN[p];
  if(window.DS)DS.flyIn(box);
}}
f.addEventListener('change',pick);
var go=document.getElementById('tempo-go');
function tempo(){{[].forEach.call(document.querySelectorAll('#tempo .dot'),function(dot){{var w=dot.parentNode.getBoundingClientRect().width-24;dot.animate([{{transform:'translateX(-'+w+'px)'}},{{transform:'none'}}],{{duration:+dot.dataset.ms,easing:dot.dataset.e,delay:200,fill:'backwards'}});}});}}
if(go)go.addEventListener('click',tempo);
if(window.DS&&DS.motionOK())DS.onView(document.getElementById('tempo'),tempo);
}})();
</script>
</body>
</html>
'''

if __name__ == '__main__':
    OUT.write_text(page(), encoding='utf-8')
    print('wrote', OUT, OUT.stat().st_size, 'bytes')
