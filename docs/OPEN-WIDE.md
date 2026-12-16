# Open wide, v2.1: superabsorbentmats.com (Sorbents the house, SupAbsorb Tech the brand)

Design-plan step 2. This is design-emergence "Open wide", redone in the field and on every layer of a design system. It was walked on 15 Dec 2026 and revised the same day after its second read (`checks/openwide-v2-second-read.md`). It replaces v1 (`OPEN-WIDE-v1.md`) and answers the first second read's B1, B2, B3 and O4 (`checks/inhabit-openwide-second-read.md`). The fixes for the v2 read are listed at the end.

## How it was walked

- **Captures.** Playwright, run in the workspace shell. Phone views are 390 × 844 in WebKit with iPhone 13 emulation. Desktop views are 1440 × 900 in Chromium. Each capture also saved the page's visible text.
- **Evidence.** Every claim comes from a page that was opened, not from a search snippet. Where a claim rests on that saved text and not on a screenshot, it is marked *(text)*.
- **Measurements.** Three scripts measured type, colour, button heights, tap targets, `tel:` links, `<video>` attributes, dark-mode response and reduced-motion behaviour. Their numbers are marked *measured*.
- **Consent panels.** Where a privacy choice was offered (Reject, Disagree, Only necessary), the script tried to take it. Where none was taken, the panel was hidden for the frame and never accepted. On some pages the click did not land and the panel is still visible: f14, f17, f21, f23 and f26 desktop, f26 phone, and o04. Those are listed in the index.
- **Nothing done on any site.** I signed in to nothing, submitted nothing, bought nothing and solved no bot check.

**Rules kept.** Mechanism only: no code, words or marks are taken. **Competitor names appear only in this working file**; the site never names one.

**The customer rule (main-session ruling, 15 Dec).** FyterTech, SpillTech and Brady are **our factory customers** (RPC One Book, Industry = Sorbents). They may be read for mechanism. They are never gate benchmarks and never appear in a "better than" or "must beat" list. In the text below they are marked **[customer, mechanism only]**. Brady was not read: it blocked automated access, and it is now out of scope by rule. McMaster-Carr is not in the One Book, but it is an account the business has approached as a supplier. Whether it may stay a benchmark is Ashrey's call, so an alternate (Uline) is written up below.

**Evidence on disk, all in `open-walk/openwide2/`:**
- 128 screenshots: 64 captures × 390 and 1440. `f…` captures are in the field, `o…` captures are outside it.
- `text/`: 146 text captures under the same names. The extra 18 are the five blocked-site captures plus two older captures whose screenshots were deleted (see the index).
- `probes/`: the three probe scripts, their URL list, and their outputs. These are `type-colour-video-probe.txt`, `phone-targets-probe.txt` and `reduced-motion-probe.txt`.

The index is at the end.

**Scope of every "none" or "no site" claim:** the 9 in-field sites and the pages opened on them (about 42 captures). Only visible page text was read. No PDF was opened. New Pig, Grainger, MSC and Global Industrial were blocked and stay unread.

---

## A. In the field

### Sites read (9), and what was blocked

| # | Site (kind) | Pages opened | Captures |
|---|---|---|---|
| 1 | **McMaster-Carr** (industrial distributor catalogue; an approached account) | Safety Equipment / Sorbents parent page (the Sorbents tile: 141 products), sorbent-rugs category (57 products), item 7193T83, Order page (log-in panel), Help, International Orders | f01, f02, f18, f42, f43, f44 |
| 2 | **SpillTech** [customer, mechanism only] | Universal mats families, Commander mats with filters, Become a Distributor form | f05, f19, f21 |
| 3 | **FyterTech** [customer, mechanism only] | Home, rag rugs, item TR-90 and its Resources tab *(text)*, Medical with its private-label block, MSDS library | f08, f09, f22, f23, f32, f34, f41 |
| 4 | **HalenHardy** (sorbent maker; outdoor and rain) | Home, oil category, item SPL007, its downloads, Cleanup Plans, Contact Sales, My Account (log-in form) | f10, f28, f31, f33, f40, f51, f52 |
| 5 | **Uline** (industrial distributor) | Search for absorbent pads (desktop only; phone was blocked), Universal Sorbents family page, Quick Order, Help Center, Contact Us | f14, f24, f35, f45, f46, f47 |
| 6 | **Sellars** (sorbent and wiper maker, Milwaukee) | Absorbents category, item 22851, Power Match, Product Samples, Become a Distributor, Contact (its form says a representative "will get back to you within 24 hours", shown in the f50 screenshot; the text capture held only the footer) | f26, f36, f37, f48, f49, f50 |
| 7 | **UltraTech** (spill containment maker; sells through distributors only) | Home, Help Me Choose, Path to the Perfect Product, Market Applications | f15, f29, f38, f39 |
| 8 | **ENPAC** (containment and sorbents maker) | Home, sorbent rolls | f16, f30 |
| 9 | **Oil-Dri** (sorbent-mineral maker; a house of brands) | Corporate home | f17 |

**Blocked (recorded, not passed):**
- New Pig: a blank loading page; a WebFetch try was refused.
- Grainger: HTTP 403 on phone; the desktop category address gave "couldn't find that".
- MSC: "blocked by our security service".
- Global Industrial: "Access is temporarily restricted".
- Uline at 390: an Akamai "powered and protected" interstitial with a spinner (f14-390). Uline's desktop capture and its other pages read normally.
- 3M and Spill Magic answered curl with a Cloudflare challenge and were not opened.
- McMaster's desktop view put a log-in panel over the item and Order pages in the automated browser (f18-1440, f42-1440). I did not log in. Its phone views read normally.

**Held gap:** New Pig and Grainger could be read through a real iPhone or a catalogue PDF, as the plan names. This is held, not skipped.

The screenshots of the fully blocked pages were deleted. Their text captures are kept in `text/`.

### (1) Choosing a sorbent by spill and place: the router and the filters

- **McMaster** (f01, f02).
  - The filter opens with **drawn line icons of the form** (pad, pillow, roll) as tiles. Then comes **"For Use With"**, a list of liquids that includes *Bodily Fluids*, *Coolant*, *Battery Acid* and *Solvents*. Then colour chips, then width and length.
  - On a phone the filter is a **bottom sheet** with a grab handle and a live product count in its header. The parent page showed 344; the sorbent-rugs page showed 57.
  - Each product line puts **liquid class, size and capacity in the name**, for example: "Sorbent for Chemicals, Oil and Water / 16" Wide x 18" Long Perforated Pad with 0.3 Gallon Spill Capacity".
  - It has no place filter.
