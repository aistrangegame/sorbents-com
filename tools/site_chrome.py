"""Sorbents site chrome: ONE header, full menu, thumb bar and footer for every page.

Picked from B1 (Home/Products): a <details> menu sheet that opens with scripts off,
grouped with icons, ending on the quote, call and email. Classes carry the `sc-`
prefix so no builder's page CSS can restyle them; the base pieces (.top, .brand,
.round, .bar, .foot, .btn) stay the design system's own.

unify(html, url) swaps whatever chrome a page was generated with for this one,
between <!--sc:top--> / <!--sc:end--> markers, so it can run again and again.
Every generator calls it on write; site/build.sh runs it over the whole site.
"""
import html as _h, re, os, sys

ROOT = '/home/claude/sorbents-com/public'
TEL = 'tel:+17323905970'
MAIL = 'mailto:info@supabsorb.com'
HOURS = 'Monday to Friday, 8:30 a.m. to 5 p.m. Eastern'
HOUSE = 'We take care of the spill, so you can take care of the work.'

INDUSTRIES = [
    ('oil-and-gas', 'Oil and gas', 'outdoor'),
    ('mining', 'Mining', 'vehicle'),
    ('railroad', 'Railroad', 'track'),
    ('plants', 'Plants', 'shop-floor'),
    ('automotive', 'Automotive', 'vehicle'),
    ('environmental', 'Environmental', 'on-water'),
    ('construction', 'Construction', 'outdoor'),
    ('healthcare', 'Healthcare', 'clinic'),
]


def icon(name):
    return f'<svg class="icon" aria-hidden="true" focusable="false"><use href="/v/ds/icons.svg#i-{name}"/></svg>'


def _norm(url):
    url = url.split('#')[0].split('?')[0]
    if url.endswith('index.html'):
        url = url[:-10]
    if not url.startswith('/'):
        url = '/' + url
    return url


def _cur(href, cur):
    return ' aria-current="page"' if _norm(href) == cur else ''


def _section(cur):
    if cur.startswith('/industries/'):
        return '/industries/'
    if cur in ('/distributors/', '/private-label/'):
        return '/distributors/'
    if cur in ('/products/', '/compare/', '/spill-finder/'):
        return '/products/'
    if cur.startswith('/tools/') or cur.startswith('/v/tools/'):
        return '/tools/'
    return None


def menu(cur):
    def a(href, label, ic, cls=''):
        c = _cur(href, cur)
        if not c and href == '/tools/' and _section(cur) == '/tools/':
            c = ' aria-current="true"'
        k = f' class="{cls}"' if cls else ''
        return f'<a href="{href}"{k}{c}>{icon(ic)}<span>{label}</span></a>'
    inds = ''.join(f'<li>{a(f"/industries/{s}/", n, ic)}</li>' for s, n, ic in INDUSTRIES)
    hub = ' aria-current="page"' if cur == '/industries/' else ''
    return f'''<nav class="sc-sheet" aria-label="All pages">
<div class="sc-sheet__in">
<ul class="sc-lead">
<li>{a('/spill-finder/', 'Spill finder', 'oil', 'sc-big')}</li>
<li>{a('/products/', 'All mats', 'roll', 'sc-big')}</li>
</ul>
<div class="sc-group"><h2><a class="sc-group__hub" href="/industries/"{hub}>Industries<span>See all eight</span></a></h2><ul class="sc-grid">{inds}</ul></div>
<div class="sc-group"><h2>Resell or put your name on it</h2><ul class="sc-grid">
<li>{a('/distributors/', 'Distributors', 'pallet')}</li><li>{a('/private-label/', 'Private label', 'cut')}</li></ul></div>
<div class="sc-group"><h2 class="vh">More</h2><ul class="sc-grid">
<li>{a('/inside-the-mat/', 'Inside the mat', 'expand')}</li>
<li>{a('/tools/', 'Tools', 'test')}</li>
<li>{a('/data-room/', 'Data room', 'document')}</li>
<li>{a('/ordering/', 'Ordering and shipping', 'trailer')}</li>
<li>{a('/learn/', 'Learn', 'check')}</li>
<li>{a('/our-story/', 'Our story', 'person')}</li>
</ul></div>
<div class="sc-end">
<a class="btn btn--act btn--block" href="/quote/"{_cur('/quote/', cur)}>{icon('quote')}Request a quote</a>
<div class="acts"><a class="btn btn--glass" href="{TEL}">{icon('call')}732-390-5970</a><a class="btn btn--glass" href="{MAIL}">{icon('email')}Email</a></div>
<p class="t-small">{icon('reply-clock')} Sid and the team reply within one business day. {HOURS}.</p>
</div>
</div>
</nav>'''


