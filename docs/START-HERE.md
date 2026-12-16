# Start here: the Sorbents site (SupAbsorb Tech)

A business-to-business site for Sorbents, the house, and SupAbsorb Tech, its mat brand. It will live on **superabsorbentmats.com** (supabsorb.com points to it) and replace the Shopify store there. The site is built for conversations with the buyer: request a quote, become a distributor, private label, and Ask Sid. Single rolls are bought on wazoodle.com, the sister store, through a quiet link to the exact listing. There are no prices and no product pages on this site.

## What exists now
- **Staging:** sorbents-com.ashreys.workers.dev, behind personal codes, noindex. Pushing to `main` deploys it.
- **29 pages** in `public/`:
  - Home, Products, Spill finder and Compare
  - Request a quote, Distributors, Private label and Data room
  - an Industries hub and eight industry pages: Oil and gas, Mining, Railroad, Plants, Automotive, Environmental, Construction and Healthcare
  - Our story, Inside the mat, Ordering, Learn and 404
  - a Tools hub and its six tools
- **Design system** at `public/v/ds/`: `tokens.css` (colour B, light and dark), `components.css`, `icons.svg` (40 icons), `motion.js`, `specimen/`. It's also recorded as the Design System artifact "Sorbents · SupAbsorb Tech" (https://claude.ai/artifact/L3MuyGf4Mg9Svf8hJRg1xH).
- **Shared chrome** (header, full menu, Call · Email · Quote bar, footer) in `public/assets/site/`, applied to every page by `site_chrome.py` (copy kept in `tools/`; the working build scripts live in the session's open-walk folder).
- **Inside the mat**, a real-time WebGL fibre-level piece: `public/v/immersive/` (embed.html, itm.*).
- **Buyer tools** in `public/v/tools/` and `public/tools/`:
  - mat calculator
  - floor planner
  - real-size 3D roll with AR
  - match what you use now
  - sample box
  - guess, then pour
- **Live-pour hero:** a touch-driven liquid-on-mat WebGL module at `public/assets/hero/` (demo.html). It isn't on Home; it's a starting point for the first screen.
- **Quote form** posts to `/api/form` (kind "quote") and lands in ARC Robin (Forms row recTjVSXQrTtqhW3n). It accepts PDF, Word, Excel, CSV and photos up to 5 MB.
- **Media:**
  - logo-free product photos from the V2 Goose image base (`public/img/`, `public/v/r1/img/`);
  - place photos and video loops from Pexels in `public/v/media/<place>/`, with the ledger in `docs/media-licences.md`.

## The starting kit in `docs/`
- `recognition-document.md` holds what the site is, the belief turn and the Sakshi seed: "We take care of the spill, so you can take care of the work."
- `map.md` is the sitemap (Owl Site = Sorbents).
- `SCORE.md` is the design score: type (Atkinson Hyperlegible Next with Barlow Semi Condensed), photography, film, motion and the three signature moments (the router answers, the take-in, the layers part). Colour B is at its end.
- `copy/` holds the words for every page, each checked by a second reader against the records, with the lead's rulings at the end of each file.
- `data/` is a snapshot of the Sorbents Airtable base (products, facts, industries, data room), plus `wazoodle.json` (the six products listed on Wazoodle, with handles and variant links) and `photos.json`.
- `DESIGN-BRIEF.md`, `INHABIT.md`, `OPEN-WIDE.md`, `PROOFS.md` and `DESIGN-PLAN.md` are background from the design walk.

## Settled
- **Colour B:**
  - kraft paper #F3EEE4 and ink #1F1C18;
  - the SupAbsorb tier: Sig #1A7A3A, Deep #0D672E, Sig-dk #125A2A and Wash #DDEEE4;
  - Spark #FFD200 only for the one act-here action, with ink text, never as text on paper;
  - dark mode in graphite #17191B and bone #ECE6DA;
  - liquid colours appear only on liquids.
- **Look:** serious, cinematic and material. Corners 8 px or less, photography and real renders lead, icons thin and sparse.
- **Contact:** 732-390-5970; info@supabsorb.com; 8:30 a.m. to 5 p.m. Eastern, Monday to Friday. Sid or the team replies within one business day, and for rolls and pallets the reply carries the price.
- **Claim rules:**
  - every number comes with its size and what it's per;
  - NFSI only as the W-280 2022 test result;
  - "no residue" only for W-401, as "in our in-house testing";
  - the Rag Rug is Made in Canada, shown on its own card only;
  - socks are never called biodegradable;
  - no customer is named without their yes.
- **New facts** (Sorbents base):
  - rec08yCPzZSpyx8Yd: Rag Rug, up to 55 gal per 36 in × 150 ft roll;
  - rec7A4IpO1brzpDzi: W-445 pads, 33.40 / 26.7 gal per box of 100;
  - recQMDLukweMrzeRb: W-401, 95 L per 31 in × 100 ft;
  - W-280 is 12 gal per 36 in × 100 ft.

## Next
- Put the live-pour opening on Home once it reads as real glossy liquid on real concrete, and the mat's soak is unmistakable.
- Give each industry page its own signature scene (a 3D railroad scene was started; its module is in the set-aside folder).
- Host the data-room documents for one-tap download.
- Bring Learn's 47 articles in-house.
- Shoot Sid's portrait and the product's own film.
- **For Sid:** the W-401 residue note from 2019; the corn cob sock sleeve print; pallet counts; private-label accounts.
- Send one live TEST quote through the staging gate.