- **SpillTech** [customer, mechanism only] (f05, f19).
  - The category is the first router: universal, oil-only or hazmat mat families.
  - Its filters: type, colour, static-dissipative, perforated, mat weight, **indoor/outdoor**, incinerable, dimensions, absorbency range.
  - On a phone the filters collapse to one button.
- **FyterTech** [customer, mechanism only] (f08, f41). Format, packaging and absorbency filters with counts. A band of four icon statements (heavy industry, slips and falls, sustainability, lab and healthcare) sits on its home and Medical pages. The capture does not show whether the band links anywhere.
- **UltraTech** (f29, f38, f39).
  - **Market Applications** routes by place: 14 industries (railroads, construction, mining, oil and gas drilling, marinas, military…).
  - **The Path to the Perfect Product** is a menu that ends by **opening a PDF flowchart in a new window**.
- **HalenHardy** (f10). Routes **by situation and place, in the buyer's words**: "Cleaning Up Spills on Land", "Putting Under Equipment Leaks & Drips", "Cleaning Up Spills on Water", "Spill Kits".
- **Uline** (f14 desktop, f24). Routes by **liquid family** (Universal, Oil Only, Hazmat, Hi-Vis), then by form. The family page opens on **a labelled product render** (pads, roll, pillow, extra-duty pads, each named on the picture). It is a render, not a drawing.
- **Colour coding by liquid** (sourced; not universal):
  - ENPAC's rolls are named "Aggressive… Yellow", "Oil Only… White" and "Universal… Gray" (f30).
  - FyterTech sells a "Blue Oil Only" roll (f41).
  - Uline has a "Hi-Vis" family (f14).
  - McMaster filters by six colours (f02).
- **What none of the 9 does:** route by **spill and place together** to one or two products with a reason. Each site routes by liquid, by form, or by place, and hands back a list, a family or a PDF. *That gap is ours (P2).*

### (2) The spec block and its units

- **McMaster item** (f18).
  - An attribute table: spill capacity 0.3 gal; country of origin United States; DFARS, ECCN, REACH, RoHS, Schedule B and USMCA rows.
  - Then a plain-words glossary line per attribute.
  - The capacity belongs to the item named in the title.
- **Uline** (f24 desktop, f35). One comparison table per family: model, size, description, **absorption capacity per carton**, quantity per carton, and price tiers. On a phone the families are accordions.
- **FyterTech** [customer, mechanism only] (f22, f32).
  - Specifications, Logistics and Resources tabs.
  - The size is in the product name, so "Absorbency (Gal) 24" belongs to that roll. The row itself does not say so.
  - I did not open the Logistics tab.
- **Sellars** (f37). Rows for absorption capacity "up to 24 gallons per case", recycled content, country of origin, quantity per unit, units per case and UPC.
- **HalenHardy** (f28). Capacity sits in the description ("3.2 gallons of oil or fuel"). The "Product Specifications" and "Compliance and Restrictions" panels were closed, and I did not open them.
- **Test methods.** On the pages opened, **none names a sorbent test method next to a capacity** (text search). That excludes HalenHardy's closed panels, FyterTech's Logistics tab and every PDF. *A number with its unit, its size, and its test (or "test method not on record yet") would be ahead of what was seen (P3, P20).*

### (3) Documents (SDS and spec sheets), and whether a form stands in front

- **FyterTech** [customer, mechanism only] (f23, f32 *(text)*). An open MSDS library. Each item carries a data sheet, a metric data sheet, and the SDS in seven languages. No form.
- **HalenHardy** (f33). Each item has a "Download:" list: spec sheet, material specifications, sustainability charts, catalogue. Its learning links are typed by kind (Technology, In the Field, In the Lab, Regulations…). No form.
- **Sellars** (f37). A one-tap "Sales Sheet PDF". No form.
- **SpillTech** [customer, mechanism only] (f05). Report cards, pricing and the handbook sit behind distributor registration.
- **McMaster.** No documents on the item page. Its Help page says material certificates are emailed and downloadable when an order ships (f43 *(text)*).
- **Thorlabs** (outside, o19). Support Documents with "Download All", plus a Compliance Info list (RoHS, REACH, TSCA) with a compliance email. The screenshot stops at Support Documents; the compliance part is *(text)*.

### (4) Price, or the route to a price

| Site | Route |
|---|---|
| McMaster, Uline, HalenHardy | Price on the page (no tap). Uline shows carton price tiers. McMaster: "Quotes are available on our website within an hour" (f44 *(text)*) |
| Sellars | "**Log in for pricing**" (15 times on the phone category page *(text)*, and on the item page) |
| ENPAC | "REQUEST A QUOTE" on the home page's best-sellers (spill pallets, berms; *(text)*). Its sorbent rolls page uses "LEARN MORE" (f30) |
| UltraTech | "Sold exclusively through … authorized distributors": find or become one |
| FyterTech [customer] | No price on the item page; contact routes |
| SpillTech [customer] | Price inside distributor registration |

*For P1:* among the five sites without an on-page price, the routes are a login, a quote button, a distributor, or contact. **None of the five sends the buyer to a store where the price is one tap away.** Our Wazoodle link would be the shortest route among no-price sites. List-price catalogues are shorter still, at no taps.

### (5) A person or a contact

- **Phone in the header: desktop only, mostly.**
  - At 1440, a phone number sits in the top bar on FyterTech [customer], HalenHardy, SpillTech [customer], ENPAC, UltraTech and Uline (f32, f40, f19, f16, f38, f24).
  - At 390 the headers of SpillTech [customer], FyterTech [customer], HalenHardy and Sellars show logo, search and menu or cart, but no phone (f05, f22, f28, f26). Uline's phone header has a phone icon (f24-390).
  - **On a phone, the field's contact is mostly one menu away, not one thumb away.**
- **Tap-to-call** *(measured, 390, product or family page)*: McMaster 0 `tel:` links; FyterTech [customer] 1; HalenHardy 1; Sellars 1; UltraTech 1; ENPAC 1; SpillTech [customer] 3; Uline 3.
- **Named people and stated reply times do exist, but off the product pages:**
  - **HalenHardy Contact Sales** (f51 *(text)*): business hours (Mon–Fri, 7 AM–4 PM EST), phone, fax, email, and **two named people with direct phone and email for after hours and emergencies**.
  - **McMaster Help** (f43-390 *(text)*): "your call is answered in seconds and your email in minutes".
  - **Uline Contact** (f47 *(text)*): "Live Representatives 24/7/365", chat, fax and email "24 hours a day" (availability, not a reply-time commitment).
  - **Sellars Contact** (f50 screenshot): a representative "will get back to you within 24 hours" (contact form only).
  - **Sellars Become a Distributor** (f49 *(text)*): "a representative will contact you with the next steps", with no time given.
  - *What none of the 9 does on the pages opened:* name a person **on the product page or beside every ask**, or state a reply day at the form. *Sid named on every page, with the reply day at each ask (P5, P6), goes further than the field. It is not unmatched: HalenHardy names people, on its contact page.*
