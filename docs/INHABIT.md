# INHABIT (v2): superabsorbentmats.com walked as its five readers
design-emergence, The full pass, step 1 (Inhabit). Walked 15 Dec 2026. Replaces INHABIT-v1.md (kept beside it). Fixes F1-F4 and M1-M2 of `checks/inhabit-openwide-second-read.md` (section 8).
Brief: recognition-document.md, map.md, the five reader cards (Sorbents base appaBpalKILJViAqr, table tblJKxB68bhIjg2vO; the base has no skills, so none were read), checks/task-count.md.

**Phone width used: 390 x 844 CSS px, device scale 3, WebKit with iPhone 13 emulation** (Playwright). v1 used 500 px; every v1 "tight at 500" item has been re-read at 390 here. Desktop: Chromium 1440 x 900 (device scale 1), top-of-page shots for the 27 core URLs (home, 8 collections, 13 products, 5 pages).
Limits of the method: this is emulation on a cloud machine, not a real iPhone on a mobile network. Core Web Vitals, real Safari scroll behaviour and font rendering on device are not measured (U).
Public pages only. Nothing was submitted, signed in or bought, no account was made, nothing was added to the cart (the cart was only opened, empty). The quote form was opened and closed without sending. No customer contact details are copied here; the one company phone, fax and street address printed in the live footer are not repeated.
Marks used on every fact: **O** observed (screenshot file named, or page text read from the live DOM and saved in `inhabit2/meta-*.json`, with the screenshot beside it); **I** inferred (reason given); **U** unknown (what would settle it); **L** left behind (true of the old site, ruled out of the new one).
Screenshots: `/home/claude/sorbents/open-walk/inhabit2/` (281 files, section 9). File names are quoted without the folder.

---

## 1. The mechanism (one sentence)

**superabsorbentmats.com is a Shopify roll-by-roll storefront that sorts by product name and lets a card pay, where the nearest neighbour it is not is McMaster-Carr's sorbent-rug category, which sorts by spill, form, width and capacity and shows the numbers before it shows a button.**

---

## 2. Coverage: what was walked

**86 URLs walked at 390 (top-of-page and full-page shot each, 85 full-page: the products.json feed is a data file with no full-page capture), 27 of them also at 1440.** 100% of the sitemap's HTML pages. Sources of the list: `/sitemap.xml` and its six child sitemaps (agentic discovery, products, pages, collections, blogs, articles), `/products.json`, the menu, the footer, the Contact tabs, the FAQ, the policies.

| Group | URLs | Walked | Files (prefix NN, then `-top-390.jpg`, `-full-390.jpg`, `-1440.jpg` where wide) |
|---|---|---|---|
| Home | 1 | 1 | 01-home |
| Collections (sitemap) | 8 | 8 | 02 frontpage, 03 anti-slip-mats, 04 oil-absorbing-mats, 05 buy-in-bulk, 06 fine-fiber, 07 stickyback-adhesive, 08 natural-sorbents, 09 universal-absorbents |
| Products (products.json) | 13 | 13 | 10 railroad-mat-track-rug (W-281), 11 spill-matting-w-barrier (W-282), 12 ragrug (W-278), 13 sticky-back (W-280), 14 BSM bulk, 15 Rag Rug bulk, 16 Ultra HD bulk, 17 StickyBack bulk, 18 W-401, 19 W-393 rolls, 20 W-393 pads, 21 socks, 22 corn cob |
| Pages | 5 | 5 | 23 about-us, 24 faq, 25 contact-us, 26 thank-you, 27 t8-sorbents-mats-finder-design |
| Blog index | 2 | 2 (page 1 and 2 of 6; pages 3-6 not walked, see 8) | 28, 29 |
| Articles | 47 | 47 | 40 to 86 |
| Functional | 6 | 6 | 30 cart (empty), 31 search "garage", 32 agents.md, 33 refund-policy, 34 shipping-policy, 35 privacy-policy (iubenda link in footer, the page on this site was walked), 36 terms-of-service |
| Feed and error | 3 | 3 | 37 policies/contact-information (404), 38 products.json (no screenshot of value, text read), 39 a made-up URL (404) |
| **Total** | **86** | **86** | plus reader-path shots P0-P5 and extras X1-X7 (section 6) |

