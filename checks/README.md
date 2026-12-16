# Checks

Run from the repo root (needs `pip install playwright`, browsers installed, and axe-core's `axe.min.js`):

    python3 tools/checks.py --axe /path/to/node_modules/axe-core/axe.min.js

With no `--base` it serves `public/` itself on a local port (no gate, no codes, nothing secret). Use `--base URL` for a running site, `--browsers chromium` to skip WebKit, `--only /proofs/field/` for one page. Writes `checks/checks.json`; exit code 1 if anything fails. See the docstring in `tools/checks.py` for the full list of checks.

## Last run (15 Dec 2026, Chromium + WebKit, light + dark)

7 pages: `/` and 6 under `/proofs/`. All answer 200, no sideways scroll at 320 or 195 px, zero axe findings (wcag2a/2aa/21a/21aa/22aa + best-practice), contrast and text size pass, the quote form on `/` renders with every field labelled.

No findings: 228 checks pass across 7 pages x 2 browsers x 2 schemes. (An earlier run flagged the honeypot input `#web` on `/` at 30x50 px; it is aria-hidden, tabindex -1 and not a real target, so the script now skips aria-hidden elements.)
