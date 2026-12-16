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

- `src/worker.js`: staging code gate, noindex on staging, routes `/api/form` and `/api/notes`.
- `src/codes.json`: SHA-256 hashes of the staging codes, one per person. The codes themselves are never in the repo.
- `src/form.js`: ARC Robin's shared handler, copied from prosoftpulfabrics.com. Only change: `SIGNALS.project` points to the B2B site project.
- `src/notes.js`: the page-notes handler (AS Page Notes), pointed at superabsorbentmats.com and its project.
- `public/`: what the Worker serves. `public/index.html` is the day-0 proof page until the design system passes its gate.
- `public/assets/js/notes.js` + `css/notes.css`: the notes button; it shows on staging hosts only and fills the name from the gate.
- `tools/checks.py`: the checks (overflow at 320/390/768/1440, axe WCAG 2.1 AA, tap targets, scripts off).

## Branches and hosts

- `main`: production. superabsorbentmats.com stays on Shopify until launch (stage 10, asks first); then the domain moves here and old store URLs redirect.
- `staging`: the working site at `staging-sorbents-com.ashreys.workers.dev`, behind personal codes.
- Two sessions on one branch split by file; `git pull --rebase` and rebuild before every push.

## Laws (each from a ruling or a past build)

- Made in USA on every page; the Rag Rug alone says Made in Canada, on its own card. No Pennsylvania, Bensalem or ship-from line in any claim.
- No prices. No competitor named. No customer named without their yes (STD-27).
- Every number names its unit and the size it applies to. NFSI is "tested to (2022)", never "certified".
- Never "bio-based" or "biodegradable". Products with copied spec sheets (W-428, W-490, W-713) show only their own facts.
- Words are content-emergence's; form is design-emergence's; a page goes live only after its checks (arc-sites).
- Owners never see test rows: every test send is marked OLD in Robin right after it is proven.
- Never put a served file in a folder named `data` (the `.assetsignore` lesson from zorbfabrics.com).