- **Tap targets** *(measured, 390; controls under 44 px tall / all controls)*: McMaster 14/14 (its ADD button is 29 px), SpillTech [customer] 37/79, FyterTech [customer] 34/46, HalenHardy 33/55, Uline 33/33, Sellars 30/87, UltraTech 18/40, ENPAC 20/29. On every one of these pages, most or all controls are under 44 px.

### (6) Private label, OEM and distributor offers

- **FyterTech Medical** [customer, mechanism only] (f34). A full-width "Private label? No problem" block on the product-family page, offering colours, packaging and folding options. It has no form of its own.
- **Sellars** (f48, f49 *(text)*).
  - **Product Samples** is framed for distributors as "a great marketing tool": samples plus literature that "help answer customer questions".
  - **Become a Distributor**: "answer a few questions … a representative will contact you with the next steps", above five reasons to partner.
  - **Power Match** (f36): "search competitor's part number" to see the maker's equivalent.
- **SpillTech** [customer, mechanism only] (f21). A 14-field distributor form, with a terms checkbox and a marketing-consent checkbox *(text)*. A warning on length and on bundled consent.
- **UltraTech** (f15). "Find a Distributor" and "Become a Distributor" side by side on Home.
- **HalenHardy** (f31). Sells a service, custom cleanup plans, alongside its products.
- **Oil-Dri** (f17) and FyterTech [customer, mechanism only] (f41) present themselves as a house with a family of brands.
- The only private-label offer read is a customer's page. No non-customer maker page with private label was found on the 9 sites.

### (7) Photography and film of absorption

- **HalenHardy** (f28, f33, f40):
  - **The lead product photo** is the rug laid on a storm drain **in the rain**: a gloved, hi-vis worker on wet asphalt.
  - **The gallery** holds 15 photos in real places: drain grates, an outfall, a drum leak, a car-seat pocket, and a ruler against the rug's thickness.
  - **A proof photo** shows a white rug lifted over a yellow basin, holding a dark oil swirl (f33).
  - **The home hero** is a real oil sheen on wet ground (f40).
  - **Film:** a 13-second product film with controls, no caption track and no autoplay *(measured)*.
- **SpillTech** [customer, mechanism only] (f05, f19). In-use photos, with lettering burned into the banner images.
- **FyterTech** [customer, mechanism only] (f22). A studio roll on white, plus one in-use thumbnail.
- **Sellars** (f37). A studio pad on white.
- **McMaster** (f02). Neutral grey renders.
- **Uline** (f24). A labelled product render. Its "Enlarge & Video" link was not opened.
- **On the pages opened, no close-up of liquid entering fibre and no section through a mat.** Absorption is shown as a result, never as the process.

### (8) Drawings and diagrams

- **McMaster** (f02). Line icons of the forms used as filter tiles.
- **UltraTech** (f38). Flowcharts as PDFs, outside the page.
- **HalenHardy** (f28). Five labelled line icons: recycled, UV-resistant, made in the USA, filters oil from water, smooshed.
- **Uline** (f24). A labelled render, not a drawing.
- **On the pages opened, no section drawings, place plans or track and floor cross-sections.**

### (9) Placing an order or a PO, reordering, and order status (tasks #4 and #6)

Non-customer sites only.

- **McMaster** (f01, f42, f44 *(text)*):
  - **ORDER** and **ORDER HISTORY** are in the header on every page.
  - Orders are taken "on our website, by email, by phone, or via CXML", with no order minimums.
  - **An account is optional.** With one, the buyer gets invoices, packing lists, material certificates, order history and tracking "as soon as orders ship".
  - Payment terms are stated: net 30, with 2% off if paid within 10 days.
  - Duties are handled by carriers, and Canadian deliveries include customs clearance.
- **Uline** (f45, f46, f47):
  - **Quick Order by model number:** a grid of model and quantity rows, "Add Rows", a "Paste Items" page, then Add to Cart (f45-390 shows it reflowing on a phone).
  - The Help Center is in the header, open "24/7/365", with ordering, returns, shipping, payment types and "Opening an Account" *(text)*.
  - The Contact page leads with its "Top 3 Questions": minimum order, how to request pricing, return policy. It also links "Changes to an Order", "How Can I Establish Terms", **"Estimate Shipping"**, and "My Account: view invoices" *(text)*.
- **Sellars** (f26, f37). Ordering sits behind "Log In"; there is a cart. No order-status or PO path showed on the pages opened.
- **HalenHardy** (f52, f51). "My account" is a log-in form. Contact Sales gives hours, phone, fax and email. No PO or order-status path was seen.
- **What this gives us (P10):**
  - The reorderer's path is **an item number plus a quantity, typed or pasted** (Uline's Quick Order), or a PO sent by email (McMaster).
  - Order status lives with the account that took the order. For single rolls, that is Wazoodle's order or account page (whichever exists, checked at build). McMaster's Order page carries an optional "Purchase Order" field (f42-390), the nearest outside example of a PO field.
  - The frequent questions (minimum, pricing, terms, changing an order) are answered on the contact page itself (Uline).
  - We take no orders on the site, so the mechanism is *routing*, not a cart:
    - "Send a PO" goes to email or the quote form, with a file attached.
    - "Check an order" goes to Wazoodle's order or account page (whichever exists, checked at build) or to Sid.
    - Both are reachable from the contact strip.

### What the field tells the design, in six lines

1. The 9 sites route by liquid, by form, or by place (UltraTech's industries, HalenHardy's situations). **None routes by spill and place together** to one or two mats. Our router should speak the field's liquid words (universal, oil only, aggressive or hazmat).
2. Capacity travels with size, never with a test, on the pages opened.
3. Documents are open where makers want distributors. A metric data sheet and translated SDS are a **documents** answer for overseas readers. They do not answer "can you ship to me?"; that is the country field's job.
4. People and reply times exist in the field **on contact and help pages** (HalenHardy's named after-hours people; McMaster's "seconds and minutes"). None was seen beside the product or the ask. On a phone, the header contact mostly disappears.
5. The best field photography shows **the place and the weather** (HalenHardy).
6. Reordering is **an item number plus a quantity** (Uline). Order status and invoices live with the account (McMaster). Neither needs a cart on our site.

---

## B. Best work outside the field, layer by layer (mechanism only)

### B1. Ground and ink (light and dark, accent use, liquid colours)

