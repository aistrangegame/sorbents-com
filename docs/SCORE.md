# The Sorbents site — score (16 Dec 2026)
Design-plan step 4, Converge. From BLINK.md v2 (ten seats × eleven layers, second-read and fixed), DESIGN-BRIEF.md (P1-P22), INHABIT.md (KEEP 1-19), OPEN-WIDE.md v2.2 (benchmarks FyterTech, McMaster, New Pig), PROOFS.md (five proofs in our own stack).

House: ARC (Sorbents, the house; SupAbsorb Tech, the brand) · Mode: generate (a new site replacing the old store)
Mechanism: a maker's door where a buyer names the spill and the place, gets the mat with its proof, and reaches the person who answers. It is *not* a store: price and buy live on wazoodle.com.
What it is (Ashrey's seat): a field manual you can buy from.

**How the scores work.** Each layer's three strongest candidates are scored 1-5 on six counts, 30 in all:
- **Brief:** how many of P1-P22 it answers, and how well.
- **Readers:** the five reader cards (plant or fleet manager, clinic buyer, distributor or private-label buyer, small shop or DIY, buyer abroad).
- **Phone and floors:** reads and works at 390 px, 44 px, 4.5:1, reduced motion, scripts off.
- **Character:** ownable; would not be mistaken for a template or for a benchmark.
- **Seats:** how many seats reached it on their own (Blink meetings).
- **Edge:** beats FyterTech, McMaster and New Pig where they are weak, without losing what they do well.

The numbers are my judgement made countable, so each can be argued line by line. They are not measurements. A tie goes to the candidate with more seats behind it.

---

## The verdict in one line
**Direction A, the field manual, leads on every layer, by 3 to 10 points out of 30.** It borrows two things from B, the datasheet (exploded sections, typeset spec numbers), and two from C, the shop floor (the dark register drawn as chalk on graphite, and the roll label). Layers 6 and 8 were scored by candidate, not by direction, because the directions agree there.

## Layer by layer

### 1 · Ground and ink — pick: kraft-light paper, warm near-black ink, one safety orange (A, with Arch's kraft)
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** paper + warm ink + one safety orange for "act here"; liquid colours only on liquids; real dark register | 4 | 4 | 5 | 3 | 4 | 4 | **24** |
| B white/pale concrete + graphite + blueprint cyan | 4 | 4 | 5 | 3 | 2 | 3 | 21 |
| C dark-first graphite + bone + hazard yellow | 3 | 3 | 4 | 4 | 2 | 3 | 19 |
- **Why A.** Four seats met on one accent that means "act here" and travels to Wazoodle and back (Gaia a, Arch a, Ashrey a, Sakshi a). In the field captures (openwide2/, second read 16 Dec): New Pig is teal and navy, but its Add to Cart, Cart and Sign Up buttons are orange-red (f63-f65); Brady is navy and blue, yellow only on a product (f60); McMaster green and yellow (f01); FyterTech navy, with an orange-and-yellow swoosh in its logo (f41); Sellars green with orange menus and headings (f36, f49); HalenHardy teal with an orange "Contact sales" button (f40). So orange is already in the field, once as New Pig's buy colour. What no site shows is the system: one accent that means only "act here", liquid colours kept off the interface, and a real dark register. The orange reads as safety; the system is what is ownable. Liquid colours stay off the interface, so a blue drop never looks like a link (Neev b, Bindu a). B is clean but reads like FyterTech's lab white. C's hazard yellow fails as text on light grounds and pulls toward New Pig.
- **Blend:** the paper leans toward the colour of a roll's cardboard core, lightened (Arch c ◇): warm, a maker's floor, never Wazoodle's cream (P18).
- **Dark register (from C):** graphite ground, bone ink, the same orange lifted. Every pair is measured in both registers in CI (Sid c ◇).
- **Ashrey's colour idea** can replace the accent and paper here at step 5; the rest of the layer (one accent, liquids-only colour, a real dark register) stays.

### 2 · Type — pick: Atkinson Hyperlegible Next to read, Barlow Semi Condensed SemiBold to label and for every digit
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** Atkinson Next body 19-20 px + Barlow SC 600 heads, codes, digits | 5 | 5 | 5 | 4 | 4 | 5 | **28** |
| B Public Sans throughout | 4 | 4 | 5 | 2 | 1 | 3 | 19 |
| B' IBM Plex Sans Condensed heads + Plex body | 4 | 4 | 3 | 3 | 1 | 3 | 18 |
- **Why A.** Already proven in our stack (proof 5): two self-hosted subsets of 31 KB and 25 KB, CLS 0.0009 at 390 px with size-adjust fallbacks, axe 0. Barlow is 9% narrower, so long headings and W-codes fit a 320 px column. Four seats met here. Plex cannot be subset under its own name (its Reserved Font Name), so it loads as IBM's unmodified split files or must be renamed. Public Sans is legible but has no character of its own.
- **Numbers:** digits come from Barlow everywhere (the plain-zero ruling, recFqZMz1pBh9Lnye), loaded through one `unicode-range` face for 0-9, so body text keeps Atkinson's letters and Barlow's digits. Tabular figures in every spec table, to be verified in Barlow's subset at build.
- **Scale (GOV.UK spine):** body 19 px on phones, 20 px from 768 px; small 16 px, never smaller; headings in `clamp()` steps; reading width about 60 characters; the reader's own text size honoured. These are estimates until measured at build.

### 3 · Photography — pick: three kinds, each with one job (proof, place, material); the oil pour first
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** documentary: proof / place / material; the old library restaged and cleaned of badges; gaps shown openly | 5 | 5 | 5 | 4 | 4 | 5 | **28** |
| B studio cut-outs on white, comparable | 4 | 3 | 5 | 2 | 1 | 2 | 17 |
| C shop-floor place photos forward | 4 | 4 | 4 | 4 | 2 | 4 | 22 |
- **Why A.** The oil pour answers "will it soak oil" in one look (K1); the fold-over shows the layers and backing (K2). No benchmark puts a person or a real spill in its frame. McMaster shows grey renders, FyterTech studio shots. HalenHardy shows place and weather; that is C's strength, carried by the shoot brief.
- **Rules:** text never on a photo (a solid band beside it); alt text says what the picture proves; scale against a hand or a boot; choosers show each option's job in a real photo (mech. 20).
- **Honest gaps:** 7 of 15 products have no photo yet (photo-inventory.md). Each shows its drawing and a "photo coming" slot and still looks finished (Karishma, layer 8).
- **The shoot brief** comes from this layer: place, hands, the forklift drive-over on W-280, the lift on W-401, the cut-to-size, the wring-out on BSM.

### 4 · Film — pick: silent loops of one act each, poster first, a pause control on every loop
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** 4-8 s silent loops, one verb each (soaks, holds, sticks, lifts clean); poster = the last frame; pause and captions as text | 4 | 4 | 5 | 4 | 4 | 5 | **26** |
| B a polished reel per family | 3 | 3 | 3 | 3 | 1 | 3 | 16 |
| C the maker's floor: machines, the roll coming off the line | 3 | 3 | 4 | 5 | 2 | 4 | 21 |
- **Why A.** Both outside film references (GORE-TEX, Vitsœ) fail reduced motion; DeWalt's pause button is the fix, so every loop here has one (WCAG 2.2.2). One verb per clip keeps film as checkable as the spec. C's maker's floor goes to Our story as one clip.
- **At launch:** the slots are posters (real stills) until the shoot (recwWqIbT7btEtCuu). Sid's 30-second hello is opt-in and captioned, with his own recorded words.

### 5 · Illustration — pick: inked plans at low roughness; exploded stacks for layers; chalk in the dark register
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** inked plans: flat fills, rough.js outline at low roughness, plan / section / axon, the mat the one accent, numbered HTML labels | 5 | 4 | 5 | 5 | 4 | 5 | **28** |
| B crisp technical line, uniform stroke | 5 | 4 | 5 | 3 | 2 | 4 | 23 |
| C chalk line on dark | 4 | 3 | 4 | 5 | 1 | 4 | 21 |
- **Why A.** None of the 15 sites read draws a section or shows liquid entering fibre; this is the clearest edge. The hand reads as a maker's, not a vendor's. It is already proven (proof 1: static SVG from data, no library shipped).
- **From B:** the exploded layer stack (GORE-TEX) for the outdoor mat, BSM and StickyBack, and dimension lines from Facts.
- **From C:** in the dark register the same drawings render as light line on graphite (chalk), at no extra cost: one data file, two inks.
- **Rules:** no text inside the SVG; every drawing ends in its number and condition, or "test method not on record yet"; drawings only where a camera can't show it (P19).

### 6 · Icons — pick: Tabler outline, labelled, 28-32 px inside 44 px targets; the missing ones drawn on its grid
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** Tabler outline + our drawn liquids, pallet, roll, sock, track, PO on the same 24 grid; liquids double as the router's buttons | 4 | 4 | 5 | 4 | 4 | 4 | **25** |
| A' icons in the inked plans' rough hand | 3 | 3 | 3 | 5 | 1 | 4 | 19 |
| — words only, no icons | 3 | 4 | 5 | 1 | 1 | 2 | 16 |
- **Why A.** The interface stays crisp and the explanations stay hand-drawn, so chrome and drawing never blur (the chrome-apart rule). A rough hand at 24 px reads as blur on a phone. Tabler is MIT and already in proof 5. No icon claims a certification (P13).

### 7 · Motion — pick: two tempos (hand fast, liquid slow); nothing moves until the reader acts or a liquid moment enters view
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** productive about 100-250 ms for UI; liquid about 600-1,100 ms, played once on entering view; finished still as the default | 4 | 5 | 5 | 4 | 5 | 5 | **28** |
| B lines draw, numbers fill | 3 | 3 | 4 | 3 | 1 | 3 | 17 |
| C things are placed, laid, pressed | 3 | 3 | 4 | 4 | 1 | 3 | 18 |
- **Why A.** Five seats met here. Liquids are the only life, so motion always means something is being absorbed ("a named job or nothing"). Play-once uses IntersectionObserver at threshold 0 with a −20% bottom margin, never scroll-driven CSS, which fails silently on iOS 18. Liquid falls on a gravity curve and spreads decelerating, the only physics on the site. Transform and opacity only.
- **The crossing:** a cross-document view transition grows the card into its page where supported (Safari 18.2+); elsewhere a plain load.

### 8 · Signature moments — pick three: the router answers · the take-in · the layers part (Ashrey's mark)
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **1 · The router answers** (Home, and "Different spill?" on every page) | 5 | 5 | 5 | 4 | 4 | 5 | **28** |
| **2 · The take-in**: the drop meets the mat; the floor spreads, the mat holds; rain fades, oil stays | 5 | 4 | 5 | 5 | 4 | 5 | **28** |
| The layers part (product pages): the cross-section separates like an exploded stack | 4 | 4 | 5 | 5 | 2 | 5 | **25** |
| **3 · Sid answers** (the person and the reply day, settling in as a buyer starts a quote; named again on the receipt) | 5 | 5 | 5 | 3 | 4 | 5 | **27** |
- **Why these three.** The router is the field's clearest gap: none of 15 sites routes by spill and place together. The take-in is the proof as motion. The layers part was my pick on the first board (Ashrey: go with the picks) and it is the product page's moment.
- **Rescored after the second read (16 Dec):** counted the same way as the router and the take-in, three seats met on Sid answers (Gaia c, Arch b, Ashrey c), so it scores 27 and becomes moment 3. It is made a real moment, not only a face: when a buyer starts a quote, Sid's photo, name and the reply day settle in beside the form, and the receipt names him and the day. **The layers part is still built**, as the product page's explanation (layer 5's exploded stack); it is no longer counted as a signature moment. Ashrey can swap them at step 5.

### 9 · Components — pick: the core set
Router · product card (photo, name, size and W-number, what it catches, "See price and buy on Wazoodle", pallet quote beside it, sample and spec sheet as quieter links) · spec block (unit, size, per, metric twin, condition, tabular) · documents list (type, size, date, Download All, no form) · thumb bar (Call · Email · Quote; kept on screen as New Pig keeps its call bar, theirs at the top, ours at the bottom in the thumb's reach) · quote form (one column, why each field, a list of items, attach a file, the reply promise at the button) · PO block · named Wazoodle handoff · buy-to-resell door · honest slot · source tag · brand eyebrow · "what happens next" receipt · printable spec card for the chosen size · 404 as a router.
| set | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** field manual's parts (the set above) | 5 | 5 | 5 | 4 | 5 | 5 | **29** |
| B catalogue's parts (card, filter, compare table) | 4 | 4 | 5 | 2 | 2 | 3 | 20 |
| C maker's parts (label, ledger, shelf) | 3 | 3 | 4 | 5 | 1 | 3 | 19 |
- **From B:** a compare view of two or three mats (McMaster). **From C:** the roll label as a brand detail (layer 11).

### 10 · Page patterns — pick: Door, Body, Navigator, each in the order answer → proof → person → next step
| set | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** Home a Door; product a Body; Products a Navigator; industry opens on its place; Our story a Telling; quote an Instrument | 5 | 5 | 5 | 4 | 5 | 5 | **29** |
| B by product: catalogue sections | 4 | 3 | 5 | 2 | 1 | 3 | 18 |
| C a maker's floor walk: the floor → the shelf → the counter | 3 | 3 | 4 | 5 | 1 | 3 | 19 |
- Up to four menu items on phones (Products · Industries · Buy to resell · Request a quote); every page two taps from Home; private label in context on industry and product pages (FyterTech); one motion moment per page, named in the map.

### 11 · House and brand — pick: Sorbents holds the site, SupAbsorb Tech is the product eyebrow, one token file; the roll label as the brand detail
| candidate | Brief | Readers | Phone/floors | Character | Seats | Edge | /30 |
|---|---|---|---|---|---|---|---|
| **A** house leads, brand eyebrow (Sellars), one token file, roll-label detail (house · brand · W-number · origin) | 5 | 4 | 5 | 4 | 4 | 4 | **26** |
| B brand leads, house in the footer | 4 | 4 | 5 | 3 | 1 | 3 | 20 |
| C the AKAS family strip at the top | 3 | 3 | 5 | 4 | 2 | 3 | 20 |
- The roll label (Sid c ◇) prints origin per product: Made in USA, and Made in Canada on the Rag Rug. The family strip (C) waits until the house has a second site to show.

---

## The score (tracks)

### Design set
- **ground · ink · accent:** new. Light: kraft-light paper (about #F3EEE4), warm near-black ink (about #1F1C18), secondary ink (about #57514A), one safety orange for "act here" (about #E8590C, filled, with ink text on it; never as text or a thin line on paper, where it gives only 3.1:1), and where an orange word must sit on paper (a link, a label) an orange-ink tone (about #B04409, 4.9:1 on paper). Dark: graphite (about #17191B), bone (about #ECE6DA), orange lifted (about #FF7A2E, with dark text). Liquid primitives, used only on liquids: oil amber-black, water clear blue, chemical yellow, fluids red-brown. All values estimates until measured; every pair measured in CI in both registers. Computed at second read (WCAG formula, on these hex values): ink on orange 4.74:1; white on orange 3.58:1 (fails); ink on paper 14.67:1; secondary ink on paper 6.77:1; bone on graphite 14.18:1; graphite on lifted orange 6.78:1; orange on paper 3.10:1 (fails as text, passes 3:1 for marks only just); orange-ink on paper 4.94:1.
- **colour distance from wazoodle.com (P18):** not yet set. P18 asks the score for a number; it is open for step 5.
- **type:** new to this site. Atkinson Hyperlegible Next (body, UI, tables); Barlow Semi Condensed 600 (headings, W-codes, table heads, every digit). Self-hosted subsets, `font-display: optional`, size-adjust fallbacks.
- **figure and icon language:** inked plans (low roughness, seeded per element, three views, exploded stacks, chalk in dark). Tabler outline icons plus our drawn set on its 24 grid.
- **light and dark register:** both first-class, from one token file, flipping with the phone (`light-dark()`, `color-scheme`).
- **recorded in:** a Design System artifact, made at step 6 from this score, so the house's other sites can take its structure.
- **reviewed against the brief for generic defaults:** cream paper became kraft-light (P18, never Wazoodle's warmth); "orange for buttons" became "orange means act here, and nothing else is orange"; a hero image became the router as the first screen's centre.

### Scene
- **At 390 px, Home:** the house line and Made in USA; "What spilled?" set large (about 40 px) with four liquid buttons, then "Where?", then one or two mats with the reason; the drop meeting the mat below; the two doors (Mats for my site · Buy to resell); Sid with the reply promise. The thumb bar is fixed at the bottom; at 200% zoom or a short viewport it stops being fixed and sits in the flow, so it never covers content or a focused control (P5, WCAG 2.4.11).
- **At 1440 px:** the router sits left, the take-in drawing right. Reading width stays about 60 characters; the spare width goes to drawings and photos, never longer lines.
- **Product page (Body):** brand eyebrow, name with size and W-number, the oil-pour photo, what it catches, the spec block, the layers part, documents, the Wazoodle route with the pallet quote beside it, sample, a private-label line, Ask Sid.
- **Empty state:** a product with no photo shows its drawing and the honest slot; a router pair with no exact mat shows the nearest mat and the quote, never "no results" (P2).
- **Finished frame:** every page ends on its next step and the person, quieter than it began.

### Sound
None. The site is silent; film plays without sound, and Sid's hello plays sound only on a deliberate tap (silent-by-default shelf).

### Gesture
Tap only: no hover is needed for anything, no drag, no hold. The router is native radios inside 56 px labels. The before/after uses two 44 px buttons, not a handle. Tap on a loop toggles play and pause. Keyboard: every control in reading order; Escape closes the menu.

### Motion
- Tokens: fast about 110 ms, moderate about 200 ms, slow about 400 ms, liquid about 600-1,100 ms; enter ease (.16,1,.3,1); leave ease-in; no bounce. Estimates until measured.
- What moves: the drop and spread (take-in), the layers part, the router's answer settling in (moderate), the card-to-page crossing. What rests: type, icons, the brand, everything on load.
- Reduced motion: the finished still is the default in CSS, and motion sits inside `prefers-reduced-motion: no-preference`. With no script, every moment shows its finished still.

### Logic
- **Reads:** a build-time snapshot of the Sorbents base (Products, Facts, Industries, Data Room) into one data file per page; no live call from a visitor's page.
- **Keeps:** the last chosen spill, on this phone only, in localStorage wrapped in try/catch.
- **Sends:** the quote form to the Worker, which writes to the inquiry hub; mailto beside it as the fallback.
- **Fails closed:** a number with no unit and size, or with a Facts row not Holds, stops the build (P20). A contrast pair under 4.5:1 stops the build.
- **The second act:** a second tap on send while the first is in flight does nothing and the button says "Sending". A second router tap during the answer's motion jumps to the new answer's finished state. With the Worker down, the form shows the mailto with the message kept.
- **Floors touched:** every one: 44 px targets, 4.5:1, 200% zoom with no sideways scroll, reduced motion, scripts off, no certifier marks, no customer named without their yes, no internal figures.

## Pieces
| piece | shelf | reuse / vary / new | code path or "new" | how bent |
|---|---|---|---|---|
| Router (radios, never-empty) | forms, store | vary | sorbents-com `public/proofs/type-router/index.html` | real 15-product mapping from the Products table; a live result count with `aria-live` |
| Type pair + size-adjust fallbacks | phone | reuse | `public/proofs/type-router/fonts/` | — |
| Inked plans (SVG from data) | explainer | vary | `public/proofs/lib/inked.mjs` (renderer), `public/proofs/scenes/`, page `public/proofs/inked/` | add exploded stack and chalk ink |
| Take-in (CSS only) | motion | vary | `public/proofs/take-in/` | play-once observer at threshold 0, −20% |
| Pin drop / draw-on | motion | vary | `public/proofs/draw-on/` | stepped, never scroll-driven |
| Play-once reveal | open | reuse | design-emergence open shelf row "play once in view: draw-on and pin drop (ours)" (`references/shelves/open.md`); our copy is the observer in `public/proofs/take-in/index.html` | — |
| Thumb bar | wayfinding | new | new: thumb-bar | — |
| Spec block | store | new | new: spec-block | — |
| Documents list | store | new | new: documents | — |
| Quote form + receipt | forms, gates | vary | sorbents-com `public/index.html` day-0 form | list of items, file attach, country, reply promise |
| Wazoodle handoff | seam | new | new: handoff | — |
| Honest slot | ground | reuse | ground shelf row "the honest slot" (`references/shelves/ground.md`; code in pilot 4 `index.html`, path checked at build) | — |
| Roll label | — | new | new: roll-label | — |
| 404 router | seam | vary | sorbents-com `public/404.html` | becomes the router |
| Checks | process | reuse | sorbents-com `tools/checks.py` | add the contrast-token and unit-and-size gates |

## Claims (checked at step 6 and in Refine)
1. The pick leads every layer's table by 3 to 10 points (layer 8 excepted, where three picks are chosen); each row's six counts sum to its total (checked by script).
2. None of the 15 sites read routes by spill and place together (OPEN-WIDE v2.2 tallies).
3. None of the 15 draws a section or shows liquid entering fibre (OPEN-WIDE v2.2).
4. New Pig is the one counter-example seen of a call bar kept fixed while scrolling (OPEN-WIDE v2.2).
5. In the field captures: New Pig teal/navy with orange-red buy buttons (f63-f65); Brady navy/blue (f60); McMaster green/yellow (f01); FyterTech navy with orange-yellow in its logo (f41); Sellars green with orange menus and headings (f36, f49); HalenHardy teal with an orange "Contact sales" button (f40). Orange is not absent from the field; no site uses one accent only for "act here" with liquids kept off the interface (corrected at second read, 16 Dec; the first version said "none orange").
6. Atkinson subset 30,968 B; Barlow subset 25,364 B; CLS 0.0009 at 390 px with fallbacks (PROOFS.md proof 5; measured with `font-display: swap` and fonts delayed 1.5 s; this score moves to `optional`, which cannot shift more, to re-measure at build).
7. Barlow is about 9% narrower than Atkinson (READ-ui-type-build.md).
8. Plex Sans Condensed's Reserved Font Name blocks subsetting (READ-ui-type-build.md).
9. Ink on orange: 4.74:1 (computed from the hex values; to measure as rendered in CI). White on that orange fails (3.58:1), so orange buttons carry ink text. Orange on paper is 3.10:1, so orange is never text on paper; orange-ink (about #B04409) gives 4.94:1 there.
10. Every colour value above is an estimate until measured.
11. 7 of 15 products have no photo (checks/photo-inventory.md).
12. Body 19 px on phones, 20 px from 768 px; small never under 16 px.
13. Router labels 56 px; every other target 44 px or more.
14. Motion durations as listed are estimates until measured.
15. Scroll-driven CSS animation fails silently on iOS 18 (phone shelf: Safari 26 is the first; brief P17; proof 4 shows the finished-drawing fallback where it is unsupported).
16. Cross-document view transitions need Safari 18.2+ (phone shelf).
17. Rag Rug is Made in Canada; the other products Made in USA (origin ruling; Facts).
18. GORE-TEX and Vitsœ loops have no pause; DeWalt's has one (OPEN-WIDE B4).
19. The site sends nothing to people; replies are written by a person.

## For Ashrey at step 5 (marks)
- Each layer's pick: agree, or question.
- Pick 3 of the moments: the layers part, or Sid answers.
- Your colour idea, if one comes: it replaces the accent and the paper in layer 1.
- Mechanism 23, the make-it-right promise: what we can state.
- Open from the brief, not yet decided here (added at second read): whether a Berry chip counts as a mark (P13 says the score decides it), and the colour-distance number from wazoodle.com (P18).

## Rulings after the second read (16 Dec)
- **Layer 1 rescored 27 → 24** (Character 3, Edge 4, Seats 4): orange is already in the field (New Pig's Add to Cart, Sellars' menus, HalenHardy's Contact sales). It still leads B by 3. What is ours is the system: one accent that means only "act here", on kraft paper, with liquids the only other colour.
- **Layer 8:** Sid answers 26 → 27 and becomes moment 3; the layers part stays in the build as the product-page explanation.
- **Berry chip (P13):** Berry compliance is a claim, not a certifier's mark, so it is never drawn as a badge or seal. It appears as a plain text line with its basis linked in the data room, and only for a product whose Facts row holds it.
- **Colour distance from wazoodle.com (P18):** our ground and accent each sit at least ΔE2000 20 from wazoodle.com's nearest ground and accent; measured at the gate (estimate until measured).
- **Water blue:** kept. One maker's blue oil-only roll is a product colour, not a field standard; our blue appears only on drawn water, always labelled.

## Ashrey's marks, step 5 (16 Dec, 00:53)
- Agree: type, photos, film, drawings, icons, motion (parts, pages and house were not marked; they stand).
- Moment 3: **the layers part** (his mark overrides the rescore; Sid answers stays a component on every page, in the strip and at the quote).
- Colour: question. "Explore your best and my idea and then find the balance that works." His idea is the house's SupAbsorb brand tier: Sig #1A7A3A, Sig-dk #125A2A, Sig-d #60B878, Wash #DDEEE4, Wash-bd #B0D4BC, Deep #0D672E, Deep-hi #11703A, Spark #FFD200 (eco-industrial green, construction-yellow spark, a green Deep rather than near-black).
- Measured (WCAG): ink on paper 14.67 · Sig on paper 4.67 · Deep on paper 6.06 · Sig-dk on paper 7.20 · ink on Wash 14.08 · Deep on Wash 5.81 · white on Sig 5.40 · white on Deep 7.01 · ink on Spark 11.69 · Deep on Spark 4.83 · Spark on paper 1.26 (never text or a thin line on paper) · Sig-d on graphite 7.24 · Spark on graphite 12.15 · orange on Sig 1.51 (orange and green never touch).

## Colour ruled (16 Dec, 00:56): B, the balance (Ashrey)
- Ground: kraft-light paper #F3EEE4 · body ink #1F1C18 · secondary ink #57514A.
- Brand (house tier, data-brand="supabsorb"): Sig #1A7A3A for brand marks; Deep #0D672E for headings and the mat in every drawing; Sig-dk #125A2A for the brand eyebrow and links; Wash #DDEEE4 with Wash-bd #B0D4BC for spec and data-room panels.
- Act here: Spark #FFD200 filled, with ink text (11.69:1). Spark never as text or a thin line on paper (1.26:1).
- Dark: graphite #17191B, bone #ECE6DA, Sig-d #60B878 for brand and the drawn mat, Spark for act (12.15:1).
- Retired: the orange accent. Orange and green never touch.
- Liquids keep their own colours, on liquids only.
