# sorbents-com: the B2B sorbents site (superabsorbentmats.com)

The repo and Worker keep the name sorbents-com. The site lives on **superabsorbentmats.com** at launch, with supabsorb.com pointing to it (AS Decision `recCRoHAOKymtlXPQ`: sorbents.com was not available). Sorbents stays the house name.

The business-to-business site for Sorbents (the house) and its SupAbsorb Tech mats. It sells nothing: single rolls and samples are bought on wazoodle.com; bulk, distributor and private-label prices are quoted in conversation. It replaces superabsorbentmats.com (Shopify), which is retired last, after the buyers have moved.

Built on the emergence walk (app-emergence). **WALK.md is the live record: read it first, every session.** It holds the rulings, the stage table, what is decided but not built, and the harvest log.

## Where the truth lives (never copy it here)

- **Claims:** Sorbents base `appaBpalKILJViAqr`, table Facts. Every sentence a page states must have a Holds row there. Products table: the 15 products and their numbers.
- **Pages:** Owl Sitemap (`app0wlaaxqXGBjWsw` / `tblMZFrQ4wOqrgsCZ`), SOR-001 to SOR-014, each with its profile.
- **Rulings:** Action Center Decisions linked to project `rec51NpjzvtgJ5n0u`.
- **Forms:** ARC Robin `appchOXfsg3TnlOwc`. Site row `superabsorbentmats.com`, form `superabsorbentmats.com · quote`. A new form is a Robin row, not code.
- **Notes:** ARC Action Center, AS Page Notes, project `rec51NpjzvtgJ5n0u`.

## Files

- `src/worker.js`: the code gate and noindex on every host but the real domains, routes `/api/form` and `/api/notes`.
- `src/codes.json`: SHA-256 hashes of the staging codes, one per person. The codes themselves are never in the repo.
- `src/form.js`: ARC Robin's shared handler, copied from prosoftpulfabrics.com. Only change: `SIGNALS.project` points to the B2B site project.
- `src/notes.js`: the page-notes handler (AS Page Notes), pointed at superabsorbentmats.com and its project.
- `public/`: what the Worker serves. `public/index.html` is the day-0 proof page until the design system passes its gate.
- `public/assets/js/notes.js` + `css/notes.css`: the notes button; it shows on staging hosts only and fills the name from the gate.
- `tools/checks.py`: the day-0 checks over `public/index.html` and every `public/proofs/**/index.html`, in Chromium and WebKit, light and dark: status 200, no sideways scroll at 320 and 195 px, text size, tap targets (44 px, 24 px WCAG minimum), contrast, axe (zero findings), form fields labelled. No scripts-off or 390/768/1440 overflow check. Run and results: `checks/README.md`, `checks/checks.json`.
- `public/proofs/`: the five open-walk proofs (inked plans, take-in, floor vs mat, draw-on, type and router), behind the gate. Techniques only, not chosen design.
- `docs/`: the Recognition Document, the 14-page map and the proofs notes (copies of the walk's working files; WALK.md is the live record).
- `public/_headers`: noindex on every path while staging. LAUNCH ITEM: at stage 10 noindex must come only from the Worker's staging branch, or the live site stays out of search.

## Branches and hosts

- `main` is the only branch. Its own address, `sorbents-com.ashreys.workers.dev`, is the working site, behind personal codes and noindex; the real domain is not attached, so nothing is public.
- At launch (stage 10, asks first) superabsorbentmats.com moves here from Shopify and old store URLs redirect; the gate turns off only on the real domains.
- No branch previews: they need their own copy of the secrets (Ashrey, 15 Dec 2026).
- Two sessions on one branch split by file; `git pull --rebase` and rebuild before every push.

## Laws (each from a ruling or a past build)

- Made in USA on every page; the Rag Rug alone says Made in Canada, on its own card. No Pennsylvania, Bensalem or ship-from line in any claim.
- No prices. No competitor named. No customer named without their yes (STD-27).
- Every number names its unit and the size it applies to. NFSI is "tested to (2022)", never "certified".
- Never "bio-based" or "biodegradable". Products with copied spec sheets (W-428, W-490, W-713) show only their own facts.
- Words are content-emergence's; form is design-emergence's; a page goes live only after its checks (arc-sites).
- Owners never see test rows: every test send is marked OLD in Robin right after it is proven.
- Never put a served file in a folder named `data` (the `.assetsignore` lesson from zorbfabrics.com).
