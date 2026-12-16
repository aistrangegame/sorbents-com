# Checks

Run from the repo root (needs `pip install playwright`, browsers installed, and axe-core's `axe.min.js`):

    python3 tools/checks.py --axe /path/to/node_modules/axe-core/axe.min.js

With no `--base` it serves `public/` itself on a local port (no gate, no codes, nothing secret). Use `--base URL` for a running site, `--browsers chromium` to skip WebKit, `--only /proofs/field/` for one page. Writes `checks/checks.json`; exit code 1 if anything fails. See the docstring in `tools/checks.py` for the full list of checks.

## Last run (15 Dec 2026, Chromium + WebKit, light + dark)

7 pages: `/` and 6 under `/proofs/`. All answer 200, no sideways scroll at 320 or 195 px, zero axe findings (wcag2a/2aa/21a/21aa/22aa + best-practice), contrast and text size pass, the quote form on `/` renders with every field labelled.

One finding, same in both browsers and both schemes: on `/`, the notes button ("web", the staging notes button) is 30x50 px, under the 44 px tap floor (above the 24 px WCAG minimum). Not fixed here.