Not reached: none returned an error except the two deliberate 404 probes. Not walked: blog index pages 3 to 6 (the 47 articles themselves, which they list, were all walked), the third-party iubenda privacy and cookie pages (off-site), the `/.well-known/ucp` and `/api/ucp/mcp` endpoints named in agents.md (machine endpoints, not pages), and the cart with an item in it (rule: no adding to cart; see 8).

---

## 3. Facts of the old site, with conditions

### 3.1 Size and structure
| Fact | Mark | File / condition |
|---|---|---|
| Platform Shopify (Empire-style theme, "Powered by Shopify", Shop Pay instalments line on every product page, Klaviyo newsletter, Elfsight FAQ widget, Google Maps embed, a quote app) | O | page text and DOM; footer in X3-home-footer-readable.jpg |
| 13 products live in products.json; 9 by-the-roll listings, 4 "Buy in BULK" listings (StickyBack, Ultra HD, Rag Rug, BSM) | O | 38-products.json-top-390.jpg; the feed read directly |
| The July 2026 list for the new site has products the old store lacks (W-428, W-490, W-713, W-618, W-445, W-446, W-649) | O for "not in the feed"; the July list is v1's source (carried) | products.json |
| 8 collections; the "frontpage" collection holds one product (Ultra HD W-281) | O | 02-collections_frontpage-top-390.jpg |
| W-401 sits in four collections at once: Oil Absorbing, Anti-Slip, StickyBack adhesive, Universal; there is no healthcare collection | O | 03, 04, 07, 09 (text of each collection read; names confirmed) |
| Blog "News": 47 articles in the sitemap (v1 said 48), dated 10 Oct 2023 to 1 Nov 2025 (all 47 dates read); nothing newer, so 13 months silent on 15 Dec 2026 | O | 28-blogs_news-top-390.jpg; dates read from article pages 40-86 |
| 5 pages in sitemap (About, FAQ, Contact, Thank you, a draft finder); `/agents.md` is also listed in the sitemap | O | 23-27, 32 |
| Total indexable URLs: 76 (home + 8 collections + 13 products + 5 pages + blog index + 47 articles + agents.md) | O | sitemap child files, `inhabit2/sitemap-urls.json` |
| Top bar on every page: ten links to sister sites, three rows on a phone, ahead of the logo | O | 01-home-top-390.jpg (and every other top shot) |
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
| Menu controls: chevron buttons are about 44 px wide in the drawer; the bell sits over the lower menu rows | O | P4-clinic-02 (bell covers "Blog" and "Contact Us" rows) |

### 3.3 Home
| Fact | Mark | File |
|---|---|---|
| Hero: railroad-workshop photo, "Absorbent Mats for Spills", one button to the oil collection | O | 01-home-top-390.jpg |
| Four icon claims, including "Made in North America" | O | 01-home-full-390.jpg; text in meta-1.json |
| Four mat cards (StickyBack, Rag Rug, Rail Road, Barrier Spill) on material close-ups; the StickyBack card carries the theme's placeholder sentence ("Use this section to welcome customers to your store...") | O | 01-home-full-390.jpg |
| Four "Why SupAbsorb Tech?" colour blocks (green, brown, brown, green) with no link and no image | O | 01-home-full-390.jpg; DOM: the four are `promo-block--placeholder`, zero links |
| The "Affordable Pricing" block sets light text on brown; contrast below 4.5:1 | I (judged by eye and from the brown/tan values; not measured with a contrast tool) | 01-home-full-390.jpg; P1-shop-02-home-scrolled-popup-check.jpg shows the block under the pop-up shade |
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
| Description claims: absorbs blood, urine, saline, vomit; a 31" x 40" pad "absorbs 3 liters"; "leakproof and waterproof"; peels up "without leaving a residue"; "the most sanitary method for OR clean up"; "can reduce cross contamination"; tear perforations every 20" and 15" | O (text) | 18 text; P4-clinic-06 |
| Spec table: Weight Heavy; Recycled 51% or more; **Absorbency up to 95 L per roll**; Origin USA; Antimicrobial No; Colour Grey; Flammability "Flame Resistant, will melt and self-extinguish"; Fluid Water; Bodily Fluids; Incinerable Yes; Industry Healthcare, Industrial; Intended use indoor on concrete, vinyl, linoleum, tile, laminate; Perforated 15" x 20" sections; Traffic light foot traffic, one time use; UV No; Sold as 1 roll; Weight 20 lbs; Composition polypropylene + proprietary backing | O | P4-clinic-07-w401-spec-table.jpg and -08 (lower); rows in paths-log.json |
| A search for "leakproof absorbent floor mat surgery" returns 12 results with W-401 first, so the clinic reader can find it by words | O | P4-clinic-01-search-surgery.jpg |
| Disposal wording, Made in USA line near the buy block, thickness, a non-skid sibling (W-649) | O for "not on the page"; W-649 is not in the feed | 18, products.json |
| The "no residue" claim meets the card's ruling that residue is answered only if a Facts row holds it | O (the claim is live); ruling carried from the card | 18 text vs reader card 4 |

