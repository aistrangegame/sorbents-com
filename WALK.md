# superabsorbentmats.com walk file (repo and Worker: sorbents-com)
The single source for where this build stands. A new session starts here. Updated 15 Dec 2026, after the audit (checks/audit-stages-0-4.md) and the stage 1 second read (checks/stage1-second-read.md).

## How a stage closes
A stage closes only when all four are true:
1. Its output exists (a file, a record, a live page).
2. Its checks pass.
3. A second reader who did not make it has checked it.
4. It is recorded: Action Center project (State Now, Next Step, one task per next step), rulings as AS Decisions, this file updated.

Before every gate: ask "is everything done?" and run the outside read and the live tests.

## The rule for checks (16 Dec, Ashrey)
A check corrects a mistake; it never shrinks the project. Anything a check would remove, close, hold or narrow goes to Ashrey with its reason first, and stays in until he rules. Design with the outcome in mind, not the restriction.

## How every step is reported (from 15 Dec, Ashrey's rule)
No step's output reaches Ashrey until a second reader who did not make it has checked it against that skill step's own definition of done. Every step ends with a ledger entry in the step ledger below, and the same four lines go to Ashrey before the next step starts:
- **Done:** what was made, with paths or record ids.
- **Skipped:** what the skill asks for that was not done, and why.
- **Checked by:** who read it, against what, and what they found and what was fixed.
- **Next:** the next step and what it reads first.
A claim in this file ("written", "closed", "nothing skipped") is only made after the artifact is opened and seen.
Before every build: read the decided-but-not-built list below.
Every miss goes to the harvest log below.

## Rulings (read live from recognition-document.md; summary)
Made in USA on every page, Home leads with it; Rag Rug says Made in Canada on its own listing only; no Pennsylvania, Bensalem or ship-from line in claims, address in contact and footer only. No competitor named; buyers may send the part number they use. No prices or price list on sorbents.com: single rolls on wazoodle.com, bulk, distributor and private-label prices by conversation. Private label: under the buyer's name, by the roll, cut to size or finished made-to-size with retail packing; minimums and lead time by conversation. Design with the outcome in mind: what Sid is doing, the site offers. Samples sold on wazoodle.com; free samples only offered in conversation. Reply within one business day. Sid named and pictured as the person who answers, team as support. Voice: Sid's register for specs and industries, Arch's for story and welcome. Sorbents the house, SupAbsorb Tech the brand. Socks and corn cob stay in the line, Made in USA, specs from Sid. BSM stays our name; spec sheets relabelled under SupAbsorb.

## Stages (app-emergence) with the skill each runs

