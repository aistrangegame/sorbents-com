# Design brief (design-plan step 0) — superabsorbentmats.com
15 Dec 2026. What the design system must solve, each as a testable statement. Every later step (Blink, the score, the samples, the gate) is checked against this list. Sources in brackets.

## Who it serves (from the cards and the task count)
- Five readers: shop/plant floor; private label; clinic; don't-know-what-to-buy; distributor (Readers tblJKxB68bhIjg2vO). Email leans to distributors and procurement; plant-floor buyers mostly buy without writing (79 of 126 order lines are a single roll) (checks/task-count.md).
- Top tasks by thread count: price 53%, freight 22%, shipping abroad 16%, place an order 12%, become a supplier 11%, check an order 11%, match a part number 10%, documents 7%, find the right mat 7%, stock and lead time 6% (checks/task-count.md; counts are a floor).
- The belief to turn: from "a catalogue commodity, and maybe no one answers" to "this is where sorbents are made; tell them the spill and the scale" (recognition-document.md, belief turn).
- Device: phone first; Ashrey's iPhone runs iOS 18, so nothing may depend on scroll-driven CSS (WALK harvest 17).

## The problems, each testable
P1. **The fastest honest route to a price.** No prices on the site (AS Decision recIc2PmHppdJJylU). Test: on a 390 px phone, from Home, a buyer reaches a real price in three taps or fewer (product card → Wazoodle listing), and the quote form states "a price within one business day".
P2. **The spill router never dead-ends.** "What spilled, and where" → one or two mats with a plain why, a sample route and a person. Test: every fluid × place pair (oil, water, chemical, body fluids × shop floor, walkway, track, ground, clinic) gives a result or an honest "ask Sid" with the quote card; works with no script (plain links).
P3. **One spec block, every number with its unit and size.** Test: no number without its unit and the size it applies to; every number traces to a Sorbents Facts id; the table reads in a sensible order to a screen reader; W-401's full table is the model (INHABIT keep list).
P4. **An open data room.** Documents open with no form in front; only files marked Faces out = Yes (Facts recJz76VtaoRCSZGP). Test: each document downloads in one tap and shows its type, size and date.
P5. **The person is one thumb away.** Sid named and pictured; call, email and quote within reach on every page. Test: at 390 px, a contact action is reachable from any scroll position without scrolling back; targets 44 px.
P6. **"Is anyone there?" answered.** The reply promise (one business day) shown at the quote form and the contact strip (FAHRT 19d30bd61253de7f; Saltex's 27-day wait).
P7. **Buy-to-resell door.** Distributors and private-label buyers reach their page from Home in one tap; the quote form takes the part number or spec they use now. Test: tap count from Home; field present.
P8. **Shipping abroad.** The quote form says we ship outside the US and asks the country (AS Decision recciExurL5lU6BDf). Test: present on the form.
P9. **Show how a mat works.** Layers, absorption, rain on the outdoor mat, the track between rails: explained by picture first, prediction before reveal where it helps (experience-emergence step 4). Test: each explanation has a finished still as default and a reduced-motion twin; the claim it shows is a Facts row.
P10. **Proof without badges.** No certifier marks; NFSI said "tested to … (2022)"; old photos cropped clear of badges and logos (AS Decisions rec6285bVl0EtBmBE, recwWqIbT7btEtCuu). Test: claim check on every sample page.
P11. **The floors as a minimum, never a style.** Body about 20 px, labels ≥16 px, 44 px targets, 4.5:1 contrast, 200% zoom with no sideways scroll, a reduced-motion twin, light and dark. Test: tools/checks.py passes plus VoiceOver and real-iPhone reads.
P12. **House and brand.** Sorbents the house, SupAbsorb Tech the mat brand; shares structure and the token mechanism with the house's other hand-built sites, never Wazoodle's warm look (map.md, site-wide). Test: tokens in one file; brand values only in the primitive and semantic layers.
P13. **The Wazoodle crossing is named.** A handoff card before the jump ("You'll buy this roll on Wazoodle, our sister store, from the same maker") (Blink K1; marked by Ashrey). Test: present on every buy action.
P14. **Phone weight and speed.** About 250 KB for content pages and 400 KB for signature pages (READ-ui-type-build.md); nothing heavy before the first screen. Test: measured on each sample.
P15. **Real media first.** Product photos from the May 2025 Drive library; film shot later, briefed from the system (AS Decision recwWqIbT7btEtCuu). Test: every product picture is a real photo of that product; drawings only where a camera can't show it.
P16. **Truth by construction.** Every number renders from Sorbents Products and Facts by id; the Industries Proof text is never the source; products with "Needs truth" (W-428, W-490, W-713) show only their own facts (WALK, decided list). Test: build fails on a number with no unit, size or Holds row.

## The picture and motion slots the map already asks for (map.md)
Home: a drawn spill moving through floor, track and ground; the drop lands and the mat takes it in, once. Products: a real close-up and a hand pressing it; the card lifts under a finger. Request a quote: Sid with a line in his voice; a calm confirmation naming the reply day. Distributors: the data room as a shelf of sheets. Private label: scale, roll to pallet to trailer. Oil and gas: predict, then rain fades while oil stays. Mining: the mat rolls out under the machine. Railroad: track cross-section, a drip lands. Plants: a floor plan, pins drop. Automotive: oil drips from a lift and stays. Environmental: socks ring a spill. Construction: a leak meets the mat. Healthcare: a spill meets the mat and does not spread. Our story: Sid's hands; a timeline that draws.
Each slot is a candidate for Blink, not a decision.

## What the system is judged against
The old store (INHABIT.md), two in-field benchmarks (OPEN-WIDE.md, step 2), and this list. A variation that fails any of P1 to P16 is not shown.