### 3.9 Contact, FAQ, policies
| Fact | Mark | File |
|---|---|---|
| Contact has four tabs: Email Us (the form), Hours & Location, FAQ, Newsletter Signup | O | X2-contact-faq-tab.jpg (shows the tab strip) |
| Email form: Name, Email, Message, Attach File (drop or choose), Submit. Placeholder typo "exmaple@domain.com". Reply promise "as soon as possible" with "we receive a lot of inquiries... please bear with us". No field for spec, volume, country, part number | O | 25-pages_contact-us-top-390.jpg; form text in meta-1.json |
| The phone number is plain text, not a `tel:` link (checked on all 86 pages, zero `tel:` links) | O | DOM check, meta-1/28/40.json; 25-...-top-390.jpg |
| Hours & Location tab: a Google map that shows "This page can't load Google Maps correctly" and a "for development purposes only" watermark; the street address and "10 am to 5 pm EST Monday-Friday" are in the page's text but sit behind the error box | O | X2-contact-hours.jpg (error); hours text from the page DOM |
| The Contact FAQ tab embeds the same FAQ widget | O | X2-contact-faq-tab.jpg |
| FAQ: three groups (Orders 12 questions, Shipping 10, Returns 3), 25 entries, search box; copy is the fabric store's ("fabrics", "mystery" wording, "support@wazoodle.com" in the own-carrier answer); two questions repeat in Orders and Returns, so 23 unique | O | X1-faq-all-open-top.jpg, X7-faq-own-carrier.jpg; answers in faq-answers.json |
| No FAQ question about choosing a mat, spill type, capacity, SDS, private label, bulk or distributors | O | full list of 25 questions in faq-answers.json |
| "Do you ship to my country?": "We ship to every country except for China" | O | X7-faq-ship-country.jpg |
| Shipping cost: add to cart, then Calculate Shipping under Cart Total with state and zip | O (instruction text) | X7-faq-shipping-cost.jpg |
| Duties: not included in the price; Canada orders: "We handle ALL taxes, import duties, customs & brokerage fees". (v1's "$5 or $10 brokerage fee" was not found anywhere on the site this walk) | O; v1's fee amount U | X7-faq-duties.jpg |
| Local pickup at the warehouse is offered | O | X7-faq-pickup.jpg |
| Own carrier: contact us so the option can be activated, put carrier details in the cart notes | O | X7-faq-own-carrier.jpg |
| Returns: "Sorry we don't accept any returns" (also the refund policy, and the footer on every page) | O | X7-faq-returns.jpg; 33 |
| Shipping policy: "within 1 to 3 days", open Monday to Friday 10 am to 5 pm Eastern | O | 34-policies_shipping-policy-top-390.jpg |
| Footer on every page: "All orders ship out from our facilities in either Canada or USA"; USD; no returns; mobile, fax, email, a Bensalem PA address; payment-method icons; blog, search, privacy, cookie, terms, refund, shipping links | O | X3-home-footer-readable.jpg |
| Cart (empty): "Your cart is empty" and a continue-shopping link. v1 saw a $5 sample line with "Translation missing: en.cart.general.total_line_price", a Calculate Shipping control and a notes box about shipping account numbers | O for the empty cart; v1's three cart items are carried as I here (not re-seen: the rule forbids adding to the cart) | P1-shop-08-cart-empty.jpg, 30-cart-top-390.jpg |

### 3.10 About, the draft page, search, agents.md
| Fact | Mark | File |
|---|---|---|
| About is the fabric house's text: "over 100 years of experience", astronauts, a Winter Olympics torch, "mil spec", "650 jobs", growth "by double digits every year since 2007". Text only, no photo, no person, no mention of capacity, lines, sorbent specs, private label or distributors | O (whole page read via DOM; page is short) | P2-private-01-about-full.jpg |
| The draft "T1 - Sorbents Mats Finder Design" is live at `/pages/t8-sorbents-mats-finder-design` and in the sitemap. Eleven industry tabs (Agriculture & Gardening ... Pet Care); each area card links to W-numbers of Wazoodle fabrics (W-231, W-229, W-350, W-516) with copy about organic cotton, Zorb, cloth diapers and baby skin | O (text and the sitemap entry) | 27-pages_t8-sorbents-mats-finder-design-top-390.jpg and -full-390.jpg |
| "Indexed" by search engines | U (in the sitemap; whether Google indexes it was not queried) | |
| Search "garage": 8 results (6 products, 2 posts: "Absorbent Mats for Auto/Vehicle Leaks", "Home Spill Solution - Absorbent Universal Corn Cob Socks"); no pages | O | 31-search_q-garage-top-390.jpg; P5-diy-02-search-garage-results.jpg |
| `/agents.md` is a Shopify-generated agent shopping guide (UCP, Shop skill); it is public and linked from the sitemap | O | 32-agents.md-top-390.jpg |
| Thank-you page exists in the sitemap | O | 26 |

### 3.11 The blog (the part v1 skipped)
| Fact | Mark | File |
|---|---|---|
| 47 articles, 10 Oct 2023 to 1 Nov 2025, authors shown as named staff (one article is by Sid Sharma, a Jan 2025 corn cob socks post; most by one marketing author) | O | 28, 29, 63 |
| Some articles do speak to the readers the site's navigation ignores: "Why Wholesalers Should Sell StickyBack Anti-Slip Absorbent Mats" (distributor), "U.S.-Made Technical Absorbents: Consistent, Compliant, and Tariff-Free" (calls the company a "manufacturing partner"; "No Tariff Exposure"), "Surgical Cleanliness: How Leakproof Mats Are Revolutionizing Operating Rooms" (clinic), "The Ultimate Guide to Choosing the Right Absorbent Mat for Your Industry" (an industry router in prose: automotive, healthcare, food, retail), "Absorbent Mats for Auto/Vehicle Leaks" (DIY) | O | 47, 76, 70, 67, 58 |
| None of these is linked from the menu, home or any product page (the menu has "Blog" only) | O | menu shots; DOM links read |
| Claims in articles meeting the rulings: "tariff-free" and "No Tariff Exposure" (76), "NFSI Certification" in the title (71), "Biodegradable" in titles (77, 86), "OSHA" in 12 pages | O | titles and text in meta-40.json |

### 3.12 Speed and behaviour
| Fact | Mark | Condition |
|---|---|---|
| Server response: home 0.48 s / 250 KB HTML; Rag Rug page 0.52 s / 306 KB HTML | O (carried from v1 curl; not re-run) | cloud machine |
| Full-page captures needed scrolling to trigger lazy images; with scrolling every image loaded | O | walker scrolls 700 px steps |
| Console: every page logs a cross-origin 403 error (a font or script blocked); no error stops a page rendering | O | errors array in meta files |
| Horizontal page overflow at 390 (whole page wider than screen): none on any of 86 pages; the spec table's inner clip is the only overflow found | O | `overflowX` false on all pages; P4-clinic-07 |
| Core Web Vitals on a real phone | U | would need a real iPhone or CrUX data for the domain |
| Keyboard, screen reader behaviour, reduced motion | U | not tested in Inhabit (Refine step) |

### 3.13 Claims on the old site that meet a ruling (listed, not judged)
| Claim as seen | Where | Ruling it meets | Mark |
|---|---|---|---|
| "Made in North America"; "entirely in North America... local Bensalem facility"; "manufacturer direct from our Bensalem facility" | Home (icon row, Why blocks) | origin is "Made in USA"; no Bensalem in claims | O (01) |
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
*Path walked:* home -> About (P2-private-01-about-full) -> Contact email tab (P2-private-02-contact-email-tab) -> Hours & Location (X2-contact-hours) -> FAQ tab (X2-contact-faq-tab) -> footer (P2-private-06-footer-contact). The arrival by search for "US manufacturer sorbent private label" is constructed (I); nothing on the site contains those words (checked by text search of all 86 pages: "private label" 0 hits, "OEM" 0 hits).
*Works (O):* article 76 ("manufacturing partner", US supply chain, "regulatory assurance") is the one page that speaks to this reader, but nothing links to it. "Attach File" on the Contact form lets a converter send a spec sheet (P2-private-02). The size-coded SKUs (RR24-150, TM58-80, BSM36-100-8) read as a line card (P3-dist-05).
*Fails (O):* About is a fabric house's history (P2-private-01), not sorbent capacity or lines; Contact has no spec, GSM, volume or country field and promises only "as soon as possible"; prices and "Don't Pay Retail" set a retail anchor; the oil collection tells end users to skip resellers, which is this reader's own trade (04 top).
*Missing:* a private-label page, spec sheets, GSM beside tested capacity, a reply promise, a name.

### 4.3 Distributor (card 5)
*Path walked:* home -> menu -> BULK Buy collection (P3-dist-01, -02) -> Rag Rug bulk page (P3-dist-03-bulk-ragrug-top, -style-dropdown-closed, -04-bulk-quote-buttons) -> Get a quote modal (P3-dist-05-quote-modal; closed unsent).
*Works (O):* the "Buy in BULK" lane exists with Pallet and Truckload choices and an "Add to quote" (P3-dist-04); W-numbers and part-code SKUs; the Pennsylvania address in the footer (X3); a consistent photo set per product; article 47 is written for wholesalers.
*Fails (O):* no downloads found (no spec sheet, SDS or image pack named in any page text; no link to a PDF, download, SDS or spec file on the six key pages checked in the DOM: home, W-280, W-401, About, Contact, bulk collection), spec data only as an HTML table in two formats; a truckload priced at a flat $5,000 reads as a placeholder; the quote modal takes name, email, phone and a number only (P3-dist-05); the instalment line under it prints "from $22.38/mo" (I: derived from a hidden pallet price); "buying from resellers" tells them the maker sells around them; only 13 of 15 products exist.
*Missing:* a distributors page, a data room without a form, terms, a part-number field, the "do you sell to end users" answer.

### 4.4 Clinic or vet buyer (card 3)
*Path walked:* search "leakproof absorbent floor mat surgery" (P4-clinic-01-search-surgery) -> home -> menu with StickyBack/AntiSlip expanded (P4-clinic-02) -> anti-slip collection (P4-clinic-03, -04) -> **W-401 page** (P4-clinic-05-w401-top, -06-w401-description, -07-w401-spec-table, -08-w401-spec-table-lower, -09-w401-full; X4-w401-top, X4-w401-buy-block).
*Works (O):* the words "healthcare", "surgical centers", "veterinary clinics", "operating theater" are on W-401's page (18); the search finds it first (P4-clinic-01); its spec table is the best on the site (3.8): capacity per roll, perforation size, flame behaviour, fluids, floors, traffic, one-time use, incinerable.
*Fails (O):* nothing on home or in the menu says healthcare, clinic or vet; W-401 is filed under StickyBack/AntiSlip beside forklift mats and under Oil Absorbing (P4-clinic-02, 04), with a menu label that gives no clue; the page opens at a $10 sample price; the table runs off the right edge at 390 (P4-clinic-07); the intro has a broken sentence (18); no disposal line, no thickness, no sibling W-649; claims like "most sanitary" and "no residue" are live (3.13).
*Missing:* a healthcare door; W-649; a line on disposal (waits for Sid per rulings); a person.

### 4.5 DIYer (card 4)
*Path walked:* search "garage" (P5-diy-01-search-garage, -02-search-garage-results) -> universal collection (P5-diy-03-universal-collection) -> W-393 rolls page (P5-diy-04-w393-rolls-pdp-top, -style-dropdown-closed, -spec-table, -pdp-full) -> FAQ (P5-diy-05-faq-expanded; X1-faq-all-open-*; X7-faq-*).
*Works (O):* samples at $5 to $10 on every by-the-roll page (option lists); small sizes exist (StickyBack 3" and 6" strips, Rag Rug 18" x 50'); search returns garage posts (31); prices are visible so a small buyer can decide alone.
*Fails (O):* nothing helps choose between the mats; the product names (BSM, UltraHD Barrier, W-393) mean nothing to them; "industrial", "pallet", "truckload" everywhere; W-393 says "Not Recommended for Foot Traffic" in its table (P5-diy-04 spec rows) which a garage buyer would need up front; the FAQ covers orders and shipping only; the overlays cover the screen; no person offered.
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
11. **Buyer-word titles and the 47 articles' topic coverage** ("StickyBack Anti-Slip Absorbent Mats", "Absorbent Mats for Auto/Vehicle Leaks", "Surgical Cleanliness...", "Why Wholesalers Should Sell StickyBack..."). *Why:* these are the indexed doors in; their URLs need 301 redirects, not 404s, on the move.
12. **A search-by-word box that finds products and posts** (P4-clinic-01: 12 hits for a surgery phrase). *Why:* the only route by which a clinic reader finds W-401 today.
13. **The "Buy in BULK" size-and-pack grid** (Pallet of 8 or 40 rolls, by width): the packs per pallet answer Auto Haus's pallet question. Keep the facts; drop the prices.
14. **A published ship-to answer** (every country except China; Canada handled duties paid; local pickup; own-carrier option). *Why:* 16% of buyer threads ask about shipping abroad; the old answer exists in the FAQ and is useful, though buried and in the fabric store's words.
15. **Opening hours stated** (10 am to 5 pm Eastern, Monday to Friday). *Why:* it answers "is anyone there"; today it hides behind a map error (X2-contact-hours).

## 6. LEFT BEHIND: what we deliberately drop, and why

1. **Prices on the site** (sample prices as the arrival number, $248 to $10,000 pallet and truckload variants, the flat $5,000 truckload, the instalment line). *Why:* ruling: prices are quoted in conversation; the arrival price is wrong for a roll and the placeholder truckload invites distrust.
2. **The newsletter modal, teaser bubble and notification bell** (X7-faq-popup-on-load, P1-shop-02). *Why:* the modal grabs taps and blocks the menu; the bell and teaser cover content on every phone screen; the reader came to find a mat, not to sign up.
3. **The ten-link top bar of sister sites** above the logo (three rows at 390). *Why:* pushes the page down by about 100 px on a phone and sends buyers away; the new site links to Wazoodle only where it matters (buy by the roll).
4. **Product-name-only navigation with duplicated entries** (BSM and Spill Matting Barriers, RagRug and Rag Rugs). *Why:* it assumes the reader already knows our names; the new site routes by spill, place and what you are trying to do.
5. **The home page of colour blocks and dead tiles** (four text-only "Why" blocks, three unlinked industry tiles, the placeholder sentence on the StickyBack card). *Why:* nothing to tap; the tan-on-brown block fails contrast (I).
6. **"Made in North America", the Bensalem-facility claims, the ship-from-Canada-or-USA footer, "Made in USA" on Rag Rug.** *Why:* rulings on origin and ship-from.
7. **Reseller-bashing, competitor comparisons and "Don't Pay Retail".** *Why:* never against our own customers; no comparisons.
8. **"Biodegradable", "bio-based", "certified" (NFSI), OSHA, "most sanitary", "no residue", "tariff-free", "mil spec", astronauts, the Olympic torch.** *Why:* claims that meet rulings or have no source; some are the fabric house's story.
9. **The fabric store's FAQ copy** (fabrics, support@wazoodle.com, "mystery"). *Why:* wrong business for these readers.
10. **The draft finder page** with diaper-fabric links, and the T1/T8 name mismatch. *Why:* wrong products, unfinished, in the sitemap.
11. **One dropdown that mixes sample, widths and bags with sold-out sizes inside it.** *Why:* the buyer cannot compare; sizes become visible choices on Wazoodle.
12. **A single capacity number with no roll size** (21, 25, 55, 39 gal). *Why:* meaningless without the size; per-size capacity comes from the Products table.
13. **The logo and NFSI badges burned into the photographs.** *Why:* the badge claim is "tested to", not "certified", and a burned-in logo cannot be changed; keep the photographs, redraw the marks as live elements.
14. **The map embed that errors** ("can't load Google Maps correctly", "for development purposes only"). *Why:* it hides the address and hours behind an error box.
15. **A contact form with three fields and "as soon as possible".** *Why:* replaced by Request a quote with spec, part number and country, and a stated one-business-day reply.
16. **A plain-text phone number.** *Why:* it becomes a tap-to-call link.
17. **The "Calculate Shipping"-only path for pallets** (card-1 asked about pallet delivery and a lift gate). *Why:* freight is answered in the quote.
18. **The "Translation missing" label in the cart** (seen in v1, I here). *Why:* a theme bug; the cart moves to Wazoodle.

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
| **M2** | Screenshot 07's clipped text not recorded | v1's 07 file is kept in `inhabit/`. This walk re-shot the block (01-home-full-390.jpg). I did not re-find the clip at 390: the block's text wraps fully in the 390 shot; the clip was a 500 px effect or a truncation setting. Marked U (not reproduced at 390). |

The 15 unsupported statements, one by one:
1. Bulk cards show no stock line and no button: **O**, 05-collections_buy-in-bulk-full-390.jpg, P3-dist-02.
2. Carousel "4 to 13 photos": **O**, counts from products.json (4 to 13); thumbnails in P1-shop-04 (4), P4-clinic-05 (6).
3. Style dropdown contents, Rag Rug 12 options, 5 sold out: **O**, option text in paths-log.json; sold-out flags in products.json (the dropdown itself shown closed; its opened list as screenshot: U, a native iOS picker is not capturable in emulation).
4. Screenshot 24 cited for $5 and USA row: **fixed**. The $5 now cites P1-shop-06 and the feed; the USA row cites P1-shop-06-ragrug-w278-spec-table.jpg (Rag Rug) and P1-shop-04 (StickyBack).
5. Other capacities: **O**, 4 spec-table shots, one per mat.
6. Cart "Calculate Shipping" and "Translation missing": **downgraded**. Calculate Shipping is now cited to the FAQ answer (X7-faq-shipping-cost); "Translation missing" is v1-only, marked I, no longer asserted as O.
7. FAQ groups, ship-to, Canada, pickup, no returns: **O**, X7-faq-ship-country, -duties, -pickup, -returns; the v1 brokerage fee amount is not found and is marked U.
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
- **Add to cart / cart tail:** forbidden by the brief. The cart's shipping and notes controls are therefore not re-seen (v1 only).
- **Blog index pages 3 to 6:** not walked (their 47 articles all were).
- **Reply time and who answers:** needs a sent form; none was sent.
- **Indexing status of the draft finder page** and its search traffic: not queryable here.
- **Contrast ratios:** judged by eye, not measured.
- **The closed modal on a real phone:** the Klaviyo close x did not dismiss in headless WebKit; the dialog was removed from the page for later shots.
- **Contact-Hours text** is read from the DOM; the screenshot shows the map error covering it.

## 10. Screenshot index
Folder `/home/claude/sorbents/open-walk/inhabit2/`, 281 files (274 jpg, 5 json, the rest scripts' outputs):
- **Core walk, 86 URLs:** `NN-slug-top-390.jpg` (86), `NN-slug-full-390.jpg` (85), `NN-slug-1440.jpg` (27; 1440 x 900 top of page).
- **Reader paths (P):** P0 teaser and bell (1); P1 shop buyer: landing, menu open and expanded, popup check, oil collection top and cards, four product pages each with top, closed dropdown, spec table, full page, empty cart (about 24); P2 private label: About full, Contact tabs, footer (5); P3 distributor: bulk collection top and cards, bulk Rag Rug top, dropdown, quote buttons, quote modal (5); P4 clinic: search, menu expanded, anti-slip collection top and cards, W-401 top, description, spec table, lower rows, full page (9); P5 DIY: garage search and results, universal collection, W-393 rolls top, dropdown, spec table, full page, FAQ expanded (8). Total P: 54.
- **Extras (X):** X1 FAQ all open (4); X2 Contact tabs: hours, FAQ, newsletter (3); X3 home footer and popup-closed (3); X4 W-401 top and buy block (2); X5 menu all groups (2); X6 404 (1); X7 FAQ answers (ship country, pickup, own carrier, returns, shipping cost, duties) and popup on load (7). Total X: 22.
- **Data:** `meta-1.json`, `meta-28.json`, `meta-40.json` (page text, title, status, height, errors, tel links), `paths-log.json` (option lists, spec rows), `extra-notes.json`, `faq-answers.json`, `sitemap-urls.json`.
- **Scripts:** `/home/claude/sorbents/open-walk/tools2/` (walk.py, paths.py, extra.py, faq2.py).
- **v1 (kept):** `INHABIT-v1.md`, its screenshots in `inhabit/` (26 files, 500 px).
