# Skill updates to apply (16 Dec 2026)

Positive rules and facts only. Paste each into its skill. These replace or add lines; they remove nothing else.

## supabsorb-tech

**In "Where the live facts are", replace the "Live prices" line with these four lines:**
- **Live prices:** the Wazoodle listings, and the old store superabsorbentmats.com while it still runs. Six SupAbsorb products are listed on Wazoodle: W-278, W-280, W-281, W-282, W-393 and W-401. Their handles and variant links are in the Sorbents repo's `docs/data/wazoodle.json`, read through arc-shopify. The truth table's prices are a dated snapshot; re-read before quoting one.
- **Sorbents base** `appaBpalKILJViAqr`: Products, Facts, Industries, Data Room and Readers for the Sorbents site. Facts rows with Verdict "Holds" are what public pages may state. Added 16 Dec 2026:
  - rec08yCPzZSpyx8Yd: the Rag Rug holds up to 55 gal per 36 in × 150 ft roll.
  - rec7A4IpO1brzpDzi: W-445 oil-only pads, 15 × 19 in, hold 33.40 gal (heavyweight) or 26.7 gal (midweight) per box of 100.
  - recQMDLukweMrzeRb: W-401 holds 95 L per 31 in × 100 ft roll.
  - W-280 holds 12 gal per 36 in × 100 ft.
- **Product photos:** the V2 Goose Images Manager base `appwS1QBk6UezGvP4`, table "SupAbsorb Tech" in the Images Planner, grouped by Website Name (W-number). Its "Original Images" are logo-free and are the ones to use on pages. The "Final 1000 px" files carry the SupAbsorb Tech logo bottom right.

**Replace the "The site" line with:**
- **The site:**
  - **What it is:** a business-to-business site for Sorbents (the house) and SupAbsorb Tech (the brand). It will live on superabsorbentmats.com and replace the Shopify store there; supabsorb.com points to it.
  - **What it's for:** conversations: request a quote, distributors, private label, Ask Sid. Single rolls are bought on Wazoodle through a quiet link to the exact listing. There are no prices and no product pages on the site.
  - **Where to start:** the repo `aistrangegame/sorbents-com` (staging sorbents-com.ashreys.workers.dev) and its `docs/START-HERE.md`.
  - **Who owns what:** its register row and publish checks are arc-sites'. akastex.com's mat pages are akas-website's.

**In "Brand facts this skill is the home of", add:**
- **Contact on public pages:** 732-390-5970; info@supabsorb.com; Monday to Friday, 8:30 a.m. to 5 p.m. Eastern. Sid or the team replies within one business day, and for rolls and pallets the reply carries the price.
- **Look (colour B, ruled 16 Dec 2026):**
  - **Colour:**
    - kraft paper #F3EEE4 and ink #1F1C18;
    - the house SupAbsorb tier: Sig #1A7A3A, Deep #0D672E, Sig-dk #125A2A and Wash #DDEEE4;
    - Spark #FFD200 only for the one act-here action, with ink text, never as text on paper;
    - dark mode in graphite #17191B and bone #ECE6DA;
    - liquid colours only on liquids.
  - **Feel:** serious, cinematic and material. Photography and real renders lead, and corners are 8 px or less.
  - **Type:** Atkinson Hyperlegible Next for reading, Barlow Semi Condensed for headings, codes and digits.
  - **Recorded:** as the Design System artifact "Sorbents · SupAbsorb Tech".
- **House line:** "We take care of the spill, so you can take care of the work."

## arc-sites

**Replace the "sorbents.com" line in "Where things live" with:**
- **The Sorbents site** (called sorbents.com in older notes): the business-to-business sorbent mat site (Site = Sorbents).
  - **Address:** it lives on superabsorbentmats.com, replacing the Shopify store there; the store is cancelled last, once buyers have moved to wazoodle.com. supabsorb.com points to it.
  - **Build:** repo `aistrangegame/sorbents-com`, deployed as the Cloudflare Worker `sorbents-com`. Staging is sorbents-com.ashreys.workers.dev, behind personal codes, and pushing to `main` deploys it.
  - **Pages:**
    - the 14 pages in Owl: Home, the Products hub, Request a quote, Distributors, Private label, eight industry pages and Our story;
    - added on top: the Industries and Tools hubs, Spill finder, Compare, Inside the mat, Data room, Ordering and Learn.
  - **No product pages:** products are cards on the Products hub.
  - **Quote form:** posts to the Worker and lands in ARC Robin (Forms row `recTjVSXQrTtqhW3n`).
  - **Where to start:** the repo's `docs/START-HERE.md`.
  - **Product truth and claim rules** are in supabsorb-tech.
