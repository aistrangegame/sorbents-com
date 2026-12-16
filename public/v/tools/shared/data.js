/* Sorbents toolroom · product data (16 Dec 2026)
   Source: Sorbents base appaBpalKILJViAqr, snapshot in sorbents/data/ (products.json, facts.json).
   Rule kept here: a capacity appears only with the size its spec sheet states it for, and only from a Facts row whose
   verdict is Holds. The record id sits beside each figure. Sizes and "what it catches / where it goes" come from the
   Products row named on each mat. Nothing here is worked out for a size the sheet does not give.
   Re-read against the base's Facts table on 16 Dec 2026 (rec08yCPzZSpyx8Yd, recQMDLukweMrzeRb, rec7A4IpO1brzpDzi added). */
(function (w) {
  'use strict';
  var GAL_L = 3.785411784;
  var P = [
    { w: 'W-278', rec: 'recoOv1UC8HZXs9Iy', name: 'Rag Rug', kind: 'Industrial absorbent mats', origin: 'Made in Canada', /* rec3BvuOXAatAIaxF */
      catches: ['oil', 'water', 'any'], places: ['shop', 'walk'], form: 'roll', img: 'w278-roll', pour: 'w278-pour', face: 'w278-face', tex: 'w278-tex', model: 'w278-36',
      tone: '#8d8f93', why: '90% recycled, with a lint-free top. Under load it densifies rather than tearing.', /* recDPgHJQIyAb580H */
      alt: 'A grey Rag Rug roll with a length rolled out',
      sizes: [ { w: 36, l: 150, gal: 55, fact: 'rec08yCPzZSpyx8Yd' } /* the 36 in roll only */, { w: 18, l: 150 }, { w: 24, l: 150 }, { w: 27, l: 150 }, { w: 54, l: 150 }, { w: 18, l: 50 },
               { pad: [18, 18] }, { pad: [18, 55] }, { pad: [36, 36] }, { pad: [41, 82] } ] },
    { w: 'W-282', rec: 'recAymExHeVvF2nbh', name: 'BSM Barrier', kind: 'Barrier spill absorbent mats', origin: 'Made in USA', /* recps3wME6NS2lBGp */
      catches: ['oil', 'any'], places: ['shop', 'veh'], form: 'roll', img: 'w282-roll', pour: 'w282-pour', face: 'w282-face', tex: 'w282-tex', model: 'w282-36',
      tone: '#3a3b3e', why: 'A 3-mil impermeable non-skid backing keeps the spill off the floor, under foot, forklift and vehicle traffic.', /* recFEGeHLWSHpWGap */
      alt: 'A black BSM Barrier roll with a length rolled out',
      sizes: [ { w: 36, l: 100, gal: 25, fact: 'recFEGeHLWSHpWGap' }, { w: 36, l: 50 }, { w: 34, l: 100 }, { w: 19, l: 50 } ] },
    { w: 'W-280', rec: 'recIejFJkP19HzhNs', name: 'StickyBack', kind: 'Anti-slip absorbent mats', origin: 'Made in USA',
      catches: ['any'], places: ['walk', 'shop', 'veh'], form: 'roll', img: 'w280-roll', pour: 'w280-pour', face: 'w280-face', tex: 'w280-tex', model: 'w280-36',
      tone: '#47484b', why: 'Sticks down and stays low, takes foot and forklift traffic, and comes off easily and cleanly.', /* recGdGyUEAKNPgGSG */
      alt: 'A dark grey StickyBack roll with a length rolled out',
      sizes: [ { w: 36, l: 100, gal: 12, fact: 'recGdGyUEAKNPgGSG' }, { w: 36, l: 50 }, { w: 30, l: 100 }, { w: 30, l: 50 }, { w: 6, l: 100 }, { w: 3, l: 50 } ] },
    { w: 'W-281', rec: 'recSrauz5cIj5WhEu', name: 'Outdoor and track mat', kind: 'Ultra heavy duty oil absorbent mats', origin: 'Made in USA',
      pallet: 9, /* rolls to a pallet: TM Specs AK-1728, ruled 16 Dec 2026 */
      catches: ['oil', 'chem'], places: ['track', 'out'], form: 'roll', img: 'w281-roll', pour: 'w281-pour', face: 'w281-face', tex: 'w281-tex', model: 'w281-58',
      tone: '#2f3033', why: 'Holds oil while rainwater evaporates. 58 in fits between the rails, 19 in outside them.', /* recHGKUgOgaoWxwnJ */
      alt: 'An outdoor and track mat roll, white outside, with its dark top rolled out',
      sizes: [ { w: 58, l: 80, gal: 39, fact: 'recHGKUgOgaoWxwnJ' }, { w: 29, l: 80, gal: 20, fact: 'recHGKUgOgaoWxwnJ' },
               { w: 19, l: 80, gal: 26, per: 2, unit: 'bag of two rolls', fact: 'recHGKUgOgaoWxwnJ' }, { w: 19, l: 60 }, { w: 19, l: 48 }, { w: 5, l: 80 } ] },
    { w: 'W-393', rec: 'recHBMxoHxfsaPEbG', name: 'Universal meltblown', kind: 'Absorbent pads and rolls', origin: 'Made in USA',
      catches: ['any'], places: ['shop'], form: 'roll', img: 'w393-roll', pour: 'w393-pour', face: 'w393-face', tex: 'w393-tex', model: 'w393-30', padImg: 'w393-pads',
      tone: '#77787a', why: '100% polypropylene. The 15 × 18 in pad is our most popular universal sorbent.', /* recU50c0Fdy33Nwit, receFmBNdFyU3z2MQ */
      alt: 'A grey dimpled universal roll with a length rolled out',
      sizes: [ { w: 30, l: 150, gal: 50.5, note: 'heavyweight', fact: 'recU50c0Fdy33Nwit' }, { w: 15, l: 150, gal: 29.6, note: 'heavyweight', fact: 'recU50c0Fdy33Nwit' },
               { pad: [15, 18], box: 100, gal: 20.6, note: 'mediumweight', fact: 'recU50c0Fdy33Nwit' } ] },
    { w: 'W-401', rec: 'recJJP6nT8MLuO9Ll', name: 'StickyBack surgical mat', kind: 'Leakproof absorbent surgical mats', origin: 'Made in USA',
      catches: ['water', 'fluid'], places: ['clinic'], form: 'roll', img: 'w401-roll', pour: 'w401-pour', face: 'w401-face', tex: 'w401-tex', model: 'w401-31',
      tone: '#808285', why: 'Leakproof and perforated, for operating rooms, surgical centers, veterinary clinics and scrub sinks.', /* recEbwWhChBZemX9E */
      alt: 'A grey perforated surgical mat roll with a length rolled out',
      /* the sheet gives 3 L for each 31 x 40 in section; a 50 ft roll is counted in those sections, never scaled */
      sizes: [ { w: 31, l: 50, section: 40, litre: 3, fact: 'recEbwWhChBZemX9E' }, { w: 31, l: 100, litre: 95, fact: 'recQMDLukweMrzeRb' } ] },
    { w: 'W-649', rec: 'rec9oF9kbpZuCnJ6S', name: 'Non-skid surgical mat', kind: 'Leakproof, no adhesive', origin: 'Made in USA',
      catches: ['fluid', 'water'], places: ['clinic'], form: 'roll', img: null, tone: '#808285',
      why: 'Held in place by a non-skid backing, with no adhesive. Perforated.', /* recHkhzCKdnx5faum */
      sizes: [ { w: 31, l: 100, litre: 95, fact: 'recHkhzCKdnx5faum' } ] },
    { w: 'W-446', rec: 'rectNie5shg3gUnpq', name: 'Hazmat pads', kind: 'Fine fiber pads for aggressive chemicals', origin: 'Made in USA',
      catches: ['haz', 'chem', 'any'], places: ['shop', 'out'], form: 'pad', img: 'w446-pads', tone: '#d9bf2a', small: true,
      why: 'Cautionary yellow, for aggressive chemicals and unknown liquids. Pads take on the properties of what they absorb, so handle and dispose of them with care.', /* recho6Fs3dXrfxhpv */
      alt: 'A stack of yellow hazmat pads',
      sizes: [ { pad: [15, 19], box: 100, gal: 29.1, note: 'heavyweight', fact: 'recho6Fs3dXrfxhpv' }, { pad: [15, 19], box: 100, gal: 24.7, note: 'midweight', fact: 'recho6Fs3dXrfxhpv' } ] },
    { w: 'W-445', rec: 'recFyToGpPI329qIN', name: 'Oil-only pads', kind: 'Fine fiber pads', origin: 'Made in USA',
      catches: ['oil'], places: ['shop', 'out', 'water'], form: 'pad', img: 'w445-pads', tone: '#e9e9e6', small: true,
      why: 'Soak up oil and repel water, and float even when full, so they work on land and on water.', /* recobSxWhL3axgWnM */
      alt: 'A stack of white oil-only pads',
      sizes: [ { pad: [15, 19], box: 100, gal: 33.4, note: 'heavyweight', fact: 'rec7A4IpO1brzpDzi' }, { pad: [15, 19], box: 100, gal: 26.7, note: 'midweight', fact: 'rec7A4IpO1brzpDzi' } ] },
    { w: 'W-618', rec: 'rech9CgNLP42hoOQS', name: 'Lite weight universal pads', kind: 'Pads for small leaks', origin: 'Made in USA',
      catches: ['any'], places: ['shop'], form: 'pad', img: null, tone: '#8b8c8e',
      why: 'For small leaks and routine maintenance.', /* rec0Vd1agwdZhzhCr */
      sizes: [ { pad: [15, 18], box: 100, fact: 'rec0Vd1agwdZhzhCr' } ] },
    { w: 'W-394', rec: 'rec6bhSX7Y26KJTfa', name: 'Corn cob sorbent socks', kind: 'Socks, 3 × 42 in', origin: 'Made in USA',
      catches: ['oil'], places: ['shop', 'out'], form: 'sock', img: 'w394-socks', tone: '#b9a376', ring: true,
      why: 'Lay them around a spill or a machine base. Up to 20 gal of medium-viscosity oil a case.', /* recu2HCpZpxzQcqXq */
      alt: 'Corn cob sorbent socks coiled',
      sizes: [ { sock: 42, box: 40, gal: 20, unit: 'case of 40', fact: 'recu2HCpZpxzQcqXq' } ] },
    { w: 'W-431', rec: 'recdphwX1dNsSU6Z2', name: 'Sorbent socks, paper and cellulose fill', kind: 'Socks, 3 × 42 in', origin: 'Made in USA',
      catches: ['oil', 'any'], places: ['shop'], form: 'sock', img: null, tone: '#9c9a94', ring: true,
      why: 'Recycled paper and cellulose fill in a polypropylene sleeve. Up to 12 gal a case.', /* recu2HCpZpxzQcqXq */
      sizes: [ { sock: 42, box: 40, gal: 12, unit: 'case of 40', fact: 'recu2HCpZpxzQcqXq' } ] },
    /* three mats whose sheets are still with Sid: shown by job, never with a number */
    { w: 'W-490', rec: 'rec3XHaImBqt3KiHs', name: 'Track mat without barrier', kind: 'Two-layer track mat', origin: 'Made in USA', ask: true,
      catches: ['oil', 'chem'], places: ['track', 'out'], form: 'roll', img: null, tone: '#2f3033',
      why: 'Two layers: traps oil and lets rainwater evaporate. 58 in × 80 ft rolls fit between the rails.', /* recObMq35ng2XcHaf */
      sizes: [ { w: 58, l: 80 } ] },
    { w: 'W-428', rec: 'recJtY9cgOV7fWMYi', name: 'Universal barrier mat', kind: 'Leakproof barrier mat', origin: 'Made in USA', ask: true,
      catches: ['any', 'chem'], places: ['walk', 'shop'], form: 'roll', img: null, tone: '#5b7f5f',
      why: 'Soaks up oil and water-based fluids at the same time, on an impermeable non-skid backing.', /* recDC8CEP5UA4pdkm */ sizes: [] },
    { w: 'W-713', rec: 'recfU84DZw2DOLQZ6', name: 'StickyBack Hippo Mat', kind: 'Built for traction', origin: 'Made in USA', ask: true,
      catches: ['any'], places: ['shop', 'veh'], form: 'roll', img: null, tone: '#44464a',
      why: 'A chevron stitch for traction under feet and wheels, even when wet. Stands up to heavy foot traffic and light wheeled traffic.', /* recTFvwkVbi4psZ7S */ sizes: [] }
  ];
  var LIQ = [
    { id: 'oil', label: 'Oil or fuel', short: 'oil', icon: 'oil', cls: 'l-oil' },
    { id: 'water', label: 'Water or coolant', short: 'water', icon: 'water', cls: 'l-water' },
    { id: 'chem', label: 'Chemicals', short: 'chemicals', icon: 'chemical', cls: 'l-chem' },
    { id: 'haz', label: 'Harsh or unknown', short: 'a harsh or unknown liquid', icon: 'test', cls: 'l-chem' },
    { id: 'fluid', label: 'Body fluids', short: 'body fluids', icon: 'body-fluids', cls: 'l-fluid' },
    { id: 'any', label: 'A mix', short: 'a mix of liquids', icon: 'universal', cls: '' }
  ];
  var PLACE = [
    { id: 'shop', label: 'Shop floor', on: 'on a shop floor', icon: 'shop-floor' },
    { id: 'walk', label: 'Walkway', on: 'on a walkway', icon: 'walkway' },
    { id: 'veh', label: 'Under vehicles', on: 'under vehicle traffic', icon: 'vehicle' },
    { id: 'track', label: 'Rail track', on: 'on track', icon: 'track' },
    { id: 'out', label: 'Outdoor ground', on: 'on outdoor ground', icon: 'outdoor' },
    { id: 'clinic', label: 'Operating room', on: 'in an operating room', icon: 'clinic' },
    { id: 'water', label: 'On water', on: 'on water', icon: 'on-water' }
  ];
  function get(wn) { for (var i = 0; i < P.length; i++) if (P[i].w === wn) return P[i]; return null; }
  /* a "Universal" mat takes oil, coolants and water; it is not offered for chemicals or body fluids unless its row says so */
  function catches(p, liq) {
    if (p.catches.indexOf(liq) > -1) return 2;
    if ((liq === 'oil' || liq === 'water') && p.catches.indexOf('any') > -1) return 1;
    if (liq === 'any' && (p.catches.indexOf('oil') > -1 && p.catches.indexOf('water') > -1)) return 1;
    if (liq === 'chem' && p.catches.indexOf('haz') > -1) return 1;
    return 0;
  }
  /* never empty: exact place first, then the same liquid elsewhere (marked near) */
  function route(liq, place) {
    var out = [];
    P.forEach(function (p) {
      var c = liq ? catches(p, liq) : 1, here = !place || p.places.indexOf(place) > -1;
      if (!c) return;
      out.push({ p: p, score: (here ? 10 : 0) + c * 2 + (p.ask ? -3 : 0) + (p.img ? 1 : 0) + (p.form === 'sock' ? -2 : 0), near: !here });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    var exact = out.filter(function (o) { return !o.near; });
    return exact.length ? exact : out.slice(0, 3);
  }
  function sizeLabel(s) {
    if (s.pad) return s.pad[0] + ' × ' + s.pad[1] + ' in pads' + (s.box ? ', box of ' + s.box : '') + (s.note ? ', ' + s.note : '');
    if (s.sock) return '3 × ' + s.sock + ' in socks, ' + s.unit;
    return s.w + ' in × ' + s.l + ' ft roll' + (s.note ? ', ' + s.note : '');
  }
  function unitName(s, n) {
    if (s.pad) return s.box ? (n === 1 ? 'box' : 'boxes') : (n === 1 ? 'pad' : 'pads');
    if (s.sock) return n === 1 ? 'case' : 'cases';
    if (s.per === 2) return n === 1 ? 'bag of two' : 'bags of two';
    return n === 1 ? 'roll' : 'rolls';
  }
  /* what one unit holds, in gallons, only where the sheet states it for this size */
  function unitGal(s) {
    if (s.gal) return s.gal;
    if (s.litre && !s.section) return s.litre / GAL_L;
    if (s.section) return (Math.floor((s.l * 12) / s.section) * s.litre) / GAL_L; /* whole sections on the roll x the stated litres a section */
    return 0;
  }
  function capText(s) {
    if (s.gal) return 'up to ' + s.gal + ' gal per ' + (s.pad ? 'box of ' + s.box : s.sock ? 'case of 40' : s.per === 2 ? 'bag of two ' + s.w + ' in × ' + s.l + ' ft rolls' : s.w + ' in × ' + s.l + ' ft roll');
    if (s.section) return 'up to ' + s.litre + ' L per ' + s.w + ' × ' + s.section + ' in section';
    if (s.litre) return 'up to ' + s.litre + ' L per ' + s.w + ' in × ' + s.l + ' ft roll';
    return '';
  }
  function unitSqft(s) {
    if (s.pad) return (s.pad[0] * s.pad[1] / 144) * (s.box || 1);
    if (s.sock) return 0;
    return (s.w / 12) * s.l * (s.per || 1);
  }
  w.SORB = w.SORB || {};
  w.SORB.data = { products: P, liquids: LIQ, places: PLACE, get: get, route: route, catches: catches, sizeLabel: sizeLabel, unitName: unitName, unitGal: unitGal, unitSqft: unitSqft, capText: capText, GAL_L: GAL_L,
    contact: { email: 'info@supabsorb.com', tel: '+17323905970', phone: '732-390-5970', hours: 'Monday to Friday, 8:30 am to 5 pm Eastern' },
    wazoodle: 'https://wazoodle.com/' };
})(window);