- **Hilti** (o01, o21). *Measured:* white ground, grey body ink (rgb 82 79 83), and one red (rgb 210 5 30). The red marks the logo, the product title, the primary buttons, the top bar, the active tab, the product-class dots and the help icons. **It never colours body text.** The accent marks what to act on and what belongs to the brand.
- **MDN** (o10). *Measured:* the page follows the phone's light or dark setting. Body ink flips from black to white. Tables, code and notes keep their roles in both.
- **Linear** (o16). A dark ground first, near-white ink, and colour kept for small status marks.
- **Carbon** (o06, o15). Colour, motion and icon rules are delivered as tokens. Its Themes page was not opened.
- **Liquid colours.** No outside site colours liquids as a system. The field's code (A1) and real liquid in photographs are the sources.
- *In the field (measured):* none of the 8 in-field pages probed changes in dark mode.
- **For us:**
  - One accent that means "act here" and is never body text.
  - Grey, white and yellow kept for liquid classes.
  - Oil and water get their own colours in drawings and film, never used as interface colour.
  - Light and dark built from one token file.
  - *Colour values are held for Ashrey's marks (BLINK).*

### B2. Type (B2B spec-heavy, and legibility for older readers)

- **GOV.UK type scale** (o09). Body text is 19 px on every screen size; small text is 16 px. Headings step down on phones (48→32, 36→27, 24→21). Every line height is a multiple of 5 px, and sizes are set in rem, so zoom works.
- **NHS** (o20). *Measured:* body 16 px / 24 px, 32 px headings, and a plain one-sentence summary under each title.
- **Hilti spec table** (o01).
  - Label on the left, value on the right.
  - The method sits beside the value ("VOC Content Method: SCAQMD rule 1168").
  - The cure-time footnote condition ("at 75 °F/24 °C, 50% relative humidity") appears in the page text *(text)*. *Measured* body size: 15 px.
- **Carbon / IBM Plex** (o06, o15). *Measured:* body 20 px / 28 px. Icon sizes are tied to text sizes.
- *In the field (measured body size):* Uline 13, FyterTech [customer] 14, ENPAC 14, McMaster 16, SpillTech [customer] 16, HalenHardy 16, UltraTech 18, Sellars 20.
- **Not read outside:** typefaces and numerals. **Tabular figures in spec tables is a Blink candidate with no outside source.**
- **For us:**
  - Body 19–20 px, labels 16 px or more, rem units, and line heights on a fixed step.
  - A condition footnote on any number that needs one.
  - The open walk's Atkinson + Barlow pairing as a candidate.

### B3. Photography

- **Festool** (o05). The hero is a tool **in real use on a real site**: a person carrying a track saw and guide rail across a scaffold, sky behind. The text panel sits on a solid dark block beside the photo, never over busy detail.
- **Henkel Adhesive Technologies** (o11). A macro at the moment of use: a gloved hand, a threaded part, shallow depth of field.
- **Kvadrat** (o04). The textile fills the frame. Technical filters (flammability, acoustic, quick ship) sit beside the pictures *(text)*. The consent panel stays on this capture.
- **In the field:** HalenHardy for place and weather. The old store's oil pour and fold-over for proof at product scale (INHABIT keep 1 and 7).
- **For us**, three kinds of photograph:
  - (a) **Proof:** liquid on the mat.
  - (b) **Place:** the mat at work, in weather where weather is the claim.
  - (c) **Material:** a macro of the fibre and layers.
  - Text never sits over busy detail, and nothing is burned in (P13).
  - *Feasibility:* the May 2025 library is studio and detail work. Place shots, such as W-281 in rain, need the shoot that is briefed after the score (recwWqIbT7btEtCuu).

### B4. Film (short product film, silent with captions)

- **GORE-TEX** (o18). *Measured:* six muted loops of 4 to 6 seconds; autoplay, playsinline, no controls, **no caption tracks**. They **kept playing with reduced motion on** (*measured*; `probes/reduced-motion-probe.txt`).
- **Vitsœ** (o13). *Measured:*
  - Muted loops of 8 to 25 seconds, one playing at a time, each showing one act.
  - A long film (197 seconds) that is opt-in, with controls.
  - The playing loop did not stop under reduced motion.
- **DeWalt** (o12). Its home hero carousel has **a visible pause button**.
- **Apple** (o14). Muted, playsinline clips tied to the scroll. None played at my capture point, so nothing is concluded.
- **In the field:** HalenHardy's 13-second film, with controls. In-field motion in general was **not examined**; only static captures were taken.
- **For us:**
  - Silent loops of 4 to 8 seconds, one act each.
  - The caption is page text.
  - Paused, with a poster still, under reduced motion.
  - A visible play/pause control, as DeWalt has. Both film benchmarks fail this floor.
  - Longer film is opt-in, with controls.

### B5. Illustration and drawn explanation

- **Bartosz Ciechanowski, "Bicycle"** (o08).
  - Each idea gets **one manipulable drawing**: the prose sets up a question, then a slider applies a force.
  - The same figure returns with one thing changed.
  - A colour in the drawing matches the coloured word in the text.