def top(cur, skip='Skip to the page'):
    sec = _section(cur)
    def n(href, label, cls=''):
        c = _cur(href, cur) or (' aria-current="true"' if sec == href else '')
        k = f' class="{cls}"' if cls else ''
        return f'<li><a href="{href}"{k}{c}>{label}</a></li>'
    return f'''<!--sc:top--><a class="skip" href="#main">{skip}</a>
<header class="top sc-top">
<a class="brand" href="/"{' aria-current="page"' if cur == '/' else ''}><span class="brand__mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 7.2 6 10.5a6 6 0 0 1-12 0C6 10.2 9 7 12 3z" fill="#FFD200"/></svg></span><span><b>Sorbents</b><small>SupAbsorb Tech mats</small></span></a>
<nav class="sc-nav" aria-label="Main"><ul>{n('/products/', 'Products')}{n('/industries/', 'Industries')}{n('/distributors/', 'Distributors')}</ul></nav>
<div class="sc-reach" aria-label="Call, email or ask for a quote" role="group"><a class="sc-reach__call" href="{TEL}">{icon('call')}<span>732-390-5970</span></a><a class="sc-reach__mail" href="{MAIL}" aria-label="Email info@supabsorb.com">{icon('email')}<span>Email</span></a><a class="sc-reach__q" href="/quote/"{_cur('/quote/', cur)}>{icon('quote')}<span>Request a quote</span></a></div>
<div class="top__acts"><button class="round needs-js" type="button" data-theme-toggle aria-label="Switch between light and dark">{icon('sun')}</button>
<details class="sc-menu"><summary class="sc-menu__btn"><span class="sc-menu__open">{icon('menu')}Menu</span><span class="sc-menu__close">Close<span class="vh"> the menu</span></span></summary>
{menu(cur)}
</details></div>
</header><!--/sc:top-->
'''


def bar(quote_href='/quote/'):
    return f'''<aside class="bar sc-bar" aria-label="Call, email or ask Sid for a quote. Reply within one business day.">
<a class="btn btn--glass" href="{TEL}">{icon('call')}Call</a>
<a class="btn btn--glass" href="{MAIL}">{icon('email')}Email</a>
<a class="btn btn--act" href="{_h.escape(quote_href, quote=True)}">{icon('quote')}Quote</a>
</aside>
'''


def foot(cur):
    """Compact on a phone (under one screen): the three ways to reach Sid first, then the link groups
    folded into <details>; on a wide screen chrome.js opens the folds into columns."""
    def a(href, label):
        return f'<li><a href="{href}"{_cur(href, cur)}>{label}</a></li>'
    inds = a('/industries/', 'All industries') + ''.join(a(f'/industries/{s}/', n) for s, n, _ in INDUSTRIES)
    def fold(title, links):
        return (f'<details class="sc-fold" data-fold><summary><h2>{title}</h2><span class="sc-fold__chev" aria-hidden="true"></span></summary>'
                f'<nav aria-label="{title}"><ul>{links}</ul></nav></details>')
    return f'''<footer class="foot sc-foot">
<div class="wrap">
<div class="sc-foot__top">
<p class="sc-foot__house">{HOUSE}</p>
<div class="sc-foot__reach">
<a class="btn btn--glass" href="/quote/"{_cur('/quote/', cur)}>{icon('quote')}Request a quote</a>
<ul class="sc-foot__contact"><li><a href="{TEL}">{icon('call')}732-390-5970</a></li><li><a href="{MAIL}">{icon('email')}info@supabsorb.com</a></li><li class="sc-foot__hours">{icon('reply-clock')}<span>{HOURS}</span></li></ul>
</div>
</div>
<div class="sc-foot__cols">
{fold('Mats', a('/spill-finder/', 'Spill finder') + a('/products/', 'All mats') + a('/compare/', 'Compare mats') + a('/inside-the-mat/', 'Inside the mat') + a('/tools/', 'Tools'))}
{fold('Industries', inds)}
{fold('Working with us', a('/distributors/', 'Distributors') + a('/private-label/', 'Private label') + a('/data-room/', 'Data room') + a('/ordering/', 'Ordering and shipping') + a('/learn/', 'Learn') + a('/our-story/', 'Our story') + a('/quote/', 'Request a quote'))}
</div>
<div class="sc-foot__base"><p class="rolllabel"><span>House</span>Sorbents<span>Brand</span>SupAbsorb Tech<span>Origin</span>Made in USA<span>Reply</span>One business day</p></div>
<p class="foot__word" aria-hidden="true">Sorbents</p>
</div>
</footer>
'''