| # | Stage | Skill and files read in full before starting | Ends with | State |
|---|---|---|---|---|
| 0 | Ground and set up | app-emergence day-0 kit; arc-sites | Repo with README and this file; staging behind personal codes, noindex; notes button to one table; one live save proven and marked OLD; project record and decisions | Closed 15 Dec. Working site sorbents-com.ashreys.workers.dev (main only); gate, noindex, one note and one quote proven live, all marked OLD. tools/checks.py runs (7 pages, Chromium and WebKit, light and dark, 228 of 228 pass, 61ec584); .wrangler/ local state removed from git. Open: origin/staging not yet deleted (Ashrey, GitHub); resend-same-row test owed before stage 7. |
| 1 | Recognize | atlas-emergence | Recognition Document, six sections, every claim with evidence | Revised 15 Dec after its first true second read (checks/stage1-second-read.md: 14 findings) and the re-read (checks/stage1-reread.md): domain, evidence on every claim, the Saltex thread read correctly (Saltex insists on GSM; the team, not Sid, quoted), inquirers kept apart from the 22 One Book accounts, seed notes moved out of the seed, manifest with both mailboxes. Linked from the project record; copy in repo docs/. Volume claim checked (checks/private-label-volume.md, INTERNAL) and reworded: steady volume is a few factory buyers over years; private label is not an order field, so the private-label account list goes to Sid. Re-read of changed lines: pending. Link from the project record: pending. |
| 1b | The reader and the turn | experience-emergence steps 1-2; w01, w11 | Reader cards, every force sourced, verbatim lines; task count; belief turn | Cards rewritten 15 Dec (sources on every force or marked inferred; healthcare voice from Amco 187fb021b38d4408; retail packing; price anxiety). Belief turn WRITTEN 15 Dec in recognition-document.md (it had been claimed written and was not). Task count done (checks/task-count.md: 81 threads, 18 tasks). Re-read done (checks/stage1-reread.md: 0 blocks, 5 fix, 8 minor), every fix and minor applied 15 Dec; fix check passed and its four remainders fixed. CLOSED 15 Dec. |
| 2 | Ground truth | content-emergence canon check | Fact register: every claim, its source, an independent verdict | Closed 15 Dec: 52 Facts rows (49 Holds, 2 Gap, 1 Conflicts) across all 14 pages; 15 products (3 Needs truth). Industries (8 rows) and Data Room (84 rows; Yes 10, Needs ruling 33, Internal 41) filled 15 Dec; two Facts rows corrected from the Data Room findings. Sid: 10 items (recZj5oWAe1hwZHJW). |
| 3 | Map | experience-emergence steps 3-9 | Every page: reader, job, proof, picture, one motion; plans for path, being found, living pages, estate, measurement | Closed 15 Dec. 14 rows in Owl Sitemap (SOR-001 to SOR-014). Second reader ran (recXhjMIPJ4J6PuWZ, 37 findings fixed) but after Ashrey had seen the map. Labels untested: a tree or first-click test goes into the measurement plan's first round. |
| 3b | Open walk | design-emergence open shelf; app-emergence "the open walk" | Fields named; surveyed, read, proven in our stack; shelf rows | Closed 15 Dec. 5 proofs; Ashrey's iPhone (iOS 18) motion test passed; shelf rows saved in design-emergence's open shelf. Not yet tested and carried to the sample page: 200% zoom, Dynamic Type, VoiceOver, dark mode, Android. |
| 4 | Design system: GATE | design-emergence full pass; seats.md; score.md; prove.md | Ground and ink light and dark, type, illustration style and art source, icons, motion language, signature moments, photography and film, components, page patterns, house vs brand; one live sample page on Ashrey's phone beside the old store and two in-field benchmarks; approved | In progress. Inhabit and Open wide written (second read running now; never read before Ashrey saw them). Blink INCOMPLETE: it covered colour, moments and some components; type, motion and photography had one candidate each; illustration, art source, icons, film and house-vs-brand had none; four seats had no no-seed candidate; the benchmarks are outside the sorbent field. The open walk's technique choices (Atkinson and Barlow, inked plans) were recorded as decisions without being put as system choices; decision recFqZMz1pBh9Lnye is being re-scoped. Converge not started. Design-work plan to be discussed with Ashrey before any design work. |
| 5 | Words | content-emergence; Owl Voice Library | Every page's words as data, each claim cited; second reader; voice pass | Not started. |
| 6 | Build | design-emergence | Every page in the approved system; share cards | Not started. |
| 7 | Systems | app-emergence | Quote into ARC Robin; every write path sent live as TEST and resent to the same row; TEST rows hidden | Not started. |
| 8 | Outside read | design- and content-emergence | Strangers' reads; every finding fixed or ruled | Not started. |
| 9 | People walk: GATE | the people | Sid, Vivek and Ashrey on their phones, notes left | Not started. |
| 10 | Launch (asks first) | arc-sites; arc-shopify; arc-people | Live on superabsorbentmats.com; all 15 products and samples on wazoodle.com first; old store URLs redirected; buyer outreach drafted; Shopify cancelled last; _headers noindex scoped to staging | Not started. |
| 11 | Keep true and close | the-works | Works pages, harvest | Not started. |