- **GORE-TEX** (o18). An exploded layer stack with droplets (v1's screenshot 12). Each property section **ends in its test** ("over 28,000 mm water column", "ISO standards"; *(text)*).
- **In the field:** McMaster's drawn form tiles (f02). Uline uses a labelled render, not a drawing.
- **Not read:** illustration as a style (line weight, plan versus section).
- **For us:**
  - One drawn language for sections, plans and the product family.
  - A drawn colour equals the colour of the word that names it.
  - Every claim-making drawing ends in its number and conditions, or in "test method not on record yet".

### B6. Icons

- **Carbon icons** (o15 *(text)*). Artboards of 16, 20, 24 and 32 px. The icon takes its text's colour and passes 4.5:1. Interactive icons sit in 44 px targets.
- **Material icons** (o22 *(text)*). A 24 dp grid, a 20 dp live area and 2 dp padding. Keyline shapes keep weight even, and icons sit on whole pixels.
- **In the field:** HalenHardy's labelled line icons and McMaster's form tiles.
- **For us:**
  - One outline set on a 24 grid, always labelled, with icon colour equal to text colour.
  - Icons the open sets lack (oil, spill, pallet, roll, sock, track, clinic) are drawn on the same grid.

### B7. Motion language

- **Carbon motion** (o06). Two styles:
  - *Productive* motion for tasks; *expressive* motion "reserved for occasional, important moments".
  - Durations as tokens: fast 70 / 110 ms, moderate 150 / 240 ms, slow 400 / 700 ms. Micro-interactions run 90–120 ms.
  - Standard, entrance and exit easing. An exit speeds up because the departure is permanent.
- **Material 3** (o07). Named easing sets as tokens. The page notes the system is now superseded by springs, so we take the mechanism, not its values.
- **For us:**
  - Productive motion at 100–250 ms.
  - Expressive motion only for the liquid moments, played once when in view, with a still twin (the open shelf's IntersectionObserver recipe).
  - Durations and easings as tokens.

### B8. Signature moments

- **GORE-TEX** (o18). The scroll journey through the membrane, with the droplet on the fibre.
- **Vitsœ** (o13 *(text)*). **The planner**: a named personal designer, online, by phone or in shops, who "encourages you to buy less". The signature is a person.
- **Ciechanowski** (o08). The moment the slider moves and the drawing answers.
- **In the field:** HalenHardy's oil-holding proof photo.
- **Blink candidates:**
  - (a) the drop meets the mat;
  - (b) rain fades and oil stays, with a prediction first;
  - (c) Sid answers.

### B9. Components

| Component | Strongest seen | Mechanism to carry |
|---|---|---|
| **Spec table** | **Hilti** (o01): labelled rows, method beside value, condition footnote *(text)*, in-page tabs that act as anchors. **McMaster** (f18): attribute table plus glossary. **Uline** (f24 desktop): a comparison table per family | Label, then value with unit and size, then condition. A one-line glossary per attribute. On a phone, rows stack. McMaster's compliance rows (DFARS, REACH, RoHS) are **not** carried as marks; any compliance line needs "tested to" wording and a Facts row, and must pass P13 |
| **Documents list** | **Hilti** (o21 *(text)*): named document types, each PDF with language and size ("English [119.1 KB]"). **Thorlabs** (o19): Download All; compliance list *(text)*. FyterTech [customer, mechanism only]: a metric twin and translated SDS *(text)* | Type, language and size on every row. Download All. A metric twin. Translated SDS where we hold them. No form |
| **Filter / router** | **McMaster** (f02): form tiles, a liquid list, a bottom sheet with a live count. **Kvadrat** (o04): filters by technical property. **GOV.UK question pages** (o17): one question per page, large radios, a Back link | Two questions, large radios, a live answer of one or two mats with the reason; never a PDF hand-off |
| **Quote form** | GOV.UK question pages (o17). Warning: SpillTech's [customer] 14-field form with bundled consent (f21) | One column, few fields, why each is asked, no bundled consent (P15) |
| **Contact strip** | **Hilti** (o01): live chat with stated hours *(text)*. **HalenHardy Contact** (f51 *(text)*): hours plus named after-hours people. **Uline** (f47): open 24/7, with the top three questions answered. **Vitsœ** (o13): a named planner | Name, tap-to-call, email and reply day within a thumb on a phone (P5, P6). The field mostly loses its header phone at 390 |
| **Cross-reference** | **Sellars Power Match** (f36) | A part-number field on the quote form, answered by Sid; never a public lookup that names others |
| **Quick reorder** | **Uline Quick Order** (f45): model number + quantity rows, Add Rows, a paste page | Our version routes: W-number and quantity rows inside "Send a PO", with a file attachment (P10) |

### B10. Page patterns

- **Product:**
  - Hilti (o01): title, a one-line description, three key facts, then configurator, technical data, documents, features and related products, then "request a live product demo" and "start live chat".
  - HalenHardy (f28): a photo in place, labelled icons, film, downloads.
- **Industry:**
  - UltraTech Market Applications (f39): 14 industries.
  - DeWalt Trade Solutions (o12 *(text)*; the screenshots show only the hero): trade tiles leading to solutions.
  - HalenHardy Cleanup Plans (f31).
- **Buy to resell:**
  - Sellars Become a Distributor (f49): a short page, five reasons, "answer a few questions", and the next step named.
  - Sellars Samples (f48): samples framed as the distributor's sales tool.
  - UltraTech's Find and Become a Distributor, side by side (f15).
  - FyterTech's [customer, mechanism only] in-context private-label block (f34).
  - No outside (non-field) buy-to-resell page was read. Carhartt and Yeti were tried and both blocked.
- **For us:**
  - Every page runs answer → proof → person → next step.
  - Industry pages open on the spills in that place.
  - The private-label offer appears in context on industry and product-family pages.

### B11. House and brand

- **Henkel** (o11). The house page names its "five technology cluster brands: Loctite, Technomelt, Bonderite, Teroson and Aquence" *(text)*. The house carries the story; each brand carries the product.
- **Kvadrat** (o04-1440). A **house strip above the site's header**: kvadrat · kvadrat shade · kvadrat acoustics · KVADRAT/RAF SIMONS · kvadrat really. The house is the main site; each brand is one tap away in the same strip. The brands are set in the same type, so they read as one family.
- **In the field:**
  - Oil-Dri (f17) links out to each brand's own site.
  - **Sellars** (f37) puts **the brand as an eyebrow above each product name** ("TOOLBOX") and lists its brands in the footer (f48).
- **For us:**
  - Sorbents the house holds the site, the story, the person and the documents.
  - SupAbsorb Tech is the brand eyebrow on every product (Sellars).
  - If the house later shows its other doors (AKAS Tex, Wazoodle), Kvadrat's house strip is the mechanism.
  - The accent stays "act here", never "brand".

---

## C. First principles (each fact marked)

**[S]** means sourced. **[I]** means inferred, with what would source it.

### Who arrives and what they need first

| Reader (card) | Arrives needing | Device and eyes | Marks |
|---|---|---|---|
| **Shop / plant floor**: "keep my floor or yard dry and safe" | The right mat for this spill in this place, and one roll now | Phone on the floor [I]; desk at purchasing [I] | Job [S: Readers card; recognition-document]. 79 of 126 store order lines are a single roll [S: task-count]; that these buyers are floor buyers is [I] (task-count says so itself). Device [I]: the old store's Shopify device report would source it |
| **Private label**: "make it to our spec, under our name" | Formats, scale (roll → pallet → trailer), a named person, how fast they answer | Desk first, with colleagues [I] | [S: Kelly 1a26185a2dafe553, Saltex 1a015d80a5811643, DJ Direct 1a1f5fc776ac39dd; the 27-day quote, recognition-document]. Device [I] |
| **Distributor**: "add your mats to our distribution line" | Spec sheets, SDS and images without a call; part-number matching; terms | Desk, building a catalogue [I] | Tasks #5 (11%), #7 (10%), #8 (7%) [S: task-count]. Device [I] |
| **Clinic**: "catch fluids on a clinical floor" | W-401's own facts; a sheet purchasing can open | Unknown | No clinic thread in 2024–26 [S: task-count; design brief]. Device [I] |
| **Don't know what to buy**: "I have a spill and I don't know what to buy" | One plain answer and where to buy | Phone [I] | [S: 1a0ba6a70ac904ad]; about 6% of threads [S: task-count]. Device [I] |
| **Reorderer** (cuts across cards): place an order or PO; check an order | A PO route and an order lookup | Desk or phone [I] | Tasks #4 (12%) and #6 (11%) [S: task-count]; 15 repeat buyers, 33 repeat orders [S: task-count] |

### What a buyer must see to trust a maker and act

1. **A price, or the fastest route to one.** 43 of 81 threads [S: task-count]. The no-price sites route through a login, a quote, a distributor or contact [S: A4].
2. **Freight, delivered cost, shipping abroad.** 22% and 16% of threads [S: task-count]. In the field: Uline links "Estimate Shipping" from its Contact page; McMaster states that carriers handle duties and that Canadian deliveries include customs clearance; Sellars' item shows "SHIPPING: REQUIRED" [S: f47, f44, f37 *(text)*]. No freight figure was seen on any product page opened [S, scoped]. No cart was opened [stated].
3. **A number with its unit, its size and its test.** Size yes, test no, on the pages opened [S: A2].
4. **Open documents** [S: A3]. Task #8, 7% [S].
5. **A person who answers, and when.** "Is your company still operational?" [S: 19d30bd61253de7f]. The field names people and reply times on contact and help pages, not beside the product or the ask [S: A5]. Ours is ruled at one business day, with the price inside the reply [S: recognition-document; Ashrey's answer, 15 Dec].
6. **Older eyes** [I]. The floors require 19 px or more, 44 px targets and 4.5:1 regardless [S: floors; P17]. In-field body text is 13–20 px, and most controls are under 44 px [S: measured].
7. **Phones** [I]. The only device fact on record is Ashrey's iPhone on iOS 18 [S: design brief]. Nothing depends on scroll-driven CSS [S: open shelf].
8. **Reorder and order status.** 23% of threads [S: task-count]. In the field this means a model-number grid (Uline) or a PO by email, with status in the account (McMaster) [S: A9].

### Corrections to v1 (kept from v2)

- At 390 px with an iPhone browser, McMaster serves a reflowing phone layout (*measured*: scroll width 390 on f01, f02, f18). v1's finding that it does not reflow was the cloud browser being served desktop.
- Thorlabs' compliance rows are evidenced in text (o19), not in the screenshot.
- O4: device and age are marked [I].

---

## D. The gate benchmarks

Ruled: no factory customers (FyterTech, SpillTech, Brady). McMaster is pending Ashrey's answer, with Uline as the alternate.

### Benchmark 1: Sellars, item 22851 and Power Match

- https://sellars.com/products/absorbents-and-spill-control/absorbents/eversoak-universal-sorbents-heavy-duty-pad/
- https://sellars.com/power-match/

**Why:** it is a US maker of sorbents that **shows no open price**, as we will not. Its route to price is a login, and it builds its site around distributors (samples as their sales tool, a short distributor path, a cross-reference tool). It is the fairest maker-to-maker comparison among non-customers.

**What it does better than the old store** (INHABIT):
- A one-tap Sales Sheet PDF on the item. The old store has no spec sheet or SDS at all.
- Power Match takes the part number a buyer uses now (task #7). The old store has no cross-reference.
- Product Samples framed for distributors, and a Become a Distributor page that names the next step. The old store has no distributor or private-label path, and tells buyers to skip resellers.
- The brand as an eyebrow above the product name (TOOLBOX). The old store blurs house and brand.
- Body text at 20 px (*measured*). The old store's text is small.
- A phone layout that reflows (f26, f37).
- Rows for origin, recycled content, units per case and UPC. The old store's spec tables have a single capacity with no size.

**Where we must beat it:**
- Its price sits behind a login; ours is one tap to Wazoodle.
- No person is named and no reply time beside the product or the ask; its contact form promises a reply within 24 hours (f50 screenshot).
- 30 of 87 controls are under 44 px (*measured*).
- A consent bar covers the lower part of the phone screen (f26).
- Capacity is "up to 24 gallons per case", with no test.
- A studio pad on white says nothing about the job.
- No private-label offer.

### Benchmark 2: McMaster-Carr sorbents, category to item (pending Ashrey: approached account)

- https://www.mcmaster.com/products/sorbents/
- https://www.mcmaster.com/7193T83/

**Why:** it sets distributors' and plant buyers' expectations for choosing a sorbent. It is the field's most exact product line (liquid, size and capacity in one name) and its best liquid-and-form filter, and on a phone it reflows into a bottom-sheet filter.

**What it does better than the old store:**
- A router by liquid and form. The old store's menu is product names, and its industry tiles are dead.
- Capacity with size in every line. The old store shows 21 gal with no roll size.
- Many items comparable on one screen. The old store shows one card per phone screen.
- Origin and compliance as table rows. The old store burns claims and badges into photos.
- ORDER and ORDER HISTORY in the header; orders by web, email, phone or CXML; an optional account with invoices and tracking. The old store has no PO or reorder route beyond its cart.
- A stated response speed on its Help page ("answered in seconds … email in minutes"). The old store says "as soon as possible".

**Where we must beat it:**
- It routes by liquid only, never by place.
- No documents on the item page.
- No person is named.
- No `tel:` link on the item page; all 14 controls are under 44 px; its ADD button is 29 px (*measured*).
- Its desktop showed a log-in panel to the automated browser.

### Alternate Benchmark 2, if Ashrey rules approached accounts out: Uline, Universal Sorbents family page and Quick Order

- https://www.uline.com/BL_7009/Universal-Sorbents
- https://www.uline.com/Ordering/QuickOrder

**Why:** it is an industrial distributor with no tie to us. It shows how a large catalogue lets a buyer compare a whole sorbent family and reorder by number.

**What it does better than the old store:**
- A liquid-family router: Universal, Oil Only, Hazmat, Hi-Vis (f14 desktop).
- One comparison table per family: size, capacity per carton, quantity per carton, all on one desktop screen (f24). Families become accordions on a phone.
- Quick Order by model number, with Add Rows and a paste page (f45). This is the reorder path the old store lacks (P10).
- A 24/7 Help Center with phone, chat and email. A Contact page that answers minimum order, pricing and returns first, and links Estimate Shipping and Establish Terms (f46, f47).
- Phone, account and cart icons in the phone header (f24-390).

**Where we must beat it:**
- Body text at 13 px, and all 33 controls on the phone page under 44 px (*measured*).
- Capacity is per carton, not per item, and has no test.
- A labelled render, not an explanation.
- Prices on the page (we route to Wazoodle).
- No person named.
- The automated phone browser met an Akamai interstitial on the search page (f14-390).
- "Enlarge & Video" was not examined.

### Reference for photography and film: HalenHardy, item SPL007

https://www.halenhardy.com/shop/product/husky-rug-smoosh-pack/

Not a customer. It has the field's best photographs of place and weather, the oil-holding proof photo, a 13-second film with controls, open downloads, and a situation router (f10). Its Contact page names people for after hours (f51). Weak points: prices on the page, no captions, no phone in its phone header (f28-390), and 33 of 55 controls under 44 px.

### Reference for drawn explanation: GORE-TEX membrane

https://www.gore-tex.com/technology/membrane

Exploded layers, the droplet, and each property ending in its test. Two warnings to beat: its loops ignore reduced motion (*measured*), and its first screen carries no logistics.

---

## Mechanisms most worth carrying into Blink

Each is tied to a reader card or task-count line and a brief test. All are candidates, not decisions.

1. **Two-question router: what spilled and where.** It answers with one or two mats and a reason, in the buyer's words and the field's liquid terms. (None of the 9 routes by spill and place together. Sources: McMaster, HalenHardy, UltraTech; UltraTech's PDF hand-off is the warning.) *Ties:* don't-know and floor cards; task #9 (7%); P2, P14.
2. **"See price and buy on Wazoodle" as the one main action, with the size in the product name.** (McMaster and Uline put the size in the line. The no-price sites route through a login, a quote or a distributor.) *Ties:* task #1 (53%); P1, P16.
3. **Spec block: label, value with unit and size, condition footnote, and a one-line glossary.** (Hilti, McMaster.) Compliance rows are not carried as marks. *Ties:* clinic and distributor cards; task #8; P3, P13, P20.
4. **Open documents list: type, language and size on each row, Download All, a metric twin, and translated SDS where held.** (Hilti, Thorlabs; FyterTech [customer] for mechanism.) This is a **documents** mechanism; overseas readers get readable sheets. *Ties:* distributor card; task #8 (7%); P4. Shipping abroad (#3) is mechanism 8's.
5. **The person on every page and beside every ask: Sid named, tap-to-call, email and the reply day, in a strip reachable without scrolling back on a phone.** (Field: people and reply times only on contact and help pages, and the header phone disappears at 390. Sources: HalenHardy Contact, McMaster Help, Vitsœ's planner, Hilti's stated hours.) *Ties:* all cards; the FAHRT and Saltex threads; P5, P6.
6. **Private-label offer in context: one line plus a one-tap link to Private label on every industry page and product-family group.** (FyterTech [customer, mechanism only].) *Ties:* private-label card; tasks #14 and #15 (5% each); the recognition document's steady volume. **Proposed test, P7b:** a build check lists every industry page and Products family group and fails if any lacks the private-label line and its link. Otherwise it is judged at the gate.
7. **Part-number field answered by a person.** (Sellars Power Match. Never a public lookup.) *Ties:* distributor card; task #7 (10%); P7; ruling reccJ5scSe43Hwzb5.
8. **Freight and shipping abroad said where the buyer decides.** Wazoodle checkout for single rolls; freight in the reply for pallets and trailers; "we ship outside the US" plus a country field. (Uline's Estimate Shipping link and McMaster's stated duties practice.) *Ties:* tasks #2 (22%) and #3 (16%); P8, P9.
9. **Three photographs, each with one job: proof, place and material.** (HalenHardy, Festool, Henkel, Kvadrat; the old store's pour.) Place shots wait for the shoot briefed after the score. *Ties:* floor card; P19, P13.
10. **Silent loops of 4 to 8 seconds, one act each.** Caption as page text, a poster still under reduced motion, a visible play/pause. (Gore-Tex and Vitsœ for the form, both failing the floor; DeWalt's pause.) *Ties:* don't-know card; P12, P17.
11. **One drawn language for sections, plans and the family.** Drawn colour equals the word's colour, and every drawing ends in its number. (Ciechanowski, Gore-Tex. None seen on the 9 in-field sites.) *Ties:* clinic and floor cards; P12.
12. **Liquid colour code kept for liquid classes, one separate "act here" accent, light and dark from one token file.** (ENPAC, McMaster, Hilti, MDN.) *Ties:* P18, the colour distance from wazoodle.com, and P17. Recognition of the field's liquid code by the distributor card.
13. **Productive motion at 100–250 ms; expressive motion only for the liquid moments, played once with a still twin.** (Carbon, Material 3, the open shelf.) *Ties:* P12, P17.
14. **SupAbsorb Tech as the brand eyebrow on every product; Sorbents the house; a house strip if the other family doors ever show.** (Sellars, Henkel, Kvadrat.) *Ties:* distributor card; P18.
15. **Body 19–20 px, labels 16 px or more, line heights on a step, rem units, 44 px targets.** (GOV.UK, Carbon.) *Ties:* all cards; P17.
16. **"Send a PO" as a first-class route: email or the quote form with a file, plus W-number and quantity rows for a reorder.** (Uline Quick Order; McMaster orders by email, phone and CXML.) *Ties:* the reorderer; task #4 (12%); P10 (two taps).
17. **"Check an order" routed in two taps: the Wazoodle order lookup for single rolls, Sid for pallets, trailers and POs.** Minimum order, how a price comes, changing an order and terms answered on the contact strip's page. (McMaster: status with the account; Uline: top questions on the Contact page.) *Ties:* task #6 (11%); P10.

---

## Step report (design-plan step 2)

- **Done:**
  - 9 in-field sites read over 42 captures, including order, help and contact paths.
  - 11 layers read outside, each with at least two opened examples. House and brand now has Henkel and Kvadrat.
  - First principles with every fact marked.
  - Benchmarks re-ruled under the customer rule: Sellars; McMaster pending, with Uline written as the alternate; HalenHardy for photography and film; GORE-TEX for drawn explanation.
  - 17 mechanisms, each tied to a card or task line and a test. Mechanism 6 now has a proposed test.
  - Text captures and probe outputs saved with the screenshots.
- **Skipped, and why:**
  - New Pig, Grainger, MSC and Global Industrial blocked automated access. This is held as a gap; a real iPhone or a catalogue PDF is the route.
  - Brady is a customer and not read, by rule.
  - FyterTech's Logistics tab, HalenHardy's closed spec panels, Uline's video and every PDF were not opened.
  - No cart was opened, so freight figures stay unknown.
  - No outside private-label or buy-to-resell page was read; Carhartt and Yeti both blocked.
  - Typefaces and numerals were not read outside; tabular figures stay a candidate.
  - The old store's device split is still not on record. The Shopify connector could source it, if that store is on it.
- **Checked by:** second read `checks/openwide-v2-second-read.md` (1 block, 6 fix, 5 minor). All are addressed below. A short re-check of this version by the reader is recommended before Blink.
- **Next:** Ashrey's answer on McMaster; then Blink (step 3).

---

## Screenshot index (`open-walk/openwide2/`, each as `-390.png` and `-1440.png`; text captures in `text/` under the same names)

**In the field** (the customer sites are marked "cust.")
- **McMaster:**
  - f01 Safety Equipment / Sorbents parent page (the Sorbents tile reads 141; the sheet reads 344).
  - f02 sorbent rugs (form tiles, colour chips, bottom sheet).
  - f18 item 7193T83 (desktop: log-in panel).
  - f42 Order (log-in panel).
  - f43 Help.
  - f44 International Orders.
- **SpillTech** (cust.): f05 families · f19 Commander filters · f21 distributor form (desktop: consent panel).
- **FyterTech** (cust.):
  - f08 rag rugs (desktop: consent panel).
  - f09 medical (phone: consent panel).
  - f22 item TR-90.
  - f23 MSDS library (desktop: consent panel).
  - f32 item, Resources tab (the documents are in `text/`).
  - f34 private-label block.
  - f41 home.
- **HalenHardy:**
  - f10 oil category by situation.
  - f28 item SPL007.
  - f31 Cleanup Plans.
  - f33 downloads and the proof photo.
  - f40 home.
  - f51 Contact Sales.
  - f52 My account.
- **Uline:**
  - f14 search (desktop only; the phone capture is an Akamai interstitial; desktop: consent panel).
  - f24 Universal Sorbents (desktop: comparison table).
  - f35 the same page, top.
  - f45 Quick Order.
  - f46 Help Center.
  - f47 Contact.
- **Sellars:**
  - f26 absorbents (consent panel on both captures).
  - f36 Power Match.
  - f37 item 22851.
  - f48 Samples.
  - f49 Become a Distributor.
  - f50 Contact (only the footer rendered).
- **UltraTech:** f15 home · f29 Help Me Choose · f38 Path · f39 Market Applications.
- **ENPAC:** f16 home · f30 rolls.
- **Oil-Dri:** f17 home (consent panel).

**Outside**
- **Hilti:**
  - o01 product.
  - o21 product (the screenshot shows the Configurator; the technical data and documents are in `text/`).
  - o02 home (desktop: consent panel).
  - o03 trades (desktop: consent panel).
- **Kvadrat:** o04 (consent panel; the 1440 capture shows the house strip).
- **Photography:** o05 Festool · o11 Henkel.
- **Motion and type:** o06 Carbon motion · o07 Material 3 · o09 GOV.UK type scale.
- **Ground and ink:** o10 MDN · o16 Linear.
- **Industry pattern and film control:** o12 DeWalt (hero and pause button; the trade tiles are in `text/`).
- **Signature, film and drawing:** o08 Ciechanowski · o13 Vitsœ · o14 Apple · o18 GORE-TEX.
- **Icons:** o15 Carbon icons · o22 Material icons.
- **Components:** o17 GOV.UK question pages · o19 Thorlabs · o20 NHS.

**Text captures without a screenshot:** f03 Brady, f04 New Pig, f11 and f27 Grainger, f12 MSC, f13 Global Industrial (all blocked); f06 and f20, SpillTech's distributor tools (a log-in page; customer); f07 Sellars' old domain (a 522 time-out). `test-mcm-*` was renamed to f02 before saving, so there is no such file.

**Tools:** `open-walk/tools/ow2.py` (capture), `openwide2/probes/` (the probe scripts and their outputs).

---

## Fixes applied (to `checks/openwide-v2-second-read.md`)

**Block**
- **B-1, the customer rule.**
  - FyterTech is removed as a benchmark.
  - FyterTech and SpillTech are marked "[customer, mechanism only]" throughout and taken out of every comparison list.
  - The A heading note is corrected.
  - Brady is relabelled "customer, not read by rule".
  - The benchmarks are re-ruled: Sellars; McMaster pending, with the Uline alternate written up in full; HalenHardy for photography and film; GORE-TEX for drawn explanation.
  - Mechanisms 2, 4 and 6 are re-sourced or marked as resting on a customer for mechanism only.

**Fix before score**
- **S-1.** Kvadrat's house strip added as the second outside house-and-brand example, checked on o04-1440.
- **S-2, over-reaches (section 6):**
  - "Nobody routes by place" now reads "none routes by spill and place together".
  - The Wazoodle route is "shortest among the five no-price sites".
  - The test-method claim is scoped to the pages opened.
  - Freight is no longer marked [S] on nothing: Uline's Estimate Shipping, McMaster's duties practice and Sellars' "SHIPPING: REQUIRED" are recorded, and "no cart opened" is stated.
  - Field motion is "not examined".
  - The person and reply-time claim is corrected. The field does have them on contact and help pages (HalenHardy's named after-hours people, McMaster's response speed, Uline's 24/7).
  - Every "none" claim is scoped to the 9 sites and pages opened.
- **S-3, evidence and unsupported statements (section 5):**
  - The 146 text captures are copied to `openwide2/text/`, and the three probe scripts and outputs to `openwide2/probes/` (the reduced-motion probe was re-run and saved).
  - McMaster's Sorbents count is 141 (344 is the parent sheet count).
  - The Uline picture is called a product render.
  - f14-390 is recorded as an Akamai interstitial.
  - Phone and email in the header hold at 1440 only, with 390 described.
  - ENPAC's quote button is scoped to the home best-sellers; the rolls page uses LEARN MORE.
  - FyterTech's four-icon band is described as statements.
  - o21 is indexed as the Configurator, with documents in text.
  - Hilti's hours, DeWalt's tiles and Thorlabs' compliance rows are marked *(text)*.
  - Festool is described as what o05 shows.
  - The method paragraph now lists the pages where consent panels remain.
- **S-4.** Sellars' Samples and Become a Distributor pages were opened and read (f48, f49). No outside buy-to-resell page could be read (Carhartt and Yeti blocked), and this is stated.
- **S-5.** Tabular figures are dropped to a Blink candidate with no outside source. Typefaces and numerals are stated as not read.
- **S-6.** Order, PO, reorder and status paths were read on McMaster, Uline, Sellars and HalenHardy (A9; f42–f47, f51, f52). Mechanisms 16 and 17 were added for tasks #4 and #6 and test P10.
  - Mechanism 6 has a proposed test, P7b.
  - Mechanism 12 is tied to P18.
  - Mechanism 4's stretch is removed: translated SDS meet a documents need; shipping abroad is mechanism 8's.
  - Mechanism 9 notes that place shots wait for the shoot.

**Minor**
- **M1.** The consent panels left on the captures are disclosed in the method paragraph and the index.
- **M2.** Festool corrected.
- **M3.** "Only" dropped from the Hilti accent; the red's full use is listed, and the claim is kept for body text.
- **M4.** New Pig and Grainger recorded as a held gap with the route to read them.
- **M5.** Hilti's prices, "Best price" and promo codes are not carried. DeWalt's carousel pause button is added to the film layer and mechanism 10.