HEAD_LINKS = ('<link rel="stylesheet" href="/assets/site/chrome.css" data-sc>',
              '<script src="/assets/site/chrome.js" defer data-sc></script>')

# ---------------------------------------------------------------- unify

def _span(s, start):
    """End index of the element whose start tag begins at `start` (same-name nesting aware)."""
    m = re.match(r'<([a-zA-Z0-9]+)', s[start:])
    tag = m.group(1)
    pat = re.compile(r'<(/?)%s\b[^>]*>' % tag)
    depth = 0
    for t in pat.finditer(s, start):
        if t.group(1):
            depth -= 1
            if depth == 0:
                return t.end()
        elif not t.group(0).endswith('/>'):
            depth += 1
    raise ValueError('unclosed ' + tag)


def _cut(s, rx):
    """Remove every element whose opening tag matches rx; return (s, list of removed)."""
    out = []
    while True:
        m = re.search(rx, s)
        if not m:
            return s, out
        e = _span(s, m.start())
        out.append(s[m.start():e])
        s = s[:m.start()] + s[e:]


def unify(s, url):
    cur = _norm(url)
    prev = re.search(r'<!--sc:end-->.*?<aside class="bar sc-bar".*?href="(/quote/[^"]*)"', s, re.S)
    # strip a previous pass
    s = re.sub(r'<!--sc:top-->.*?<!--/sc:top-->\n?', '', s, flags=re.S)
    s = re.sub(r'<!--sc:end-->.*?<!--/sc:end-->\n?', '', s, flags=re.S)
    for l in HEAD_LINKS:
        s = s.replace(l + '\n', '').replace(l, '')
    # remove the builder's own chrome
    s = re.sub(r'<a class="skip"[^>]*>.*?</a>\s*', '', s, count=1, flags=re.S)
    s, _ = _cut(s, r'<header class="top[" ]')
    s, _ = _cut(s, r'<(?:nav|div|dialog|aside)\b[^>]*\bid="menu"')
    s, bars = _cut(s, r'<aside class="bar[" ]')
    s, _ = _cut(s, r'<footer class="foot[" ]')
    qh = _h.unescape(prev.group(1)) if prev else '/quote/'
    for b in bars:
        m = re.search(r'href="(/quote/[^"]*)"', b)
        if m:
            qh = _h.unescape(m.group(1))
    # head links
    s = s.replace('</head>', HEAD_LINKS[0] + '\n' + HEAD_LINKS[1] + '\n</head>', 1)
    # top right after <body>
    s = re.sub(r'(<body[^>]*>\n?)', lambda m: m.group(1) + top(cur), s, count=1)
    # bar + footer: after </main> if there is one, else before the first closing script block at the end
    end = '<!--sc:end-->' + bar(qh) + foot(cur) + '<!--/sc:end-->\n'
    i = s.rfind('</main>')
    if i >= 0:
        j = i + len('</main>')
        s = s[:j] + '\n' + end + s[j:].lstrip('\n')
    else:
        k = s.rfind('</body>')
        # keep scripts last: put chrome before the trailing run of <script> tags
        tail = s[:k]
        m = re.search(r'((?:\s*<script\b[^>]*>.*?</script>)+)\s*$', tail, re.S)
        p = m.start() if m else k
        s = s[:p] + '\n' + end + s[p:]
    return s


def unify_file(path):
    rel = os.path.relpath(path, ROOT)
    url = '/' + rel.replace(os.sep, '/')
    if url == '/404.html':
        url = '/404/'
    s = open(path).read()
    t = unify(s, url)
    if t != s:
        open(path, 'w').write(t)
    return path


SITE_PAGES = None  # filled by pages()


def pages():
    out = [os.path.join(ROOT, '404.html')]
    for d, dirs, files in os.walk(ROOT):
        rel = os.path.relpath(d, ROOT)
        if rel.startswith('v') and (rel == 'v' or rel.startswith('v/')):
            continue
        if rel.startswith('proofs') or rel.startswith('assets') or rel.startswith('img'):
            continue
        if 'index.html' in files:
            out.append(os.path.join(d, 'index.html'))
    return sorted(out)


if __name__ == '__main__':
    targets = sys.argv[1:] or pages()
    for p in targets:
        unify_file(p)
        print('chrome', p)