## Step ledger
| Date | Step | Done | Skipped, and why | Checked by |
|---|---|---|---|---|
| 15 Dec | Audit of stages 0-4 | checks/audit-stages-0-4.md (56 findings, 28 corrections) | — | Opus auditor, independent |
| 15 Dec | Stage 1 second read | checks/stage1-second-read.md (14 findings) | — | Sonnet reader, independent |
| 15 Dec | Volume claim check | checks/private-label-volume.md; Document reworded | Private-label status not in any record: asked of Sid | Sonnet reader, independent |
| 15 Dec | Reader cards fixed | 5 Readers rows rewritten, every force sourced or marked | Healthcare has a distributor's voice, not a clinic's: no clinic words exist in mail | Re-read pending |
| 15 Dec | Recognition Document revised; belief turn written | recognition-document.md; copy in repo docs/ | — | Re-read pending |
| 15 Dec | Task count | checks/task-count.md: 81 buyer threads, 18 tasks. Top: price 53%, freight 22%, shipping abroad 16% | Counts are a floor (mail tool limits); long threads read from first messages | Sonnet reader; to be checked in the re-read |
| 15 Dec | Action Center corrected | Project State Now and Next Step; decisions recFqZMz1pBh9Lnye re-scoped, recCRoHAOKymtlXPQ amended, rec0bjlZ2Rc0sMXfs new; tasks recsHq5XZGqNc5AGx, rec1g9vFRZFm6Qdmg, rec9TynTDqyjh3tN4, recQYekuGBQlgNWNH, recGHRkJQUbiEkFcb; Sid's list +3 questions; recommendations written on the nine store-era triage tasks (not dropped: they are Ashrey's triage) | — | Re-read pending |
| 15 Dec | Check script | tools/checks.py runs: 7 pages, Chromium and WebKit, light and dark, 228 of 228 pass (61ec584) | No scripts-off or 390/768/1440 overflow pass yet (added at the sample page) | Run output in checks/checks.json |
| 15 Dec | Map, README, PROOFS | map.md title and domain, 87/88, tree test added; README lists proofs, docs, _headers; plain staging code removed from PROOFS.md (it was never in git) | Owl Sitemap URL paths left empty: the map defines none; they are set with the old store's redirect list at stage 6, not invented now | — |
| 15 Dec | Industries and Data Room | Industries 8 rows; Data Room 84 rows (Yes 13, Internal 41, Needs ruling 30 at the fill; after the re-read moved 3 files: Yes 10, Needs ruling 33); Facts Pages description fixed; ledger checks/industries-dataroom-ledger.md | Files not uploaded (Drive ids in Notes); no Lab report option on Kind | Sonnet worker; Faces-out choices to be spot-checked in the re-read |
| 15 Dec | Re-read and fix check | checks/stage1-reread.md: 0 blocks, 5 fix, 8 minor; all fixed, then a fix check (4 small remainders, fixed). Stages 1 and 1b closed | Decision bodies still say sorbents.com (titles fixed; the bodies record each ruling as made, and the domain decision supersedes); meltblown tolerance and ASTM note (recU50c0Fdy33Nwit) to settle with Sid before words | Sonnet reader, independent |
| 15 Dec | Design-work plan agreed | Ashrey marked steps 0-5 and 7 agree; step 6 ruled: two or three full variations across Home, a product page and an industry page (recS2yErYbDK8IQnM); Q1 price recIc2PmHppdJJylU, Q2 shipping abroad recciExurL5lU6BDf, Q3 media recwWqIbT7btEtCuu. Plan: open-walk/DESIGN-PLAN.md | — | Ashrey |
| 15 Dec | Step 0 design brief | v1 (16 problems) second-read: 4 block, 8 fix, 5 minor. v2: 22 problems, each with a test; page-weight gate removed (Ashrey's preference: builds are never judged on file weight); photo inventory (checks/photo-inventory.md: 7 products with no photos, no in-use or hand shots anywhere) | — | STEP 0 CLOSED 15 Dec. Sonnet reader; fix check of v2: 15 fixed, 6 partly, 1 not, 7 new over-reaches; all remainders applied (door ruled from the map: an in-page choice on Home and a menu group, no new page) |
| 15 Dec | Rulings from the brief | promise: a reply within one business day, the price inside for rolls and pallets (recHBNjg1i8vDBAFE); stock and lead time: no counts, answered in the reply (recwEm5QLafGFGfW1) | — | Ashrey |
| 15 Dec | Step 1 Inhabit repaired | INHABIT.md v2 (v1 kept): 86 of 86 URLs at 390 px WebKit emulation, 27 at 1440; 274 images; every fact marked O/I/U/L; KEEP 15, LEFT BEHIND 18. New: pages for other readers exist in the blog but nothing links to them; W-401's table clips at 390; no tel: links; no page links a spec sheet or SDS | Emulation only (no real iPhone); cart tail not walked (no add-to-cart, by brief) | Second read: 0 block, 6 fix, 9 minor; all applied (new shots Y1-Y4, page text saved for 84 pages); fix check 15 of 15 fixed; 3 nits closed. STEP 1 CLOSED 15 Dec |
| 15 Dec | Step 2 Open wide redone | OPEN-WIDE.md v2 (v1 kept): 9 in-field sites opened (5 more blocked by bot protection, recorded, not bypassed), 22 outside captures, every layer with 2+ examples, 106 screenshots; 15 mechanisms tied to cards, tasks and brief tests. Proposed benchmark FyterTech is a factory customer in the One Book, so it cannot be a gate benchmark (Ashrey: don't compare against our own customers) | Old store's device split still not on record; New Pig, Grainger, MSC, Global Industrial unread (blocked); no non-customer private-label page readable | Second read: 1 block (customer benchmark), 6 fix, 5 minor; all applied in v2.1 (Sellars and McMaster benchmarks, Uline alternate; orders and POs read, mechanisms 16-17); fix check passed with one line and three notes, applied. STEP 2 CLOSED 15 Dec, McMaster's status pending Ashrey |
| 15 Dec | Steps 1 and 2 started | Inhabit repair at true 390 px (Playwright WebKit; the workspace reaches the store) and Open wide redone in-field on every layer | — | Second reads after each |
| 15 Dec | Two Facts rows corrected from the Data Room findings | recDPgHJQIyAb580H: Rag Rug 37.1/34.4 factors removed (no method; contradicts 55 gal per 44 lb roll); recJz76VtaoRCSZGP: NFSI test result out of the data room line until a test-result sheet exists; the 3 Industries rows that copied the Rag Rug line fixed; Sid's list now 18 items | — | Second read of the shortened claims: in the re-read |

## Decided but not built
- LAUNCH BLOCKER: all 15 SupAbsorb products and samples live on wazoodle.com before sorbents.com goes live.
- The store move covers 87 outside buyers (the 88 include AKAS Tex's own order).
- Before launch: public/_headers noindex scoped to staging only (the Worker's staging branch), or the live site stays out of search.
- Data Room: the 33 Needs-ruling files settled with Sid, and every Yes file uploaded and relabelled under SupAbsorb, before the data room goes live.
- The build renders every proof line from Sorbents Facts by record id; the Industries table's Proof text is a reading aid and never the source (it copies claim text and drifts: the Rag Rug line had to be fixed in three places).
- Belief turn carried into every page's job at stage 5 (start belief → breach → leave-with).
- supabsorb-tech skill routing to the Sorbents base (proposed at harvest).

## Restorations 16 Dec (Ashrey: restore what was narrowed)
- Data Room re-sorted: Yes 42, Needs ruling 14 (one Sid question each, in the ledger), Internal 28 (competitor and supplier documents, priced sheets, true duplicates). Was Yes 10, Needs ruling 33, Internal 41. Every Yes file carries its 'Fix at upload'. Ledger section 4; prior notes saved in checks/dataroom-before-resort-16dec.json.
- Facts rec28orrxoglCeEmK: surgical mat, no residue in our in-house testing (Sid's words, 187fb021b38d4408). Facts recJz76VtaoRCSZGP: the data room carries the NFSI 101-C 2022 test result.
- Brief: tests are a scorecard beside each variation; Sid is the face. Decision recB8ER9RxfXh67s6.
- Cart walk done (INHABIT section 12): the live store's shipping calculator says "we do not ship to this destination" for NY, PA, CA, TX, IL, Canada and the UK (empty rate list from /cart/shipping_rates.json); checkout shows no shipping before a full address; 'Translation missing' on every cart line; no discount field. One abandoned test cart (no personal data) left to expire. Flagged to Ashrey as a live-store issue. Brief P9 updated.
- Running: Brady, New Pig, Grainger, MSC, Global Industrial, 3M, Spill Magic and private-label offers read in a real browser; benchmarks FyterTech and McMaster written up.

## Harvest log (misses, for the skills)
1. Day-0 kit skipped before mapping (app-emergence stage 0).
2. Design-emergence pass about to be skipped; sample page proposed straight after the map.
3. No second reader on any output; slips reached Ashrey (origin wording drifted three ways; per-gallon cost against the pricing rule).
4. Old canon applied without testing against present reality (STD-09 "Shipped from Bensalem"; a Sept 2026 note against comparisons first applied as if it were the live rule, before Ashrey ruled for this site).
5. Collapsing downward to be safe (dropping Made in USA from Home because of one product).
6. Rulings held in a session file, not in the project record; stage labels drifted from the skill's numbering.
7. Open question for the skills: app-emergence's stage table has no named row for experience-emergence; this walk ran it as 1b and inside 3.
8. Second reader found 37 issues in work already shown to Ashrey: mechanism drift (rain on W-281), sibling claims (StickyBack NFSI), conditions dropped (flame, Rag Rug durability), figures off (company share, median), and true selling points left out (Forever-Chemicals-Free, fire standards, cut to size). The check works; it must run before anything is shown.
9. supabsorb-tech skill stale: Healthcare and Automotive have store revenue; origin line beside the sorbents.com ruling.
10. Restriction-first reading: a live thread showing Sid building a new offer was read as a breach of a ruling instead of a door. When the records show the business doing more than a ruling says, design for the outcome and bring it to the people walk.

## Stage 2 claim list — closed 15 Dec 2026
- 38 live claims in Sorbents base Facts (tbloSjsotxGH6JHn6), each with its Pages, Source and Verdict.
- Independent second read: 21 held as written, 10 reworded (all applied: Forever-Chemicals-Free scoped to the six mats; Berry phrased "every mat except the Rag Rug"; recycled raised to "up to 90%"; Cal Prop 65 moved out of fire standards; food-plant floors "for floors, not food contact"; W-393 per box; W-281 four widths, six roll sizes; StickyBack sizes on its range; contractors by box and roll; BSM and W-281 gallons held). 1 old wording marked conflicting (recJW0oK53nWAURgD, replaced by recps3wME6NS2lBGp). 2 gaps stay with Sid.
- 7 selling points the reader found in the records were added (one continuous piece; we'll point to a lower-cost mat; Rag Rug from reprocessed waste; BSM build and tensile; NAFTA on all six; 36 in stock width; data-room files open without a form).
- map.md Railroad fixed: four widths, six roll sizes.
- Owed by Sid: roll sizes behind BSM 25 gal and W-281 39 gal; socks and corn cob specs; Rag Rug biodegradability test (or the claim stays out).
- Harvest 11: the claim list surfaced 7 true selling points nobody had carried — the check cutting both ways, as content-emergence says.

## Drive products folder read — 15 Dec 2026 (stage 2, ground truth)
- Two independent readers read the full SupAbsorb Tech Products folder: drive-read-A.md (catalog sheets, hangers, marketing) and drive-read-B.md (specs, lab reports, SDS).
- Closed: BSM 25 gal = 36x100 roll; W-281 39 gal = 58x80 roll; W-281 widths 19/29/58 x 80 ft (newest sheet wins); socks and corn cob specs.
- Changed: NFSI is "tested to" — certificate expired 9 Aug 2025 (Ashrey decides: renew). StickyBack gallons held (Drive 12 vs truth table 21).
- Confirmed gaps: "bio-based" and "biodegradable" (no test, PP sleeve); Rag Rug biodegradable (SDS says landfill/incinerate).
- Found: the July 2026 cover sheet lists 15 products (W-278, 280, 281, 282, 393, 394, 401, 428, 431, 445, 446, 490, 618, 649, 713) plus custom. Several sheets carry a sibling's specs (Hippo=W-280, W-428=BSM, W-490=W-281). Ashrey decides the line.
- Harvest 12: the skill's truth table held 6 of 15 products; the Drive folder is the richer source and should be the supabsorb-tech skill's named product source.
- Ruled 15 Dec (Ashrey): all 15 products go on the site (recuTCzWBTRKKUT0A); NFSI "tested", not renewed (rec6285bVl0EtBmBE). 7 products added to Sorbents Products; 7 claims added; hub and Home proof band on the map rewritten. Second read of every claim changed since the first read: running.
- Second read of changed/new claims (15 Dec): 3 held, 10 reworded, all applied; StickyBack gallons settled at 12 per 36x100 (current spec); oil-only gallons are midweight 26.7 / heavyweight 33.40, not a conflict; Berry now "11 of our 13 mats and pads" (Hippo's only Berry line sits on a copied sheet); 4 more backed selling points added. Products rows corrected. Map Home, Hub, Distributors, Plants lines aligned.
- Stage 2 CLOSED 15 Dec: 51 claims, every one with a record and an independent verdict. Open with Sid: W-428 identity (36 in BSM copy vs AK-3328 green 30x50 healthcare mat), W-490 and W-713 own numbers, Hippo recycled %, oil-only UV, sock/corn cob confirmation, fire-standard test reports, photo and line.

## Owl Sitemap written — 15 Dec 2026 (stage 3 recorded)
- SOR-001..011 updated (names, profiles, notes, source); SOR-012 Private label (recOEcik0pZA7bT2e), SOR-013 Automotive and fleet (recq3p46kecLAINdt), SOR-014 Healthcare and veterinary (recjGqHGcArmIu5oR) created. Read back: 14 rows, Site Sorbents, To build, In the walk, Ready.
- Before writing, map fixed: industry pages carry the new products; one unbacked rain phrase and a stale sibling note removed.
- No OLD rows needed: nothing retired, only renamed and split.
- Harvest 13: arc-sites still says sorbents.com has 11 pages; it has 14. Update at harvest.
- NEXT: day-0 kit (repo with WALK.md + CLAUDE.md, staging behind personal codes with noindex, notes button, one live save to ARC Robin proven and marked OLD), then the open walk, then the design pass to the stage 4 gate.

## Stage 0: day-0 kit — 15 Dec 2026 (in progress)
- Built locally in /home/claude/sorbents-com, committed on main and staging (889261d), waiting for the GitHub repo:
  code gate (5 personal codes, hashes only in the repo; codes in /home/claude/sorbents/staging-codes.json, given to Ashrey), noindex + disallow robots on staging,
  notes layer (AS Page Notes, project rec51NpjzvtgJ5n0u, name filled from the gate), ARC Robin form handler (signals pointed to the Sorbents project),
  day-0 proof page with the real quote form. Gate tested locally: no code → gate, wrong → refused, right → through, open-redirect refused.
- ARC Robin rows made: Inbox SupAbsorb (receFUC2JKA81QvWP), Site sorbents.com (recsd2mLXX8dWj3gO), Form sorbents.com · quote (recTjVSXQrTtqhW3n).
- Ashrey's part: create aistrangegame/sorbents-com (empty, private); connect it in Cloudflare Workers Builds with branch previews; set ACTION_CENTER_TOKEN, ROBIN_TOKEN, TURNSTILE_SECRET; add staging-sorbents-com.ashreys.workers.dev and sorbents.com to the ProSoft Turnstile widget.
- Then mine: push, read the preview live, one live note and one live quote send, both proven and marked OLD; the checks run on the preview.
- The repo's CLAUDE.md could not be written from this session (permission setting); its content is in README.md.
- 15 Dec, later: domain ruled (AS Decision recCRoHAOKymtlXPQ): the site lives on superabsorbentmats.com; supabsorb.com points to it; Sorbents stays the house name; repo and Worker keep the name sorbents-com. Robin site row, quote form, Worker production hosts, notes prefix, README and the Action Center project renamed to match.
- Repo pushed: aistrangegame/sorbents-com, main and staging. Staging live at staging-sorbents-com.ashreys.workers.dev: gate works live (wrong code 401, right code through), noindex and disallow robots confirmed.
- Found live: the preview build has no secrets (production has them; the preview block reads its own). Ashrey to add the three secrets for previews and the staging host to Turnstile. Form errors now name info@supabsorb.com and one business day.
- Harvest 14: app-emergence's day-0 kit should say "secrets on BOTH production and preview" when wrangler has a previews block; and a person must send the first live form test (Turnstile), so the kit asks for it by name.
- Harvest 15: records said sorbents.com was held; it was not. A domain is verified at stage 1 (registrar lookup), not assumed.
- Stage 0 CLOSED 15 Dec: working site sorbents-com.ashreys.workers.dev (main only; Ashrey ruled out branch previews: they need their own secrets). Proven live: gate; one note (OLD); one quote from Ashrey's phone landed in Robin with every field, Turnstile verified, signal on the right project, team email ticked (submission and signal marked OLD). TURNSTILE_SECRET was missing at first; the form now reports Cloudflare's reason code. A stale Turnstile answer was the last failure (single-use, expires in minutes).
- Harvest 16: day-0 kit, for a site whose real domain is not yet attached, the main Worker's own address IS staging; no branch previews. Owner-asked, owner-right.
- Open: CLAUDE.md branch lines still describe the staging preview (auto mode blocked the edit; Ashrey to choose).
- NEXT: the open walk (design-emergence shelves/open.md first), then the design pass to the stage 4 gate.

## The open walk — started 15 Dec 2026
- README branch lines updated (Ashrey renamed CLAUDE.md back to README.md). staging branch: Ashrey said delete; this session's GitHub connection drops branch deletes, so Ashrey deletes it on GitHub (Branches page).
- On-track check (15 Dec): said "stages 0-3 closed and recorded; nothing skipped". FALSE, corrected 15 Dec by the audit: stage 1 not in the project record, belief turn missing, check script not working, project record stale.
- Brief: open-walk/BRIEF.md (14 picture/motion slots → 8 fields; F1 liquid on a surface is the signature, 9 of 14 pages).
- Plan, per app-emergence: (1) survey field by field — one Sonnet agent, sequential (GitHub's unauthenticated search limit is per address, so parallel searchers would collide); (2) read the strongest — parallel Sonnet readers by field group, licence files read; (3) prove in our stack — proof pages on the working site behind the gate, built and looked at as stills (Opus); (4) phone-test the adopted ones on Ashrey's iPhone; (5) shelve every row (Proven/Read/Listed) as a save card for design-emergence's open shelf; credits block for anything shipped.
- Read step done (3 Sonnet readers, all licence files read): READ-liquid-motion.md, READ-drawn-imagery.md, READ-ui-type-build.md. Key: no library models absorption or oil/water separation (ours, from Facts); SVG/CSS first, canvas 2D only where two liquids differ, no WebGL; no animated SVG filters on iOS; keep draw-on paths short (WebKit 258897); "inked plans" illustration language (flat fills, rough.js outlines, per-element seeds, mat as the one accent); Atkinson Hyperlegible Next + Barlow Semi Condensed (OFL, ~56 KB subset); Tabler outline icons (~8 to draw ourselves); GOV.UK patterns for router and form; keep Turnstile, load on first form focus; no search at launch; Python build + snapshot + JSON Schema; Product structured data with no Offer (no prices); budget ≤250 KB content pages, ≤400 KB signature pages.
- Proof step running (one Opus agent): inked plans, SVG take-in, canvas absorption field, scroll draw-on + pin drop, type + router.
- DECIDED, NOT BUILT (launch item): public/_headers sets noindex on every path; at stage 10 noindex must come only from the Worker's staging branch, or the live site stays out of search.
- Proofs live (Opus builder, 98c973f + d7afed3): /proofs/ inked, take-in, field, draw-on, type-router. All pass axe/overflow/tap targets in Chrome and WebKit 26.6; field worst frame 20.8 ms at 4x CPU. I reviewed the six key stills: all hold; floor-vs-mat is the strongest; marker 4 sits on the oil in take-in (fix at design).
- Ruled (AS Decision recFqZMz1pBh9Lnye, 15 Dec): medium roughness (0.8) single stroke; plain zero (later: digits from Barlow, since Atkinson has none); timeline draws once and stays. Re-scoped 15 Dec: these answer how a technique is tuned IF it is chosen; typeface and illustration language are not chosen yet and go to Blink as candidates.
- Sid's list now 10 items (adds rail mat edges vs rail bases, where rain collects in the outdoor mat, rolls per pallet / pallets per trailer).
- Waiting: Ashrey's iPhone test of all five proofs, with Reduce Motion on and off. Then shelf rows (save card / .skill package for design-emergence open shelf) and the design pass.
- Phone test (Ashrey's iPhone, 15 Dec): proofs 1, 2, 3 and 5 worked; proof 4 did not draw or drop pins. Cause (most likely): CSS scroll-driven animation needs Safari 26; older iOS shows the finished fallback. Rebuilt to play once on entering view (IntersectionObserver + CSS transitions), which also fits the "draw once, stay drawn" ruling; verified in WebKit 26.6 (draws, stays, still under reduced motion). Awaiting Ashrey's re-test and iOS version.
- Harvest 17: desktop WebKit passing is not a phone pass; the motion shelf should say scroll-driven animations are progressive enhancement only until the readers' iOS is ≥ 26, and a play-once-in-view motion should use IntersectionObserver.
- Open walk CLOSED 15 Dec: proof 4 re-tested on Ashrey's iPhone (iOS 18) and works. Shelf rows filed as design-emergence.skill (open shelf: website section, 5 Proven-on-phone rows + Read rows; SKILL.md observed limits: scroll-driven fails silently on iOS 18; Atkinson has no plain zero). Saved in design-emergence's open shelf (sorbents section).
- Ashrey holds a colour idea back on purpose until after Blink (to test it fairly against the candidates).
- Design pass started: Inhabit (Opus: walk superabsorbentmats.com as the five readers on a phone) and Open wide (Opus: first principles + 8-12 outside sites, two gate benchmarks) running in parallel. Then Blink (seats, 3+ candidates each, one from no seed) brought to Ashrey to mark.
- Inhabit done (INHABIT.md, 26 shots at 500 px: cloud browser floor) and Open wide done (OPEN-WIDE.md: 8 sites, 17 mechanisms; gate benchmarks Thorlabs item page MB1824 and GORE-TEX membrane page).
- Blink written: open-walk/BLINK.md (10 seats, 3+ candidates each, ◇ no-seed marked, meetings marked). Board shown to Ashrey to mark: Home first screen (proof / router / person), ground and ink (4), moments and pieces (8). My picks: proof first; paper and safety orange; layer reveal; named Wazoodle handoff; thumb bar. After his marks: his held-back colour idea, then Converge.

## Harvest log, continued (from the 15 Dec audit)
18. A stage's "turn written" was claimed with no artifact; the belief turn did not exist until the audit found it missing.
19. A copied check script was listed as working without ever being run.
20. Technique answers in proofs (roughness, zero, draw-once) were recorded as system decisions (typeface, drawing style).
21. Blink skipped the icon, illustration, art-source, film and house-versus-brand layers, gave type, motion and photography one candidate each, and missed the no-seed rule in four seats; then the board reduced the system to colour and moments.
22. Gate benchmarks were taken from outside the field (an optics catalogue, a membrane brand).
23. arc-sites still says sorbents.com (11 pages) replaces a retired superabsorbentmats.com; the domain ruling reverses it (with harvest 13).
24. The status table was not kept true: six of eight rows were wrong while work went on. Rule added: no claim in this file without opening the artifact.
25. The One Book figure "23 accounts" was 22, one of them our own record; "every one a factory-door buyer" had no field behind it.
26. Writing triage recommendations, a notes field was replaced instead of appended on seven Action Center tasks, removing their source lines. Restored the same hour from the ASG To-Do records (source id and created date); the original status word was not recoverable and the restored lines say so. Rule: read a text field before writing to it, and write the old value plus the addition.
27. The task count shows price is the top reason buyers write (43 of 81 threads) while the site carries no prices by ruling; the design must answer it (the fastest route to a price), not hide it. Shipping abroad (13 threads) fits no reader card.
28. Reading a thread from snippets, the cards and the Document had Saltex comparing by class, when Saltex insisted on actual GSM against class comparison, and credited Sid with replies sent by Naiha and Vivek. Rule: who said what is read from the full message, never from a snippet.
29. A gate benchmark was proposed from among our own factory customers (FyterTech). Rule: every benchmark and in-field read is checked against the One Book before it is proposed.
30. The checks pass kept going past correcting mistakes and began narrowing the project: the customer rule stretched to benchmarks and reading (it covers only public comparisons), 74 of 84 data-room files held, a true claim held though Sid's own words back it, the NFSI 2022 result pulled, a hard gate that would hide bold directions, no add-to-cart on our own store, Sid narrowed to two pages. All seven restored 16 Dec on Ashrey's word. Rule above added.
