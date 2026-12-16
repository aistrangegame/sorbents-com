# INHABIT (v2): superabsorbentmats.com walked as its five readers
design-emergence, The full pass, step 1 (Inhabit). Walked 15 Dec 2026. Replaces INHABIT-v1.md (kept beside it). Fixes F1-F4 and M1-M2 of `checks/inhabit-openwide-second-read.md` (section 8).
Brief: recognition-document.md, map.md, the five reader cards (Sorbents base appaBpalKILJViAqr, table tblJKxB68bhIjg2vO; the base has no skills, so none were read), checks/task-count.md.

**Phone width used: 390 x 844 CSS px, device scale 3, WebKit with iPhone 13 emulation** (Playwright). v1 used 500 px; every v1 "tight at 500" item has been re-read at 390 here. One file is wider: 32-agents.md-full-390.jpg is 2940 px wide because agents.md is a plain-text file laid out wide; every other `-390` file is 1170 px (390 x 3). Desktop: Chromium 1440 x 900 (device scale 1), top-of-page shots for the 27 core URLs (home, 8 collections, 13 products, 5 pages).
Limits of the method: this is emulation on a cloud machine, not a real iPhone on a mobile network. Core Web Vitals, real Safari scroll behaviour and font rendering on device are not measured (U).
Public pages only. Nothing was submitted, signed in or bought, no account was made, nothing was added to the cart in the 15 Dec walk (the cart was only opened, empty). The 16 Dec cart walk (section 12) did add items, by Ashrey's approval, and emptied them again. The quote form was opened and closed without sending. No customer contact details are copied here; the one company phone, fax and street address printed in the live footer are not repeated.
Marks used on every fact: **O** observed (screenshot file named, or page text read from the live DOM and saved in `inhabit2/meta-*.json`, with the screenshot beside it); **I** inferred (reason given); **U** unknown (what would settle it); **L** left behind (true of the old site, ruled out of the new one).
Screenshots: `/home/claude/sorbents/open-walk/inhabit2/` (286 images, 9 data files and 87 saved page-text files; section 10). File names are quoted without the folder.

---

## 1. The mechanism (one sentence)

**superabsorbentmats.com is a Shopify roll-by-roll storefront that sorts by product name and lets a card pay, where the nearest neighbour it is not is McMaster-Carr's sorbent-rug category, which sorts by spill, form, width and capacity and shows the numbers before it shows a button.**
*Marks:* the old-site half is **O** (P1-shop-01-menu-open sorts by product name; every product page has Add to cart). The McMaster half is **I**: it comes from the earlier second read (`checks/inhabit-openwide-second-read.md`, which fetched mcmaster.com/products/sorbent-rugs/ and listed its filters: use, form, width, length, capacity, material, colour, compliance); I did not open McMaster this walk and its phone behaviour is unchecked.

---

## 2. Coverage: what was walked

**86 URLs walked at 390 (86 top-of-page shots, 85 full-page: the products.json feed has no full-page capture), 27 of them also at 1440. Group counts add to 86 (1+8+13+5+2+47+7+3).** 100% of the sitemap's HTML pages. Sources of the list: `/sitemap.xml` and its six child sitemaps (agentic discovery, products, pages, collections, blogs, articles), `/products.json`, the menu, the footer, the Contact tabs, the FAQ, the policies.

| Group | URLs | Walked | Files (prefix NN, then `-top-390.jpg`, `-full-390.jpg`, `-1440.jpg` where wide) |
|---|---|---|---|
| Home | 1 | 1 | 01-home |
| Collections (sitemap) | 8 | 8 | 02 frontpage, 03 anti-slip-mats, 04 oil-absorbing-mats, 05 buy-in-bulk, 06 fine-fiber, 07 stickyback-adhesive, 08 natural-sorbents, 09 universal-absorbents |
| Products (products.json) | 13 | 13 | 10 railroad-mat-track-rug (W-281), 11 spill-matting-w-barrier (W-282), 12 ragrug (W-278), 13 sticky-back (W-280), 14 BSM bulk, 15 Rag Rug bulk, 16 Ultra HD bulk, 17 StickyBack bulk, 18 W-401, 19 W-393 rolls, 20 W-393 pads, 21 socks, 22 corn cob |
| Pages | 5 | 5 | 23 about-us, 24 faq, 25 contact-us, 26 thank-you, 27 t8-sorbents-mats-finder-design |
| Blog index | 2 | 2 (page 1 and 2 of 6; pages 3-6 not walked, see 8) | 28, 29 |
| Articles | 47 | 47 | 40 to 86 |
| Functional | 7 | 7 | 30 cart (empty), 31 search "garage", 32 agents.md, 33 refund-policy, 34 shipping-policy, 35 privacy-policy (iubenda link in footer, the page on this site was walked), 36 terms-of-service |
| Feed and error | 3 | 3 | 37 policies/contact-information (404), 38 products.json (no screenshot of value, text read), 39 a made-up URL (404) |
| **Total** | **86** | **86** | plus reader-path shots P0-P5 and extras X1-X7 (section 6) |

Not reached: none returned an error except the two deliberate 404 probes. Not walked: blog index pages 3 to 6 (the 47 articles themselves, which they list, were all walked), the third-party iubenda privacy and cookie pages (off-site), the `/.well-known/ucp` and `/api/ucp/mcp` endpoints named in agents.md (machine endpoints, not pages), (the cart with items in it was walked on 16 Dec: section 12).

---

## 3. Facts of the old site, with conditions

