# Checks

Run from the repo root (needs `pip install playwright`, browsers installed, and axe-core's `axe.min.js`):

    python3 tools/checks.py --axe /path/to/node_modules/axe-core/axe.min.js

With no `--base` it serves `public/` itself on a local port (no gate, no codes, nothing secret). Use `--base URL` for a running site, `--browsers chromium` to skip WebKit, `--only /proofs/field/` for one page. Writes `checks/checks.json`; exit code 1 if anything fails. See the docstring in `tools/checks.py` for the full list of checks.

## Last run (15 Dec 2026, Chromium + WebKit, light + dark)

7 pages: `/` and 6 under `/proofs/`. Every check passes on every page (`/` 36 of 36, each proof 32 of 32): 200, no sideways scroll at 320 or 195 px, zero axe findings, contrast and text size, tap targets, form fields labelled.

The first run found one failure: the hidden spam-trap field on the quote form measured 30x50 px. It is out of keyboard focus already; per design-emergence's observed limit it was given a 44 px minimum rather than exempted from the check. An unreviewed edit that would have skipped every aria-hidden element in the tap check was reverted.