### 3.1 Size and structure
| Fact | Mark | File / condition |
|---|---|---|
| Platform Shopify (Empire-style theme, "Powered by Shopify", Shop Pay instalments line on every product page, Klaviyo newsletter, Elfsight FAQ widget, Google Maps embed, a quote app) | O | page text and DOM; footer in X3-home-footer-readable.jpg |
| 13 products live in products.json; 9 by-the-roll listings, 4 "Buy in BULK" listings (StickyBack, Ultra HD, Rag Rug, BSM) | O | 38-products.json-top-390.jpg; the feed read directly |
| The July 2026 list for the new site has products the old store lacks (W-428, W-490, W-713, W-618, W-445, W-446, W-649) | O for "not in the feed"; the July list is v1's source (carried) | products.json |
| 8 collections; the "frontpage" collection holds one product (Ultra HD W-281) | O | 02-collections_frontpage-top-390.jpg |
| W-401 sits in four collections at once: Oil Absorbing, Anti-Slip, StickyBack adhesive, Universal; there is no healthcare collection | O (collection page text lists the W-401 card; the Oil Absorbing card is in the full-page shot, not in P4-clinic-04, which shows only that collection's text block and filter bar) | `text/collections_oil-absorbing-mats.txt`, `-anti-slip-mats.txt`, `-stickyback-adhesive-absorbent-mats.txt`, `-universal-absorbents.txt`; 04-collections_oil-absorbing-mats-full-390.jpg; 03-collections_anti-slip-mats-full-390.jpg |
| Blog "News": 47 articles in the sitemap (v1 said 48), dated 10 Oct 2023 to 1 Nov 2025 (all 47 dates read); nothing newer, so 13 months silent on 15 Dec 2026 | O | 28-blogs_news-top-390.jpg; dates read from article pages 40-86 |
| 5 pages in sitemap (About, FAQ, Contact, Thank you, a draft finder); `/agents.md` is also listed in the sitemap | O | 23-27, 32 |
| Total indexable URLs: 76 (home + 8 collections + 13 products + 5 pages + blog index + 47 articles + agents.md) | O | sitemap child files, `inhabit2/sitemap-urls.json` |
| Top bar on every page: ten links to sister sites in **four rows** (3 + 3 + 2 + 2) on a phone, about 89 px tall by the DOM (the fix check read the visible bar as about 99 px, the point where the logo header starts); the logo header starts about 99 px down the page | O | 01-home-top-390.jpg (and every other top shot); heights measured in the DOM, `fix-measure.json` |
| Chip on every page: "Made in USA" with a lock icon, and "Never Slip on a Spill Again!" | O | 01-home-top-390.jpg |
| 404 page is the theme's plain "page not found" with one "Continue Shopping" link | O | X6-404-page.jpg |

### 3.2 Menu (phone)
| Fact | Mark | File |
|---|---|---|
| Hamburger opens a drawer: Login, then Oil Absorbent (group), BSM, RagRug, StickyBack/AntiSlip (group), UltraHD Barrier, Universal Absorbent (group), BULK Buy, Natural Sorbent (group), then About Us, FAQ, Blog, Contact Us, email and social icons | O | P1-shop-01-menu-open.jpg, P4-clinic-02-menu-stickyback-antislip-expanded.jpg |
| Oil Absorbent group lists Rag Rugs, Spill Matting Barriers, Ultra HD Barrier Mats, Universal Absorbent Pads, Universal Absorbent Rolls. The same mat appears twice (BSM and Spill Matting Barriers both go to W-282; RagRug and Rag Rugs both to W-278; UltraHD Barrier and Ultra HD Barrier Mats both to W-281) | O | X5-menu-all-groups-top.jpg; link targets read from the DOM |
| StickyBack/AntiSlip group lists three items: StickyBack Anti-Slip Absorbent Mats, StickyBack Leakproof Universal Absorbent Mats (W-401), StickyBack Buy in BULK. W-401 is the only clinic-relevant item and its menu label says nothing about healthcare, surgery or clinics | O | P4-clinic-02-menu-stickyback-antislip-expanded.jpg |
| Natural Sorbent group: Bio-Based Sorbent Socks, Biodegradable Corn Cob Sorbents | O | X5-menu-all-groups-mid.jpg |
| No entry for industry, spill type, "buy to resell", quote, sample, private label, spec sheets, downloads | O | all of the above |
| Menu controls: the drawer's expand chevrons are **36 x 36 CSS px, under the 44 px target floor** (measured on all four, `fix-measure.json`; about 108 px square in P4-clinic-02 at scale 3); the bell sits over the lower menu rows | O | P4-clinic-02 (bell covers "Blog" and "Contact Us" rows) |

### 3.3 Home
| Fact | Mark | File |
|---|---|---|
| Hero: railroad-workshop photo, "Absorbent Mats for Spills", one button to the oil collection | O | 01-home-top-390.jpg |
| Four icon claims, including "Made in North America" | O | 01-home-full-390.jpg; text in meta-1.json |
| Four mat cards (StickyBack, Rag Rug, Rail Road, Barrier Spill) on material close-ups; the StickyBack card carries the theme's placeholder sentence ("Use this section to welcome customers to your store...") | O | 01-home-full-390.jpg |
| Four "Why SupAbsorb Tech?" colour blocks (green, brown, brown, green) with no link and no image; each holds a heading and a paragraph (Green Manufacturing, Affordable Pricing, Superior Made Quality, One Stop Shop) | O | text read from the DOM (`text/home.txt`, meta-1.json); seen with text in Y1-home-why-block-1 to -4-scrolled-into-view.jpg; DOM: `promo-block--placeholder`, zero links |
| **In a full-page capture the Why blocks 2 to 4 render empty** (flat brown and green rectangles); the text appears once each block is scrolled into view. A reader scrolling sees it; a reader who jumps, a print view or a slow phone may see blank blocks | O for the empty render; I for what a real phone shows (probably a reveal on scroll; not tested on device) | 01-home-full-390.jpg (blank) vs Y1-home-why-block-2-scrolled-into-view.jpg (text); Y1-home-why-block-1-just-arrived-300ms.jpg |
| The "Affordable Pricing" block is white text on brown (158,105,63): contrast **4.62:1** sampled from the pixels, passing 4.5:1 by a hair. v1's "low contrast, tan on brown" came from a shot taken under the pop-up's grey shade and is withdrawn. Its text fits the block at 390 (last line "rugs." is inside the frame); the clip v1 saw at 500 was not reproduced | O (measured) | Y1-home-why-block-2-scrolled-into-view.jpg; P1-shop-02-home-scrolled-popup-check.jpg (the shaded shot) |
| "Our Products Are Used In": Supermarkets, Industrial, Rail Road. Three photo tiles that look like cards; DOM shows zero links in each | O | 01-home-full-390.jpg; DOM check run this walk (`a:0` on all three) |
| "Experts in Fabric Technology / Highest Quality Standards / Wide Range of Industries / Low Cost Long Term Solutions" icon row | O | 01-home-full-390.jpg |
| Home is about 5,700 px tall at 390 | O | meta-1.json |

### 3.4 Pop-up, teaser and bell (the overlays)
| Fact | Mark | File |
|---|---|---|
| A bell button with a red "1" is pinned bottom-left on every page, from first paint | O | P0-home-first-screen-teaser-bell.jpg and every other shot |
| A round teaser bubble "Join Our Newsletter" with its own x appears bottom-right on pages within about three seconds | O | X7-faq-popup-on-load.jpg |
| A Klaviyo modal "Join the SupAbsorb Tech Newsletter" (first name, email, Sign up) appears on scroll or after a few seconds; it greys the page and captures taps (a menu button under it could not be tapped by the script) | O | P1-shop-02-home-scrolled-popup-check.jpg |
| Its close x is a "Close dialog" button; in this headless run the tap on it did not dismiss it on two attempts (a second hidden copy of the button sits at 0,0). On a real phone this is U | O for the failure here, U for real phones | recorded; the dialog node was removed from the page for the FAQ shots, nothing was typed |
| The modal is not on every load (did not appear on one FAQ reload) | O | frequency capped |
| The bell and teaser sit over content on a 390 screen: over the left edge of cards, over menu rows, over table rows | O | P4-clinic-02, P4-clinic-07-w401-spec-table.jpg |

### 3.5 Collections
| Fact | Mark | File |
|---|---|---|
| The oil collection opens on a block of text and a tab strip before the first product; the "Buy in BULK" collection opens on the fabric house's About text ("we have engineered some of the top brands for the Sorbent Industry", "650 jobs", "Unlike our competitors", none named) | O | 04-...-top-390.jpg, 05-collections_buy-in-bulk-top-390.jpg |
| The oil collection page lists 11 products (W-401 and the four bulk listings included) | O | 04-collections_oil-absorbing-mats-full-390.jpg |
| Cards show: photo, name with W-number, "In stock", "Choose options". No price, size or capacity on any card; one card per screen at 390 | O | P1-shop-03-oil-collection-cards.jpg |
| Bulk cards show no stock line and no button | O | 05-collections_buy-in-bulk-full-390.jpg; P3-dist-02-bulk-collection-cards.jpg |
| The oil collection tells end users they can skip "resellers" (the text "the same trusted products you've been purchasing from resellers for years") | O (text; carried from v1 11 and re-read in 04's DOM text) | 04-collections_oil-absorbing-mats-top-390.jpg |
| "fast, convenient 1-day shipping" on the oil collection and Rag Rug page; the FAQ and shipping policy say "1 to 3 days" | O | text of 04, 12 vs 24, 34; X7-faq-shipping-cost.jpg |

### 3.6 Product pages (by the roll)
| Fact | Mark | File |
|---|---|---|
| Page order at 390: top bar, header, breadcrumb, photo gallery (4 to 13 thumbnails; W-393 rolls has 13, W-401 has 6, StickyBack 4), name with W-number, availability, **price**, SKU, a paragraph, Style dropdown, quantity, Add to cart, Shop Pay, share icons, tabs, "You may also like", "You recently viewed" | O | P1-shop-04-stickyback-w280-pdp-top.jpg, -pdp-full.jpg; image counts from products.json |
| The price shown on arrival is the sample's: StickyBack $5, BSM $5, Rag Rug $5, Ultra HD $5, W-401 $10, W-393 $10 | O | 18-products_stickyback-leakproof-...-top-390.jpg (text "Current price $10.00"); first variant of each product in products.json |
| One Style dropdown mixes the sample, rolls and (Rag Rug only) piece bags: StickyBack 7 options, BSM 5, Rag Rug 12, Ultra HD 7, W-401 2, W-393 rolls 3 | O | option lists in `inhabit2/paths-log.json`; screenshots P1-shop-04 ... -style-dropdown-closed.jpg show the control closed |
| Sold-out sizes sit inside the dropdown: Rag Rug 5 of 12, StickyBack 2 of 7, BSM 2 of 5, Ultra HD 2 of 7 | O (feed availability flags; the sold-out label itself is not in a screenshot) | products.json |
| No capacity or size shown near the price; capacity is only in the second tab | O | P1-shop-04-...-pdp-top.jpg vs -spec-table.jpg |
| "Additional Information" tab holds a spec table. Older mats: one capacity, no roll size (W-280 21 gal, W-282 25 gal, W-278 55 gal, W-281 39 gal), factor, weight class, durability, colour, material | O | P1-shop-04 / 05 / 06 / 07 -spec-table.jpg; rows in paths-log.json |
| The Ultra HD table prints Country of Origin as "US -" (a stray dash) | O | P1-shop-07-ultrahd-w281-spec-table.jpg |
| Rag Rug's table says "Country of Origin: USA" while the ruling is that Rag Rug is the one Made in Canada product | O (table); the ruling is carried from v1's rulings list | P1-shop-06-ragrug-w278-spec-table.jpg |
| Newer listings carry the full table (W-393: dimensions, part numbers, absorbency per roll size, perforation pattern, flammability, reusable, per-pallet count, weight; W-401: see 3.8) | O | P5-diy-04-w393-rolls-spec-table.jpg |
| At 390 the table's value column runs off the right edge and is clipped ("51% or more Recy", "Water; Bodily Flui") | O | P4-clinic-07-w401-spec-table.jpg |
| Photo system: studio shots on a white or light ground, 1000 px square, one set per product (oil pour, fold-over layer, standing roll, lying roll, perforation, water spill); the logo is burned into the bottom-right corner; NFSI badges burned into StickyBack shots | O | P1-shop-04-stickyback-w280-pdp-top.jpg (pour, badges, logo, thumbnails of fold-over, lying roll, standing roll) |
| No photo of a mat in use (no floor, yard, clinic, truck bay), no person | O (from the 86 pages walked; image sets of four products opened as galleries, not every image of every article) | pdp tops and full shots |
| Socks and corn cob are two listings at $89.20 each sharing photos | O | 21, 22 top shots; products.json |

### 3.7 Bulk listings and the quote modal
| Fact | Mark | File |
|---|---|---|
| Bulk pages: no price in the page body, Style (size code) and Size (Pallet of 8 or 40 rolls / Full Truckload), "Add to quote", "Get a quote" | O | P3-dist-04-bulk-quote-buttons.jpg |
| The variant prices exist in the page's select ("... Pallet of 8 Rolls - $248.00", "... Full Truckload - $5,000.00") though the page body shows none; Truckload is a flat $5,000 on Rag Rug and Ultra HD, $5,000/$10,000 elsewhere | O | paths-log.json (P3-selects); products.json |
| Under the buttons the Shop Pay line prints "4 payments, or from $22.38/mo" | O | P3-dist-05-quote-modal.jpg |
| That instalment figure is derived from the hidden first-variant price (the $248 pallet) | I (the instalment maths fits; the pallet price is not on the page face) | |
| "Get a quote" opens a modal: Name*, E-mail*, Phone (optional), Quantity* (default 1), Send. No spill, country, part number, company, or what-happens-next | O | P3-dist-05-quote-modal.jpg |
| Quote reply time, who answers | U (nothing says; the form was not sent) | |
| SKU printed on the bulk page is a part-number pattern (AK-1692-Pallet; size codes RR24-150, TM58-80, BSM36-100-8) | O | P3-dist-05 (SKU line), option lists |

### 3.8 W-401 (the clinic product) page
| Fact | Mark | File |
|---|---|---|
| Title "StickyBack Leakproof Universal Absorbent Mats (W-401)"; two options: Sample $10, 31" x 50' roll $150; the page arrives showing $10 | O | 18-products_stickyback-leakproof-...-top-390.jpg; P4-clinic-05-style-dropdown-closed.jpg |
| Intro text names healthcare facilities, surgical centres, veterinary clinics, operating theatres; one sentence is broken ("These environmentally-friendly Improve any healthcare facility...") | O | 18 text; P4-clinic-06-w401-description.jpg |
| Description claims: absorbs blood, urine, saline, vomit; a 31" x 40" pad "absorbs 3 liters"; "leakproof and waterproof"; peels up "without leaving a residue"; "the most sanitary method for OR clean up"; "can reduce cross contamination"; tear perforations every 20" and 15" | O | Y2-w401-description-tab-open-start.jpg ("most sanitary", "reduce cross contamination"), Y2-w401-description-tab-open-mid.jpg ("3 liters", "leakproof and waterproof", "without leaving a residue", perforations); full text `text/W-401-description-tab.txt`; P4-clinic-06 shows only the intro paragraph |
| **These strongest claims sit inside a tab.** The page has two tabs, "All About The StickyBack Universal Absorbent Mats" (the description, active on arrival) and "Additional Information" (the spec table). The buy block and intro are above them; the clinic reader must scroll past the buy block and read tab text to reach the claims, and must tap the second tab for the spec table. P4-clinic-09-w401-full shows only the spec tab open | O | Y2-w401-description-tab-full.jpg; `fix-measure.json` (`w401_tabs`); P4-clinic-09-w401-full.jpg |
| Spec table: Weight Heavy; Recycled 51% or more; **Absorbency up to 95 L per roll**; Origin USA; Antimicrobial No; Colour Grey; Flammability "Flame Resistant, will melt and self-extinguish"; Fluid Water; Bodily Fluids; Incinerable Yes; Industry Healthcare, Industrial; Intended use indoor on concrete, vinyl, linoleum, tile, laminate; Perforated 15" x 20" sections; Traffic light foot traffic, one time use; UV No; Sold as 1 roll; Weight 20 lbs; Composition polypropylene + proprietary backing | O | P4-clinic-07-w401-spec-table.jpg and -08 (lower); rows in paths-log.json |
| A search for "leakproof absorbent floor mat surgery" returns 12 results with W-401 first, so the clinic reader can find it by words | O | P4-clinic-01-search-surgery.jpg |
| Disposal wording, Made in USA line near the buy block, thickness, a non-skid sibling (W-649) | O for "not on the page"; W-649 is not in the feed | 18, products.json |
| The "no residue" claim meets the card's ruling that residue is answered only if a Facts row holds it | O (the claim is live); ruling carried from the card | 18 text vs reader card 4 |

### 3.9 Contact, FAQ, policies
| Fact | Mark | File |
|---|---|---|
| Contact has four tabs: Email Us (the form), Hours & Location, FAQ, Newsletter Signup | O | X2-contact-faq-tab.jpg (shows the tab strip) |
| Email form: Name, Email, Message, Attach File (drop or choose), Submit. Placeholder typo "exmaple@domain.com". Reply promise "as soon as possible" with "we receive a lot of inquiries... please bear with us" (top of page). No field for spec, volume, country, part number | O | form fields: 25-pages_contact-us-full-390.jpg, P2-private-02-contact-email-tab.jpg; reply promise: 25-top-390.jpg; text/pages_contact-us.txt |
| The phone number is plain text, not a `tel:` link (re-checked on the 84 HTML pages re-fetched and saved in `text/`: zero `tel:` links; results in `text-checks.json`) | O | DOM check, meta-1/28/40.json; 25-...-top-390.jpg |
| Hours & Location tab: a Google map that shows "This page can't load Google Maps correctly" and a "for development purposes only" watermark; the street address and "10 am to 5 pm EST Monday-Friday" are in the page's text but sit behind the error box | O | X2-contact-hours.jpg (error); hours text from the page DOM |
| The Contact FAQ tab embeds the same FAQ widget | O | X2-contact-faq-tab.jpg |
| FAQ: three groups (Orders 12 questions, Shipping 10, Returns 3), 25 entries, search box; copy is the fabric store's ("fabrics", "mystery" wording, "support@wazoodle.com" in the own-carrier answer); two questions repeat in Orders and Returns, so 23 unique | O | X1-faq-all-open-top.jpg, X7-faq-own-carrier.jpg; answers in faq-answers.json |
| No FAQ question about choosing a mat, spill type, capacity, SDS, private label, bulk or distributors | O | full list of 25 questions in faq-answers.json |
| "Do you ship to my country?": "We ship to every country except for China" | O | X7-faq-ship-country.jpg |
| Shipping cost: add to cart, then Calculate Shipping under Cart Total with state and zip. **Observed 16 Dec: the calculator returns no rate and says "Sorry, we do not ship to this destination." (section 12)** | O (instruction text; calculator result 16 Dec) | X7-faq-shipping-cost.jpg |
| Duties: not included in the price (the recipient pays them on delivery). Canada orders: "We handle ALL taxes, import duties, customs & brokerage fees for you" **and** "a flat fee of $5 or $10 per package for the brokerage fees plus any HST or GST, depending on the final destination". v1 was right about the fee; the first v2 draft was wrong. The fee lives only in this FAQ answer, not on any product page or at the cart | O | X7-faq-duties.jpg (the answer's end is below the first screen of the shot); full answer text `text/pages_faq-all-answers-full.txt` |
| Local pickup at the warehouse is offered | O | X7-faq-pickup.jpg |
| Own carrier: contact us so the option can be activated, put carrier details in the cart notes | O | X7-faq-own-carrier.jpg |
| Returns: "Sorry we don't accept any returns" (also the refund policy, and the footer on every page) | O | X7-faq-returns.jpg; 33 |
| Shipping policy: "within 1 to 3 days", open Monday to Friday 10 am to 5 pm Eastern | O | 34-policies_shipping-policy-top-390.jpg |
| Footer on every page: "All orders ship out from our facilities in either Canada or USA"; USD; no returns; mobile, fax, email, a Bensalem PA address; payment-method icons; blog, search, privacy, cookie, terms, refund, shipping links | O | X3-home-footer-readable.jpg |
| Cart (empty): "Your cart is empty" and a continue-shopping link. v1 saw a $5 sample line with "Translation missing: en.cart.general.total_line_price", a Calculate Shipping control and a notes box about shipping account numbers | O. Empty cart seen 15 Dec; the three v1 cart items ("Translation missing", Calculate Shipping, shipping-account notes box) were **re-seen as O on 16 Dec** with items in the cart (section 12) | P1-shop-08-cart-empty.jpg, 30-cart-top-390.jpg |

### 3.10 About, the draft page, search, agents.md
| Fact | Mark | File |
|---|---|---|
| About is the fabric house's text: "over 100 years of experience", astronauts, a Winter Olympics torch, "mil spec", "650 jobs", growth "by double digits every year since 2007". Text only, no photo, no person, no mention of capacity, lines, sorbent specs, private label or distributors | O (whole page read via DOM; page is short) | P2-private-01-about-full.jpg |
| The draft "T1 - Sorbents Mats Finder Design" is live at `/pages/t8-sorbents-mats-finder-design` and in the sitemap. Eleven industry tabs (Agriculture & Gardening ... Pet Care); each area card links to W-numbers of Wazoodle fabrics (W-231, W-229, W-350, W-516) with copy about organic cotton, Zorb, cloth diapers and baby skin | O (text and the sitemap entry) | 27-pages_t8-sorbents-mats-finder-design-top-390.jpg and -full-390.jpg |
| The top shot of the finder page (27) was taken under the grey pop-up shade; it still shows the tabs and the food photo | O | 27-...-top-390.jpg |
| "Indexed" by search engines | U (in the sitemap; whether Google indexes it was not queried) | |
| Search "garage": 8 results (6 products, 2 posts: "Absorbent Mats for Auto/Vehicle Leaks", "Home Spill Solution - Absorbent Universal Corn Cob Socks"); no pages. The count (8) is in 31-top; P5-diy-02-search-garage-results.jpg was taken before the lazy images loaded and shows grey boxes where photos go (itself a real condition on a slow phone) | O | 31-search_q-garage-top-390.jpg; Y4-search-garage-top-images-loaded.jpg, Y4-search-garage-posts-section.jpg (images loaded); text/search_q-garage.txt |
| `/agents.md` is a Shopify-generated agent shopping guide (UCP, Shop skill); it is public and linked from the sitemap | O | 32-agents.md-top-390.jpg |
| Thank-you page exists in the sitemap | O | 26 |

### 3.11 The blog (the part v1 skipped)
| Fact | Mark | File |
|---|---|---|
| 47 articles, 10 Oct 2023 to 1 Nov 2025, authors shown as named staff (one article is by Sid Sharma, a Jan 2025 corn cob socks post; most by one marketing author) | O | 28, 29, 63 |
| Some articles do speak to the readers the site's navigation ignores: "Why Wholesalers Should Sell StickyBack Anti-Slip Absorbent Mats" (distributor), "U.S.-Made Technical Absorbents: Consistent, Compliant, and Tariff-Free" (calls the company a "manufacturing partner"; "No Tariff Exposure"), "Surgical Cleanliness: How Leakproof Mats Are Revolutionizing Operating Rooms" (clinic), "The Ultimate Guide to Choosing the Right Absorbent Mat for Your Industry" (an industry router in prose: automotive, healthcare, food, retail), "Absorbent Mats for Auto/Vehicle Leaks" (DIY) | O | 47, 76, 70, 67, 58 |
| None of these is linked from the menu, home or any product page (the menu has "Blog" only) | O | menu shots; DOM links read |
| Claims in articles meeting the rulings: "tariff-free" and "No Tariff Exposure" (76), "NFSI Certification" in the title (71), "Biodegradable" in titles (77, 86), "OSHA" in 12 pages. Counts for the banned-word check: the word "biodegrad" is in the visible text of 21 of 84 saved pages (8 of them use it more than once); at the HTML level it is on every page through the menu entry "Biodegradable Corn Cob Sorbents" (the second read's count). State which count is meant when the check is built | O | `text/` files; `text-checks.json` |

### 3.12 Speed and behaviour
| Fact | Mark | Condition |
|---|---|---|
| Server response: home 0.48 s / 250 KB HTML; Rag Rug page 0.52 s / 306 KB HTML | I (carried from v1's curl; not re-run here) | cloud machine |
| Full-page captures needed scrolling to trigger lazy images; with scrolling every image loaded | O | walker scrolls 700 px steps |
| Console: every page logs a cross-origin 403 error (a font or script blocked); no error stops a page rendering | O | errors array in meta files |
| Horizontal page overflow at 390 (whole page wider than screen): none on any of 86 pages; the spec table's inner clip is the only overflow found | O | `overflowX` false on all pages; P4-clinic-07 |
| Core Web Vitals on a real phone | U | would need a real iPhone or CrUX data for the domain |
| Keyboard, screen reader behaviour, reduced motion | U | not tested in Inhabit (Refine step) |

### 3.13 Claims on the old site that meet a ruling (listed, not judged)
| Claim as seen | Where | Ruling it meets | Mark |
|---|---|---|---|
| "Made in North America"; "entirely in North America... local Bensalem facility"; "manufacturer direct from our Bensalem facility" | Home (icon row, Why blocks) | origin is "Made in USA"; no Bensalem in claims | O: text in `text/home.txt` and meta-1.json; icon row seen in 01-home-top-390.jpg / 01-home-full-390.jpg; Why-block text seen in Y1-home-why-block-3 and -4-scrolled-into-view.jpg (not in the blank full-page shot) |
| "All orders ship out from our facilities in either Canada or USA" | footer, every page | no ship-from line | O (X3) |
| Rag Rug "Country of Origin: USA" and the "Made in USA" chip | Rag Rug table and header | Rag Rug is the one Made in Canada product | O (P1-shop-06) |
| Prices on every product page, $5 to $329 a roll, $248 to $10,000 pallet and truckload variants | PDPs | no prices on sorbents.com | O (L) |
| "Affordable Pricing", "Buy in BULK & Save", "10% first order discount", "Don't Pay Retail" | home, bulk | prices quoted in conversation | O |
| "same trusted products you've been purchasing from resellers for years" | oil collection | never against our own customers | O (04) |
| "engineered some of the top brands for the Sorbent Industry" | About, bulk collection | do not name or imply who we make for | O |
| "retain more liquid than competing runners", "absorb more liquids than our competition", "thinnest commercial floor mat available", "Unlike our competitors" | StickyBack pages, article 47, bulk collection | stay in our own lane; no comparisons | O (13, 17, 47, 05) |
| NFSI badges on photos; blog "The Importance of NFSI Certification" | StickyBack shots, 71 | "tested to NFSI 101-C High Traction (2022)", never "certified" | O (P1-shop-04 top) |
| "Biodegradable", "certified as 100% biodegradable", "Bio-Based Sorbent Socks"; 14 pages use biodegradable | titles, text, blog | these words stay unused | O (21, 22, 77, 86) |
| Corn cob and socks listings share photos; corn cob spec table is a sock (AK-3309) | 21, 22 | map.md has corn cob as granules in 40 lb bags | O; which is right U |
| StickyBack "Material: Recycled Polyester" (table) vs a photo alt text saying meltblown polypropylene | W-280 | numbers from the Products table only | O (table), I (alt text from v1) |
| "help your business meet OSHA requirements" (12 pages mention OSHA) | Rag Rug and 11 more | no source on record | O |
| "no residue" on W-401; "most sanitary", "reduce cross contamination" | W-401 | residue only if a Facts row holds it; no health claims beyond Facts | O (18) |
| "tariff-free", "No Tariff Exposure", "100% U.S.-Based Supply Chain" | article 76 | not in the rulings listed to me | O; I flag only |
| "1-day shipping" vs "1 to 3 days" | oil collection vs FAQ and policy | promises must be exact | O |
| "over 100 years", astronauts, Olympic torch, "mil spec", "650 jobs", "double digits every year" | About, bulk collection | the fabric house's story, not the mats' | O (23, 05) |
| Draft finder linking sorbent industries to diaper and organic-cotton fabrics | page 27 | an unfinished page; wrong products | O |

---

## 4. The five readers, walked

Each path below was walked this session with the screenshots named. "Constructed" means a step I inferred a reader would take; every other step was done and shot.

### 4.1 Shop or plant buyer (card 1)
*Path walked:* home (P1-shop-01) -> pop-up and teaser appear on scroll (P1-shop-02) -> menu (P1-shop-01-menu-open, -menu-expanded) -> oil collection (P1-shop-02-oil-collection-top, -03-oil-collection-cards) -> StickyBack W-280 (P1-shop-04-stickyback-w280-pdp-top, -style-dropdown-closed, -spec-table, -pdp-full) -> BSM W-282 (P1-shop-05) -> Rag Rug W-278 (P1-shop-06) -> Ultra HD W-281 (P1-shop-07) -> cart (P1-shop-08-cart-empty).
*Works (O):* the pour photo answers "will it soak oil" on arrival (P1-shop-04 top). Product page puts picture, name, availability, price, size choice and Add to cart in about two phone screens. Sample at $5 one tap away. Four menu doors reach the three core mats in two taps (P4-clinic-02).
*Fails (O):* the price on arrival is the $5 sample; the Style list mixes sample, rolls and bags, with sold-out sizes inside; capacity is a bare gallon figure with no roll size (21, 25, 55, 39 gal); collection cards give no price, size or capacity and take a screen each (P1-shop-03); the bell and teaser cover the corners; the overlay modal blocks the menu. No help to choose between four grey mats.
*Missing:* spill-to-mat routing; capacity per roll size; a person and a reply time. Delivered cost: the FAQ says Calculate Shipping in the cart (X7-faq-shipping-cost); the cart itself was not filled (I).

### 4.2 Private-label and converting buyer (card 2)
*Path walked:* home -> About (P2-private-01-about-full) -> Contact email tab (P2-private-02-contact-email-tab) -> Hours & Location (X2-contact-hours) -> FAQ tab (X2-contact-faq-tab) -> footer (P2-private-06-footer-contact). The arrival by search for "US manufacturer sorbent private label" is constructed (I); nothing on the site contains those words (text search of the 84 saved page texts: "private label" and "private-label" 0 hits, whole-word "OEM" 0 hits; `text-checks.json`).
*Works (O):* article 76 ("manufacturing partner", US supply chain, "regulatory assurance") is the one page that speaks to this reader, but nothing links to it. "Attach File" on the Contact form lets a converter send a spec sheet (P2-private-02). The size-coded SKUs (RR24-150, TM58-80, BSM36-100-8) read as a line card (P3-dist-05).
*Fails (O):* About is a fabric house's history (P2-private-01), not sorbent capacity or lines; Contact has no spec, GSM, volume or country field and promises only "as soon as possible"; prices and "Don't Pay Retail" set a retail anchor; the oil collection tells end users to skip resellers, which is this reader's own trade (04 top).
*Missing:* a private-label page, spec sheets, GSM beside tested capacity, a reply promise, a name.

### 4.3 Distributor (card 5)
*Path walked:* home -> menu -> BULK Buy collection (P3-dist-01, -02) -> Rag Rug bulk page (P3-dist-03-bulk-ragrug-top, -style-dropdown-closed, -04-bulk-quote-buttons) -> Get a quote modal (P3-dist-05-quote-modal; closed unsent).
*Works (O):* the "Buy in BULK" lane exists with Pallet and Truckload choices and an "Add to quote" (P3-dist-04); W-numbers and part-code SKUs; the Pennsylvania address in the footer (X3); a consistent photo set per product; article 47 is written for wholesalers.
*Fails (O):* no downloads found (no spec sheet, SDS or image pack named in any saved page text; the only PDF link on all 84 saved pages is an outside source cited inside the leaky-roofs article, a university extension file, not a SupAbsorb document; `text-checks.json`), spec data only as an HTML table in two formats; a truckload priced at a flat $5,000 reads as a placeholder; the quote modal takes name, email, phone and a number only (P3-dist-05); the instalment line under it prints "from $22.38/mo" (I: derived from a hidden pallet price); "buying from resellers" tells them the maker sells around them; only 13 of 15 products exist.
*Missing:* a distributors page, a data room without a form, terms, a part-number field, the "do you sell to end users" answer.

### 4.4 Clinic or vet buyer (card 3)
*Path walked:* search "leakproof absorbent floor mat surgery" (P4-clinic-01-search-surgery) -> home -> menu with StickyBack/AntiSlip expanded (P4-clinic-02) -> anti-slip collection (P4-clinic-03, -04) -> **W-401 page** (X4-w401-top, P4-clinic-05-style-dropdown-closed, X4-w401-buy-block, P4-clinic-06-w401-description (intro paragraph only), Y2-w401-description-tab-open-start / -mid / -lower / -full (the description tab), P4-clinic-07-w401-spec-table, -08-w401-spec-table-lower, -09-w401-full (spec tab open)). A file named P4-clinic-05-w401-top was the foot of the page, not the top; it is renamed `P4-clinic-05b-w401-page-foot-misnamed.jpg`.
*Works (O):* the words "healthcare", "surgical centers", "veterinary clinics", "operating theater" are on W-401's page (18); the search finds it first (P4-clinic-01); its spec table is the best on the site (3.8): capacity per roll, perforation size, flame behaviour, fluids, floors, traffic, one-time use, incinerable.
*Fails (O):* nothing on home or in the menu says healthcare, clinic or vet; W-401 is filed under StickyBack/AntiSlip beside forklift mats (P4-clinic-02, P4-clinic-03/04 for that collection) and also under Oil Absorbing (04-collections_oil-absorbing-mats-full-390.jpg), with a menu label that gives no clue; its strongest claims and "no residue" line are inside the description tab (3.8); the page opens at a $10 sample price; the table runs off the right edge at 390 (P4-clinic-07); the intro has a broken sentence (18); no disposal line, no thickness, no sibling W-649; claims like "most sanitary" and "no residue" are live (3.13).
*Missing:* a healthcare door; W-649; a line on disposal (waits for Sid per rulings); a person.

### 4.5 DIYer (card 4)
*Path walked:* search "garage" (P5-diy-01-search-garage, -02-search-garage-results) -> universal collection (P5-diy-03-universal-collection) -> W-393 rolls page (P5-diy-04-w393-rolls-pdp-top, -style-dropdown-closed, -spec-table, -pdp-full) -> FAQ (P5-diy-05-faq-expanded; X1-faq-all-open-*; X7-faq-*).
*Works (O):* samples at $5 to $10 on every by-the-roll page (option lists); small sizes exist (StickyBack 3" and 6" strips, Rag Rug 18" x 50'); search returns garage posts (31); prices are visible so a small buyer can decide alone.
*Fails (O):* nothing helps choose between the mats; the product names (BSM, UltraHD Barrier, W-393) mean nothing to them; "industrial", "pallet", "truckload" everywhere; W-393 says "Not Recommended for Foot Traffic" in its table (row in paths-log.json; the row is below the frame of P5-diy-04-w393-rolls-spec-table.jpg and is shown in Y3-w393-spec-traffic-row.jpg) which a garage buyer would need up front; the FAQ covers orders and shipping only; the overlays cover the screen; no person offered.
*Missing:* a spill router; a "talk to a person" with a reply time.
*Constructed:* that this reader begins at search rather than home (I; the card has one reader in his own words and no device data).

---

## 5. KEEP: what the new site must carry forward, and why

1. **The oil-pour photograph** as the lead proof on cards and product pages (P1-shop-04 top, P1-shop-03 Rag Rug card). *Why:* it answers "will it soak oil" in one glance at phone width. A drawn spill must not replace a real proof where a product is shown.
2. **The fold-over / curled-corner shot** (layers of the mat in one picture; P4-clinic-01 card, P1-shop-04 thumbnails). *Why:* it is the only image of the top layer and backing together, and it shows the perforation.
3. **One studio set per product** (pour, fold-over, standing roll, lying roll, perforation, water spill) at one size on one ground. *Why:* a ready asset system for cards, the data room and distributors. (Take the logo and badges off the pixels; they are burned in now: see L.)
4. **W-numbers in every product name and SKU codes with size in them** (RR24-150, TM58-80). *Why:* stable IDs for reorderers, distributors, cross-reference.
5. **A cheap sample, one tap from every product** (all by-the-roll pages carry a $5 or $10 option; the card says 32 of 88 buyers' first order included one). Lives on wazoodle.com now; the link must be on every card.
6. **A visible volume lane (pallet, truckload) beside single rolls, and a quote that collects more than one item** (P3-dist-04). *Why:* proves the maker sells volume; the new Request a quote must take a list.
7. **Delivered-cost estimate before checkout** ("Calculate Shipping", per the FAQ; X7-faq-shipping-cost). *Why:* the card-1 reader and Auto Haus ask exactly this. Wazoodle's cart must keep it and the site must say where it is.
8. **Attach a file on the contact route** (P2-private-02). *Why:* a converter sends a spec sheet, a DIYer a photo of the spill.
9. **W-401's full spec table as the model fact panel** (P4-clinic-07/08, W-393: P5-diy-04): capacity per size, perforation, flammability, fluids, floors, traffic, incinerable, per-pallet count, weight. *Why:* it is the only table that answers a clinic or a buyer-by-spec. Every product's panel should reach this depth, fixed so it does not clip at 390.
10. **A short path for the reorderer:** product -> size -> buy in about two screens. The new card's link must go to the same SKU on Wazoodle, not to a search.
11. **Buyer-word product titles and the topic coverage of the 47 articles** ("StickyBack Anti-Slip Absorbent Mats", "Absorbent Mats for Auto/Vehicle Leaks", "Surgical Cleanliness...", "Why Wholesalers Should Sell StickyBack..."). *Why:* these are the indexed doors in; their URLs need 301 redirects, not 404s, on the move. **Rule:** keep the topic and the redirect, not the banned words. The titles that carry "NFSI Certification" (71), "Biodegradable" (77, 86) or "tariff-free" (76) are retitled without those words (words by content-emergence) or left behind; the redirect still points at whatever replaces them.
12. **A search-by-word box that finds products and posts** (P4-clinic-01: 12 hits for a surgery phrase). *Why:* the only route by which a clinic reader finds W-401 today.
13. **The "Buy in BULK" size-and-pack grid** (Pallet of 8 or 40 rolls, by width): the packs per pallet answer Auto Haus's pallet question. Keep the facts; drop the prices.
14. **A published ship-to answer** (cart evidence 16 Dec: the old cart shows no freight or delivered price to anyone, see section 12) (every country except China; duties and taxes are the recipient's except Canada, where we handle taxes, duties and customs and charge a flat $5 or $10 per package brokerage fee plus any HST or GST; local pickup; own-carrier option). *Why:* 16% of buyer threads ask about shipping abroad; the old answer exists only in the FAQ, is buried, and is in the fabric store's words. The Canada fee is not stated on any product page or at the cart.
15. **Opening hours stated** (10 am to 5 pm Eastern, Monday to Friday). *Why:* it answers "is anyone there"; today it hides behind a map error (X2-contact-hours).
16. **The "Made in USA" statement, led from the home page** (the old chip sits on every page: P0, 01-home-top-390.jpg). *Why:* the origin ruling is Made in USA and Home leads with it; the old chip is kept in spirit, but not on Rag Rug (Made in Canada) and not beside "North America" wording.
17. **The recycled-content line ("made of up to 90% recycled materials", home hero, 01-home-top-390.jpg)** as a claim candidate. *Why:* it is the brief's through-line number. It stays only after content-emergence checks it against Owl Numbers and the Products table (W-401's own table says 51% or more, P4-clinic-07), so the figure per product, not the blanket line, is what the new site shows.
18. **The answers the FAQ gives to ordering questions, moved rather than dropped:** order status, how to place an order, how to order a sample, damaged-package steps (FAQ entries; faq-answers.json). *Where they go:* the single-roll answers (how to order, a sample, status, damage claims) go to wazoodle.com's own help, with a link from every card's buy line (task 4 PO/order 12%, task 6 status 11%, task 13 sample 5%); the quote-route answers (PO, "where is my order" for a quoted order, freight) go in the Request a quote confirmation and on the contact page. Shipping and duties answers: KEEP 14.
19. **The terms and policy statements, as facts to place, not pages to copy:** no returns (FAQ, refund policy, footer), shipping within 1 to 3 days (the old site also says '1-day shipping'; checked against Wazoodle's real handling time before it appears anywhere), USD only. *Where they go:* single-roll orders: wazoodle.com's policies (the till moves there); quoted orders and distributors: a terms line in Request a quote and on the Distributors page. Distributor terms the old site never stated (Net 30, minimums, drop-ship, cross-reference) are U and wait for Sid.

## 6. LEFT BEHIND: what we deliberately drop, and why

1. **Prices on the site** (sample prices as the arrival number, $248 to $10,000 pallet and truckload variants, the flat $5,000 truckload, the instalment line). *Why:* ruling: prices are quoted in conversation; the arrival price is wrong for a roll and the placeholder truckload invites distrust.
2. **The newsletter modal, teaser bubble and notification bell** (X7-faq-popup-on-load, P1-shop-02). *Why:* the modal grabs taps and blocks the menu; the bell and teaser cover content on every phone screen; the reader came to find a mat, not to sign up.
3. **The ten-link top bar of sister sites** above the logo (four rows at 390). *Why:* it takes about 89 px of the first screen on a phone (the logo starts at about 99 px), and it sends buyers away; the new site links to Wazoodle only where it matters (buy by the roll).
4. **Product-name-only navigation with duplicated entries** (BSM and Spill Matting Barriers, RagRug and Rag Rugs). *Why:* it assumes the reader already knows our names; the new site routes by spill, place and what you are trying to do.
5. **The home page of colour blocks and dead tiles** (four text-only "Why" blocks, three unlinked industry tiles, the placeholder sentence on the StickyBack card). *Why:* nothing to tap, and the blocks render empty in a full-page capture until scrolled into view (3.3). (The contrast of the brown block was measured at 4.62:1, a pass; it is not a reason.)
6. **"Made in North America", the Bensalem-facility claims, the ship-from-Canada-or-USA footer, "Made in USA" on Rag Rug.** *Why:* rulings on origin and ship-from.
7. **Reseller-bashing, competitor comparisons and "Don't Pay Retail".** *Why:* never against our own customers; no comparisons.
8. **"Biodegradable", "bio-based", "certified" (NFSI), OSHA, "most sanitary", "no residue", "tariff-free", "mil spec", astronauts, the Olympic torch.** *Why:* claims that meet rulings or have no source; some are the fabric house's story.
9. **The fabric store's FAQ copy as it stands** (fabrics, support@wazoodle.com, "mystery", "fabrics" in the shipping-cost answer). *Why:* wrong business for these readers. The answers readers need are not lost: see KEEP 14 (shipping and duties) and KEEP 18 (order status, how to order, samples, damage).
10. **The draft finder page** with diaper-fabric links, and the T1/T8 name mismatch. *Why:* wrong products, unfinished, in the sitemap.
11. **One dropdown that mixes sample, widths and bags with sold-out sizes inside it.** *Why:* the buyer cannot compare; sizes become visible choices on Wazoodle.
12. **A single capacity number with no roll size** (21, 25, 55, 39 gal). *Why:* meaningless without the size; per-size capacity comes from the Products table.
13. **The logo and NFSI badges burned into the photographs.** *Why:* the badge claim is "tested to", not "certified", and a burned-in logo cannot be changed; keep the photographs, redraw the marks as live elements.
14. **The map embed that errors** ("can't load Google Maps correctly", "for development purposes only"). *Why:* it hides the address and hours behind an error box.
15. **A contact form with three fields and "as soon as possible".** *Why:* replaced by Request a quote with spec, part number and country, and a stated one-business-day reply.
16. **A plain-text phone number.** *Why:* it becomes a tap-to-call link.
17. **The "Calculate Shipping"-only path for pallets** (card-1 asked about pallet delivery and a lift gate). *Why:* freight is answered in the quote.
18. **The "Translation missing" label in the cart** (seen in v1; **O on 16 Dec**, once per line item: "Translation missing: en.cart.general.total_line_price"). *Why:* a theme bug; the cart moves to Wazoodle.
19. **The "In stock" and "In stock, ready to be shipped" labels** on every card and product page (P1-shop-03, 18). *Why:* ruling: no stock counts, and single-roll stock lives on Wazoodle; the label is not a count but it is a stock statement the new site will not make. Stock and lead-time questions (6% of threads) are answered in the reply.
20. **The old policy pages as pages** (refund, shipping, terms, the iubenda privacy and cookie links): their content is placed per KEEP 19; the pages themselves are replaced by the new site's own and redirected. *Why:* they are the fabric store's wording and a mix of two businesses.

---

## 7. Top findings (re-ranked after this walk)
1. **Mechanism mismatch.** A retail till built for the shop buyer; four of five readers have no door in the navigation. (P1-shop-01 menu; 4.2 to 4.5)
2. **Nobody is there.** No name, no reply time, phone not tappable, hours behind a map error, blog silent 13 months, FAQ from the fabric store. (X2, 25, 28)
3. **The first number is wrong.** Arrival price is the sample; cards show no price or size; capacity has no roll size. (P1-shop-03, 18, P1-shop-04)
4. **Pages that already speak to other readers are not linked** (wholesalers, manufacturing partner, surgical, choose-by-industry): the content exists, the doors do not. (3.11)
5. **Origin and claim problems are live** (3.13).
6. **The strengths are the photo system, the sample, the volume lane, W-401's table, and the short buy path** (section 5).
7. **At 390 the spec table clips its value column** (P4-clinic-07); v1 reported this at 500 and it is worse here.

---

## 8. Second-read items, each fixed (how)

| Item | What it said | How it was fixed |
|---|---|---|
| **F1** | 15 statements with no screenshot | Each re-walked at 390 and given a file or a mark. Table below. |
| **F2** | Clinic reader not walked with evidence | 4.4: search shot, menu expanded, anti-slip collection, W-401 top, description, spec table, lower rows, full page. The full spec list is now rows in 3.8. |
| **F3** | Facts not marked fact by fact; "left behind" almost empty | Every fact row in section 3 carries O, I, U or L; reader paths state what was walked and what was constructed; section 6 is a left-behind list of 18 items with reasons. The "$22.38/mo" is marked I. |
| **F4** | "Whole site" not met; 500 px width | 86 URLs walked at 390; W-401, the other product pages, corn cob, socks, expanded menus, Contact's four tabs, footer, an article page, the 404 are all captured; the width is 390. |
| **M1** | Mechanism line was two sentences and the "not" was the new site's idea | Section 1 is one sentence and names a real neighbour (McMaster-Carr's sorbent rugs). |
| **M2** | Screenshot 07's clipped text not recorded | v1's 07 file is kept in `inhabit/`. This walk shot the block scrolled into view at 390 (Y1-home-why-block-2-scrolled-into-view.jpg): the text fits and ends inside the frame, so the clip v1 saw at 500 px is not reproduced at 390 (O). What 01-home-full-390.jpg shows instead is that blocks 2 to 4 render empty until scrolled into view (recorded in 3.3). The first draft's sentence that the text "wraps fully in the 390 shot" cited a shot that shows blank blocks, and is replaced. |

The 15 unsupported statements, one by one:
1. Bulk cards show no stock line and no button: **O**, 05-collections_buy-in-bulk-full-390.jpg, P3-dist-02.
2. Carousel "4 to 13 photos": **O**, counts from products.json (4 to 13); thumbnails in P1-shop-04 (4), P4-clinic-05-style-dropdown-closed (6 on W-401).
3. Style dropdown contents, Rag Rug 12 options, 5 sold out: **O**, option text in paths-log.json; sold-out flags in products.json (the dropdown itself shown closed; its opened list as screenshot: U, a native iOS picker is not capturable in emulation).
4. Screenshot 24 cited for $5 and USA row: **fixed**. The $5 now cites P1-shop-06 and the feed; the USA row cites P1-shop-06-ragrug-w278-spec-table.jpg (Rag Rug) and P1-shop-04 (StickyBack).
5. Other capacities: **O**, 4 spec-table shots, one per mat.
6. Cart "Calculate Shipping" and "Translation missing": **downgraded** on 15 Dec, then **upgraded back to O on 16 Dec** by the cart walk (section 12). Calculate Shipping is now cited to the FAQ answer (X7-faq-shipping-cost); "Translation missing" is v1-only, marked I, no longer asserted as O.
7. FAQ groups, ship-to, Canada, pickup, no returns: **O**, X7-faq-ship-country, -duties, -pickup, -returns. The Canada brokerage fee ($5 or $10 per package plus HST or GST) **is** in the duties answer; the first draft wrongly said it was not found. Corrected in 3.9 and KEEP 14.
8. Footer ship-from line and address: **O**, X3-home-footer-readable.jpg.
9. Contact attach-file and Hours & Location: **O**, P2-private-02, X2-contact-hours.jpg.
10. About: "mil spec", "650 jobs", "double digits", text only: **O**, P2-private-01-about-full.jpg (full page).
11. Draft finder links to Zorb diaper fabrics: **O**, 27 full-page shot and text; "indexed" is U.
12. Search "garage" 6 products + 2 posts: **O**, 31 text and P5-diy-02.
13. "One screen and a half": **corrected**. At 390 the price, size control and Add to cart need about two screens (P1-shop-04-pdp-top then the dropdown shot).
14. "Hidden pallet price": **I**.
15. "Console errors on every page": **O**, a cross-origin 403 on every page (errors saved); not a rendering failure. Response times are v1's curl, carried.
Also W-401's spec list: **O**, 3.8.
O4 (OPEN-WIDE) is not in this file's scope: the device split of the old site is U here too; the cards give no device data, and the old site's analytics were not available to this walk.

## 9. What I could not do
- **A real iPhone or network:** WebKit emulation only. Pop-up dismissal, native pickers (the Style dropdown opened), tap-target sizes on glass and Core Web Vitals are U.
- **Add to cart / cart tail:** was forbidden on 15 Dec; done on 16 Dec with approval (section 12). Still not done: a real delivered price (needs an address, which the walk may not enter), and a Canada or pallet order.
- **Blog index pages 3 to 6:** not walked (their 47 articles all were).
- **Reply time and who answers:** needs a sent form; none was sent.
- **Indexing status of the draft finder page** and its search traffic: not queryable here.
- **Contrast ratios:** judged by eye, not measured.
- **The closed modal on a real phone:** the Klaviyo close x did not dismiss in headless WebKit; the dialog was removed from the page for later shots.
- **Contact-Hours text** is read from the DOM; the screenshot shows the map error covering it.
- **Real-phone behaviour of the Why-block reveal** (blank until scrolled into view): inferred, not tested on a device.

## 10. Screenshot index
Folder `/home/claude/sorbents/open-walk/inhabit2/`, 286 images and 9 JSON data files, plus `text/` (87 saved page-text files: the visible text and every link of each of the 84 HTML pages re-fetched, the W-401 description tab, and the FAQ's full answer text). The 286 images: 274 from the first pass plus 12 Y shots from the fixes (Y1 Why blocks 5, Y2 W-401 description tab 4, Y3 W-393 traffic row 1, Y4 garage search with images loaded 2); one first-pass file was renamed (P4-clinic-05b-w401-page-foot-misnamed.jpg).
- **Core walk, 86 URLs:** `NN-slug-top-390.jpg` (86), `NN-slug-full-390.jpg` (85), `NN-slug-1440.jpg` (27; 1440 x 900 top of page).
- **Reader paths (P):** P0 teaser and bell (1); P1 shop buyer: landing, menu open and expanded, popup check, oil collection top and cards, four product pages each with top, closed dropdown, spec table, full page, empty cart (about 24); P2 private label: About full, Contact tabs, footer (5); P3 distributor: bulk collection top and cards, bulk Rag Rug top, dropdown, quote buttons, quote modal (5); P4 clinic: search, menu expanded, anti-slip collection top and cards, W-401 top, description, spec table, lower rows, full page (9); P5 DIY: garage search and results, universal collection, W-393 rolls top, dropdown, spec table, full page, FAQ expanded (8). Total P: 54.
- **Extras (X):** X1 FAQ all open (4); X2 Contact tabs: hours, FAQ, newsletter (3); X3 home footer and popup-closed (3); X4 W-401 top and buy block (2); X5 menu all groups (2); X6 404 (1); X7 FAQ answers (ship country, pickup, own carrier, returns, shipping cost, duties) and popup on load (7). Total X: 22.
- **Data (9 JSON):** `meta-1.json`, `meta-28.json`, `meta-40.json` (first 6,000 characters of text, title, status, height, errors, tel links), `paths-log.json` (option lists, spec rows), `extra-notes.json`, `faq-answers.json` (answers cut at 700 characters), `sitemap-urls.json`, `text-checks.json` (per page: tel, pdf, private label, OEM, OSHA, biodegrad), `fix-measure.json` (top-bar rows and height, chevron sizes, Why-block colours, W-401 tabs and phrase checks). Full text of every page: `text/`.
- **Scripts:** `/home/claude/sorbents/open-walk/tools2/` (walk.py, paths.py, extra.py, faq2.py, fix.py).
- **v1 (kept):** `INHABIT-v1.md`, its screenshots in `inhabit/` (26 files, 500 px).

---

## 11. Fixes applied (second read of v2: `checks/inhabit-v2-second-read.md`, 0 block, 6 fix, 9 minor)

| Item | How it was fixed |
|---|---|
| **F-1** Canada brokerage fee | Read the full FAQ answer (`text/pages_faq-all-answers-full.txt`): the flat $5 or $10 per package plus HST or GST **is** there, below the first screen of X7-faq-duties.jpg. 3.9 Duties row rewritten (O), section 8 item 7 corrected, KEEP 14 reworded (Canada: we handle taxes, duties and customs and charge the flat brokerage fee; the fee is only in the FAQ). |
| **F-2** Why blocks, Bensalem / North America cites, M2 | Shot each Why block scrolled into view (Y1-home-why-block-1 to -4). New fact in 3.3: blocks 2 to 4 render empty in a full-page capture until scrolled (01-home-full-390.jpg), real-phone behaviour marked I. The Bensalem and North America claims in 3.13 now cite `text/home.txt` and meta-1.json for the words, 01-top for the icon row and the Y1 shots for the block text. M2 rewritten with what is known (text fits at 390; the 500 px clip is not reproduced). The contrast row is corrected: measured 4.62:1 white on brown from the pixels, so v1's "low contrast" was the pop-up shade and is withdrawn (LEFT BEHIND 5 no longer cites contrast). |
| **F-3** W-401 description tab | Shot the description tab open at 390 (Y2-w401-description-tab-open-start, -mid, -lower, -full), saved its text (`text/W-401-description-tab.txt`), confirmed all five phrases ("3 liters", "residue", "most sanitary", "cross contamination", "blood, urine") are present (`fix-measure.json`). 3.8 rows re-cited, and a new row records that the strongest claims sit inside a tab (the spec table in the second tab); 4.4 repeats it. |
| **F-4** misfiled citations | P4-clinic-05-w401-top.jpg renamed P4-clinic-05b-w401-page-foot-misnamed.jpg; the W-401 path in 4.4 now lists X4-w401-top, P4-clinic-05-style-dropdown-closed and the Y2 shots. The "Oil Absorbing" cite no longer points at P4-clinic-04 (which shows that collection's text block and filter bar); it cites the collection page text files and 04-collections_oil-absorbing-mats-full-390.jpg. The P4-clinic-05 thumbnail cite in section 8 item 2 fixed. |
| **F-5** chevron and top bar | Measured in the DOM: drawer chevrons are 36 x 36 CSS px, below the 44 px floor (3.2 now says so); the top bar is four rows (3+3+2+2), about 89 px tall with the logo header starting at about 99 px (3.1 and LEFT BEHIND 3 corrected). |
| **F-6** KEEP / LEFT BEHIND reconciled | KEEP 11 now keeps topic and redirect and retitles or drops the articles whose titles carry "NFSI Certification", "Biodegradable" or "tariff-free". New KEEP 16 (Made in USA, led from Home), 17 (the "up to 90% recycled" line as a candidate, checked against Owl Numbers first), 18 (where the FAQ's order-status, how-to-order, sample and damage answers go: wazoodle.com help for single rolls, the Request-a-quote confirmation and contact page for quoted orders), 19 (no-returns and shipping-time terms: placed on Wazoodle for single rolls and as a terms line on Request a quote and Distributors; distributor terms U, for Sid). New LEFT BEHIND 19 ("In stock" labels) and 20 (the old policy pages as pages). LEFT BEHIND 9 now points to KEEP 14 and 18. |
| **m-1** arithmetic | Functional is 7 (30 to 36); groups add to 86; section 10 counts corrected: 286 images, 9 JSON, 87 text files. |
| **m-2** agents.md width | Stated in the header and 3.12: 32-agents.md-full-390.jpg is 2940 px wide (plain text); all other `-390` files are 1170 px. |
| **m-3** saved page text | Re-fetched 84 HTML pages and saved each page's text and links in `text/`; `text-checks.json` holds the per-page results: `tel:` 0, private label 0, whole-word OEM 0, OSHA 12 pages, PDF links 1 (an outside source in one blog article). The claims in 3.9, 4.2, 4.3 cite them. (Two sitemap entries are not pages: agents.md saved as plain text; products.json is the feed.) |
| **m-4** garage results shot | Noted in 3.10 that P5-diy-02 was taken before images loaded; added Y4-search-garage-top-images-loaded.jpg and Y4-search-garage-posts-section.jpg. |
| **m-5** server times | Marked I (carried from v1's curl) in 3.12. |
| **m-6** McMaster half | Marked I with its source in section 1. |
| **m-7** W-393 traffic row, contact form cite | Added Y3-w393-spec-traffic-row.jpg and cited it in 4.5; contact-form fields now cite 25-full-390.jpg and P2-private-02; the reply promise cites 25-top. |
| **m-8** finder page shade | Noted in 3.10 that the 27 top shot is under the pop-up shade. |
| **m-9** biodegradable counts | 3.11 states both counts: 21 of 84 saved pages carry the word in visible text (8 more than once); at HTML level every page carries it via the menu entry. The check in P13 must say which. |

Nothing in this pass changed a ruling. No form was sent, nothing was added to the cart, no account was made; the pop-up dialog was removed from the page, not filled in, for the Y shots.

---

## 12. Cart walk 16 Dec (Ashrey approved walking the old store's cart)

Method: Playwright, WebKit iPhone 13 emulation at 390 x 844 (scale 3) and Chromium 1440 x 900, against the live store, product `/products/sticky-back` (StickyBack W-280). Added one **36" x 50' Roll ($95.00, SKU AK-2053-Roll)** and one **Sticky Back Mat Sample ($5.00, SKU SB-Sample)** by the Style dropdown and Add to cart. Opened the cart, recorded every control, used the shipping calculator with the generic destination United States, New York, ZIP 10001, went to checkout and stopped at its first screen. Typed nothing into any checkout field, pressed no pay or submit button, entered no name, email, address, phone or payment. Then emptied the cart (`/cart/clear.js`, then "Your cart is empty" seen on both devices). Files: `inhabit2/Z1-mobile-*` and `Z1-desktop-*` (screenshots), `inhabit2/text/Z1-*` (page text, `Z1-*-cart-controls.json`, `Z1-shipping-rates-probe.json`). Scripts: `tools2/cart.py` to `cart5.py`. The scripts are the ones that drove it; the Z1 files are the record.

### 12.1 What happens on Add to cart (O)
- Add to cart on a product page goes **straight to the full /cart page** (no drawer, no mini-cart). Z1-mobile-04-after-add-36x50-390.jpg (the page after the second add).
- The cart icon in the header shows the item count (2).

### 12.2 The cart page, every control (O; Z1-mobile-05-cart-full-390.jpg, text/Z1-mobile-cart-with-items.txt, text/Z1-mobile-cart-controls.json)
In page order at 390:
1. Header cart icon with count badge, **Check out** button at top beside "Your cart" and "Subtotal $100.00".
2. Per line item: photo (the roll's photo; the sample's pour photo), product name "StickyBack Anti-Slip Absorbent Mats (W-280)" (same name for the roll and the sample), Style, Price, SKU, **quantity stepper** (minus, number field, plus), the line total, and a round **X remove** button.
3. **"Translation missing: en.cart.general.total_line_price"** printed on **every line item**, above the line total, in the page text (twice with two items). Confirmed O; v1 was right. It appears in the text at both widths.
4. **Notes box**: label "Enter any notes, shipping account numbers & zip codes or special instructions:" over a textarea (name `note`, placeholder "Special instructions"). This is where the FAQ's own-carrier answer sends people.
5. Subtotal ($100.00) and the line **"Taxes and shipping calculated at checkout"** ("shipping" is a link to the shipping policy).
6. **Calculate Shipping** text button, which opens a form: Country (a list of about 240 countries), State (US states, territories and armed-forces codes), ZIP code, and a Calculate Shipping button; the toggle then reads "Hide shipping calculator".
7. **Check out** button (second one, full width).
8. Express buttons: **Shop Pay** and **PayPal** (two side by side).
9. "Continue shopping" link.
10. Footer: the "Quick Info" lines (ships from Canada or USA, USD, no returns or exchanges), contact block, payment icons, policy links.
- **No discount or gift-card field** on the cart page. **No** estimated delivery date, no stock or lead-time text, no minimum-order or freight message, no free-shipping threshold, no upsell or "you may also like" row.
- A green notification bell with a red "1" (the store's push-notification widget) floats over the left edge of the cart at 390 and covers part of the second line item's photo and, lower, the shipping result message.
- Chromium 1440: same controls in a wider layout (Z1-desktop-22-cart-top-1440.jpg, Z1-desktop-23-cart-full-1440.jpg).

### 12.3 The shipping calculator, as seen (O; this is design brief P9's evidence)
- Filled with United States, New York, ZIP 10001 (Z1-mobile-12-calc-filled-390.jpg), pressed Calculate Shipping.
- **Result, both devices: "Sorry, we do not ship to this destination."** (Z1-mobile-13-calc-result-390.jpg, Z1-desktop-25-calc-result-1440.jpg; text/Z1-*-calc-result.txt). No rate, no carrier, no freight line, no price, no delivery time.
- Probed the same storefront endpoint the widget uses (`/cart/shipping_rates.json`) from the browser for seven generic destinations with the same cart: New York 10001, Pennsylvania 19020 (the warehouse's own town), California 90001, Texas 75001, Illinois 60601, Canada (Ontario) M5V 2T6, United Kingdom SW1A 1AA. **Every one returned HTTP 200 with an empty rate list** (`{"shipping_rates":[]}`; text/Z1-shipping-rates-probe.json). So the cart calculator showed no price for a US address, including the home state, nor for Canada.
- What that does and does not mean: the calculator gives no price for this cart in any tested destination. **I** (not settled): the rates are probably supplied some other way at checkout, or the rate set does not cover this cart; the empty list does not prove that checkout has no rates. The cause is **U**; it is settled only by entering a real address at checkout, which this walk may not do. Not tested: a roll-only cart, a different product, a quantity change.
- So the FAQ's instruction ("add to cart, then Calculate Shipping under Cart Total") **does not deliver a number** for a StickyBack roll plus sample to a New York ZIP. What a buyer is told at the cart is only "Taxes and shipping calculated at checkout".

### 12.4 Checkout, first screen only (O; Z1-mobile-31/32-checkout-first-*-390.jpg, Z1-desktop-31/32-checkout-first-*-1440.jpg, text/Z1-*-checkout-first.txt)
- The Check out button opens Shopify's one-page checkout on the store's own domain (`/checkouts/cn/...`), headed "SupAbsorb Tech" with the store logo area, **not** a separate checkout host.
- Order of the screen at 390: "Order summary" bar with **Total price $100.00**; Express checkout (Shop Pay, PayPal, Google Pay, Venmo); OR; **Contact** (email field, "Email me with news and offers" box, Sign in link); **Delivery** (Country/Region, first name, last name, company, address, apartment, city, state, ZIP, phone); **Shipping method**; **Payment** (credit card fields, Shop Pay, PayPal, "Use shipping address as billing address" ticked); a Shop-account "Save my information" prompt; Total "2 items USD $100.00"; **Pay now $100.00**; Terms and policies link.
- **Shipping method section reads only: "Enter your shipping address to view available shipping methods."** No delivery option, price or time is shown before an address is typed. The total is **$100.00 = the subtotal**: no shipping line, no tax line, no "calculated next step" line.
- **Carry-over:** Country, State and ZIP appeared already filled (United States, New York, 10001), taken from what the cart calculator had been given. Nothing was typed in checkout by the walk. (A cart calculator entry therefore pre-fills the checkout.)
- Delivery options and their prices are therefore **U**: they appear only after an address, which the walk may not enter. The first screen itself shows no freight or delivered cost.
- The 1440 checkout shows the same sections in two columns.

### 12.5 What this gives design brief P9 (freight and delivered cost)
1. The old cart and the first checkout screen **never show a delivered price**: the calculator replied "we do not ship to this destination" for every destination tried, and checkout shows $100.00 and "Enter your shipping address to view available shipping methods." The only place a buyer could meet a shipping figure is after typing a full address (U).
2. The FAQ sends buyers to a calculator that, in this test, gives them nothing. The old site's promise of a cart-side estimate is not kept. **The new site must not promise one** unless Wazoodle's checkout is shown to give a rate before an address (U for Wazoodle; test it).
3. Freight, pallet and trailer delivered cost does not exist in the cart at all: the cart holds no freight message, no lift-gate, no pallet or truckload line, no quote link. This confirms the premise that pallets and trailers are priced in the reply to the quote form.
4. Every old line carries "Translation missing" and the same product name for a $5 sample and a $95 roll; the sample line has no mark that it is a sample except its Style text. The new buy line should keep the Style/size in the name.
5. The notes box and its shipping-account wording stay the old store's only way to give an own-carrier account; KEEP 14 still needs the own-carrier option stated outside the cart.
6. No discount field, no delivery date, no stock count: nothing to carry from the cart except Check out, Shop Pay and PayPal (express).

### 12.6 Limits and tidy-up
- One product (StickyBack W-280), one sample and one roll, quantity 1 each. Other products' carts, other quantities and Canada were not added; the shipping probe used Canada and the UK addresses only as destinations.
- Emulation, not a real phone. The checkout screen was read only; no field was typed in, no pay or submit pressed, no account made.
- **Tidy-up:** the mobile and desktop carts were emptied (cart.js item count 2, then 0; "Your cart is empty" seen). One earlier desktop test session (the first run of `tools2/cart4.py`, which probed the shipping endpoint) added the same two items and closed without saving its cookie, so **that one cart could not be emptied from here**. It holds a sample and a roll, has no name, email or address, and expires on its own as an abandoned cart. It was never taken to checkout.
