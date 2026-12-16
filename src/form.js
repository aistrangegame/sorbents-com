// /api/form — ARC Robin's shared form handler. Every website form on every business site lands in ARC Robin
// (Airtable base appchOXfsg3TnlOwc, "Every website form and inquiry lands here").
//
// The handler holds no site or form knowledge. It reads it from Robin:
//   Sites  one row per website: hostnames, default inbox, Turnstile site key
//   Forms  one row per form: kind, label, inbox, programme, and the Fields contract (JSON)
// Adding a site or a form is a row in Robin, not code. To use this handler on the next site: copy this file
// unchanged, set the secrets and the ROBIN_* variables below, point the page at /api/form. Nothing else.
//
// Each send is checked against its form's Fields contract, then written (typecast OFF, so no stray select
// choices ever appear) to Robin:
//   Submissions            always: the shared spine (name, email, country, message ...) and a Details list
//   Licensing / Seller Applications   when the form's Programme says so, linked to the submission
// then photos or files (a "files" item names its attachment column, default Photos), one AS Signal in the ARC Action Center (no contact details), and last the "Ready to email" tick.
// Robin's email automation fires on that tick, so the team email always carries the photos.
// A send whose Name starts with "TEST" (capitals) is a wiring test: it lands, raises its signal, and is never emailed.
//
// Secrets (Cloudflare → Workers → this Worker → Settings → Variables and Secrets), never in chat:
//   ROBIN_TOKEN          personal access token, data.records:read + write, base ARC Robin ONLY
//   TURNSTILE_SECRET     the Turnstile widget's secret key. Without it the form refuses to send (never open).
//   ACTION_CENTER_TOKEN  already set for /api/notes; used here only to raise the signal.
// Plain variables (wrangler.jsonc): ROBIN_BASE, ROBIN_SUBMISSIONS_TABLE (id, for the Airtable link), SITE (the
// site served when the page is on localhost).

const MIN_MS = 2500; // a person cannot fill and send a form faster than this
const MAX_PHOTO = 5 * 1024 * 1024; // Airtable's upload limit per file
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "image/gif"];
// "files" items: a PO, spec sheet, price list, artwork or photo. Same 5 MB per file: Airtable's uploadAttachment limit
// (airtable.com/developers/web/api/upload-attachment). The extension decides; the browser's type must agree when it gives one.
const FILE_TYPES = {
  pdf: ["application/pdf"],
  doc: ["application/msword"],
  docx: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  xls: ["application/vnd.ms-excel"],
  xlsx: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  csv: ["text/csv", "application/csv", "text/comma-separated-values", "application/vnd.ms-excel", "text/plain"],
  jpg: ["image/jpeg"], jpeg: ["image/jpeg"], png: ["image/png"], webp: ["image/webp"], gif: ["image/gif"],
  heic: ["image/heic", "image/heif"], heif: ["image/heif", "image/heic"],
};
const GENERIC_TYPES = ["", "application/octet-stream", "binary/octet-stream", "application/x-unknown"];
const TEST_NAME = /^TEST\b/;
const CONFIG_TTL = 60 * 1000;
const SIGNALS = { base: "appDj0cvmKGYFOXuW", table: "tblq3bFBWWrrQEapg", project: "rec51NpjzvtgJ5n0u" }; // the B2B site project (was the ProSoft project when copied)
const PROGRAMME_TABLE = { Licensing: "Licensing Applications", Seller: "Seller Applications" };
const PROGRAMME_LINK = { Licensing: "Licensing application", Seller: "Seller application" };

// ---------- helpers ----------
class Bad extends Error { constructor(m, field) { super(m); this.field = field || ""; } }
const txt = (v, max = 200, req = false, label = "this") => {
  const s = (v == null ? "" : String(v)).replace(/[\u0000-\u0008\u000B-\u001F]/g, "").trim();
  if (req && !s) throw new Bad(`Please fill in ${label}.`);
  if (s.length > max) throw new Bad(`Please keep ${label} under ${max} characters.`);
  return s;
};
const emailOK = (v, label) => {
  const s = txt(v, 254, true, label);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) throw new Bad("Please check your email address.");
  return s;
};
const linkOK = (v, label, max) => {
  const s = txt(v, max || 500, false, label);
  if (!s) return "";
  const u = /^https?:\/\//i.test(s) ? s : "https://" + s;
  try { const p = new URL(u); if (!p.hostname.includes(".")) throw 0; return p.href; }
  catch { throw new Bad(`Please check the link in ${label}.`); }
};
// The site's yes/no questions are selects whose yes answer starts with "Yes" or "I have read".
const yes = (v) => /^(yes\b|i have read\b)/i.test(String(v || "").trim()) || /^(true|on)$/i.test(String(v || "").trim());
const first = (name) => String(name || "").split(/\s+/)[0].slice(0, 40);
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const lines = (s) => String(s || "").split(/\r?\n/).map((x) => x.trim().toLowerCase()).filter(Boolean);

async function readBody(request) {
  const type = request.headers.get("content-type") || "";
  if (type.includes("application/json")) return await request.json();
  const fd = await request.formData();
  const o = {};
  for (const [k, v] of fd.entries()) o[k] = k in o ? [].concat(o[k], v) : v;
  return o;
}

// ---------- Robin: config (Sites + Forms), cached a minute per isolate ----------
const airtable = (env, path, init = {}) =>
  fetch(`https://api.airtable.com/v0/${env.ROBIN_BASE}/${path}`, {
    ...init, headers: { Authorization: `Bearer ${env.ROBIN_TOKEN}`, "content-type": "application/json", ...(init.headers || {}) },
  });

async function listAll(env, table) {
  const out = []; let offset = "";
  do {
    const r = await airtable(env, `${encodeURIComponent(table)}?pageSize=100${offset ? "&offset=" + offset : ""}`);
    if (!r.ok) throw new Error(`Robin ${table} ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json(); out.push(...j.records); offset = j.offset || "";
  } while (offset);
  return out;
}

let CONFIG = { at: 0, v: null };
async function robinConfig(env) {
  if (CONFIG.v && Date.now() - CONFIG.at < CONFIG_TTL) return CONFIG.v;
  const [sites, forms, boxes] = await Promise.all([listAll(env, "Sites"), listAll(env, "Forms"), listAll(env, "Inboxes")]);
  // an inbox is named once in Robin (Support, Info); Sites, Forms and Routes say the name, not the address
  const book = {};
  for (const b of boxes) if (b.fields["Live"] && b.fields["Email"]) book[String(b.fields["Name"] || "").trim().toLowerCase()] = String(b.fields["Email"]).trim();
  const addr = (x) => { x = String(x || "").trim(); return x.includes("@") ? x : book[x.toLowerCase()] || ""; };
  const v = sites.map((s) => {
    const f = s.fields, host = String(f["Site"] || "").trim().toLowerCase();
    return {
      id: s.id, host, brand: f["Brand"] || host, inbox: addr(f["Default inbox"]), sitekey: f["Turnstile site key"] || "",
      hosts: [host, ...lines(f["Other hostnames"])],
      forms: forms.filter((x) => (x.fields["Site link"] || []).includes(s.id) && x.fields["Live"]).map((x) => {
        const g = x.fields;
        let spec = [], routes = [];
        try { spec = JSON.parse(g["Fields"] || "[]"); routes = JSON.parse(g["Routes"] || "[]"); } catch (e) { console.error("form contract", g["Form"], e.message); }
        return {
          id: x.id, kind: String(g["Kind"] || "").trim(), label: g["Label"] || "A form", inbox: addr(g["Inbox"]),
          programme: g["Programme"] || "None", terms: g["Terms version"] || "", extra: g["Extra terms"] || "",
          maxPhotos: Number(g["Max photos"]) || 0, spec, routes: routes.map((r) => ({ ...r, inbox: addr(r.inbox) })),
        };
      }),
    };
  });
  CONFIG = { at: Date.now(), v };
  return v;
}

function siteFor(sites, host, env) {
  host = String(host || "").toLowerCase();
  if (host === "localhost" || host === "127.0.0.1") host = String(env.SITE || "").toLowerCase();
  return sites.find((s) => s.hosts.includes(host)) || null;
}
const hostOf = (u) => { try { return new URL(u).hostname; } catch { return ""; } };

// ---------- the contract: check a send against its form's Fields list ----------
function ask(item, b) {
  const label = item.label.toLowerCase();
  const raw = b[item.key];
  const t = item.type;
  const needs = item.required || (item.requiredIf && String(b[item.requiredIf.key] || "").trim() === item.requiredIf.equals);
  if (t === "yes") {
    const v = String(raw == null ? "" : raw).trim();
    if (needs && !v) throw new Bad(`Please choose an answer for ${label}.`);
    if (item.errorIfNo && !yes(v)) throw new Bad(item.errorIfNo);
    return yes(v);
  }
  if (t === "select") {
    const v = txt(raw, 100);
    if (!v) { if (needs) throw new Bad(`Please choose ${label}.`); return ""; }
    if (!(item.choices || []).includes(v)) throw new Bad(`Please choose ${label} from the list.`);
    return v;
  }
  if (t === "multi") {
    const arr = [...new Set((Array.isArray(raw) ? raw : raw ? [raw] : []).map((x) => String(x).trim()).filter(Boolean))];
    if (arr.some((x) => !(item.choices || []).includes(x))) throw new Bad(`Please choose ${label} from the list.`);
    if (needs && !arr.length) throw new Bad(`Please choose ${label}.`);
    return arr;
  }
  if (t === "email") return needs ? emailOK(raw, label) : (txt(raw, 254) ? emailOK(raw, label) : "");
  if (t === "url") return linkOK(raw, label, item.max);
  if (t === "phone") {
    const v = txt(raw, item.max || 40, !!needs, label);
    if (v && !/^\+?[\d][\d\s().\-x+]{4,}$/i.test(v)) throw new Bad("Please check your phone number.");
    return v;
  }
  return txt(raw, item.max || (t === "longtext" ? 4000 : 200), !!needs, label);
}

const extOf = (name) => (String(name || "").match(/\.([a-z0-9]{1,5})$/i) || [, ""])[1].toLowerCase();

function filesFrom(b, item) {
  const files = [].concat(b[item.key] || []).filter((f) => f && typeof f === "object" && "arrayBuffer" in f && f.size > 0);
  const max = Number(item.max) || 1;
  if (files.length > max) throw new Bad(`Please attach up to ${max} file${max > 1 ? "s" : ""}.`, item.key);
  for (const f of files) {
    if (f.size > MAX_PHOTO) throw new Bad("That file is over 5 MB, too large for us to receive here. Please email it to info@supabsorb.com, and send the form without it.", item.key);
    const ext = extOf(f.name), type = String(f.type || "").toLowerCase();
    if (!FILE_TYPES[ext] || (!GENERIC_TYPES.includes(type) && !FILE_TYPES[ext].includes(type)))
      throw new Bad("Please attach a PDF, Word, Excel or CSV file, or a photo (JPG, PNG, WebP or HEIC).", item.key);
  }
  return files.map((f) => {
    const ext = extOf(f.name), type = String(f.type || "").toLowerCase();
    const name = String(f.name || "").replace(/[^\w.\- ]+/g, "_").slice(-120) || `file.${ext}`;
    return { file: f, field: item.field || "Photos", contentType: FILE_TYPES[ext].includes(type) ? type : FILE_TYPES[ext][0], filename: name };
  });
}

function photosFrom(b, item, maxPhotos) {
  if (!item) return [];
  if (item.type === "files") return filesFrom(b, item);
  const files = [].concat(b[item.key] || []).filter((f) => f && typeof f === "object" && "arrayBuffer" in f && f.size > 0);
  if (files.length > maxPhotos) throw new Bad(`Please choose up to ${maxPhotos} photos.`, item.key);
  for (const f of files) {
    if (f.size > MAX_PHOTO) throw new Bad("One photo is too large for us to receive. Please choose a smaller one.", item.key);
    if (f.type && !PHOTO_TYPES.includes(f.type.toLowerCase())) throw new Bad("Please choose photos (JPG, PNG, WebP or HEIC).", item.key);
  }
  return files;
}

function build(form, site, b) {
  const spine = {}, prog = {}, details = [], message = [];
  let title = "", photoItem = null;
  const answers = {};
  for (const item of form.spec) {
    if (item.const != null) { if (item.prog) prog[item.prog] = item.const; continue; }
    if (item.type === "photos" || item.type === "files") { photoItem = item; continue; }
    let v;
    try { v = ask(item, b); } catch (e) { if (e instanceof Bad && !e.field) e.field = item.key; throw e; }
    answers[item.key] = v;
    const empty = v === "" || (Array.isArray(v) && !v.length);
    if (item.title && v) title = v;
    if (item.spine === "Message") { if (!empty) message.push([item.label, v]); continue; }
    if (item.spine) { if (!empty || typeof v === "boolean") spine[item.spine] = v; }
    if (item.prog) { if (!empty || typeof v === "boolean") prog[item.prog] = v; }
    if (!item.spine && !item.prog && !empty && typeof v !== "boolean") details.push(`${item.label}: ${Array.isArray(v) ? v.join(", ") : v}`);
  }
  if (message.length === 1) spine["Message"] = message[0][1];
  else if (message.length > 1) spine["Message"] = message.map(([l, v]) => `${l}: ${v}`).join("\n\n");
  if (details.length) spine["Details"] = details.join("\n");

  // who gets the team email: the first route that matches, else the form's inbox, else the site's
  let inbox = form.inbox || site.inbox;
  for (const r of form.routes) if (answers[r.field] === r.equals && r.inbox) { inbox = r.inbox; break; }

  const who = title || spine["Name"] || "Someone";
  spine["Entry"] = `${who} · ${form.label} · ${site.host}`;
  spine["Received"] = new Date().toISOString();
  spine["Status"] = "New";
  if (inbox) spine["Email to"] = inbox;
  if (form.programme !== "None") {
    prog["Application"] = `${who} · ${form.label}`;
    prog["Decision"] = "New";
    const addsTerms = form.spec.some((i) => i.addsTerms && answers[i.key] === true);
    prog["Terms version"] = addsTerms && form.extra ? `${form.terms} + ${form.extra}` : form.terms;
  }
  return { spine, prog, who: title || first(spine["Name"]), photos: photosFrom(b, photoItem, form.maxPhotos) };
}

// ---------- Turnstile ----------
async function turnstileOK(token, secret, ip) {
  if (!token) return { ok: false, codes: ["no token sent by the page"] };
  const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({ secret, response: token, remoteip: ip || "" }),
  });
  const j = await r.json().catch(() => ({}));
  // Cloudflare's own reason codes (e.g. invalid-input-secret), returned so a failed check can be told apart.
  return { ok: j.success === true, codes: j["error-codes"] || [] };
}

// ---------- writes (typecast always false) ----------
async function writeRow(env, table, fields) {
  const r = await airtable(env, encodeURIComponent(table), { method: "POST", body: JSON.stringify({ records: [{ fields }], typecast: false }) });
  if (!r.ok) throw new Error(`Robin ${table} ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return (await r.json()).records[0].id;
}
async function patchRow(env, table, id, fields) {
  const r = await airtable(env, encodeURIComponent(table), { method: "PATCH", body: JSON.stringify({ records: [{ id, fields }], typecast: false }) });
  if (!r.ok) throw new Error(`Robin patch ${r.status}: ${(await r.text()).slice(0, 200)}`);
}
async function uploadPhoto(env, recordId, file, i) {
  // a "files" item arrives wrapped: { file, field, contentType, filename }; a photo arrives as the File itself
  const w = file && file.file ? file : null;
  if (w) file = w.file;
  const bytes = new Uint8Array(await file.arrayBuffer());
  let bin = ""; for (let k = 0; k < bytes.length; k += 0x8000) bin += String.fromCharCode(...bytes.subarray(k, k + 0x8000));
  const ext = (file.name || "").split(".").pop().slice(0, 5).replace(/[^a-z0-9]/gi, "") || "jpg";
  const field = encodeURIComponent(w ? w.field : "Photos");
  const r = await fetch(`https://content.airtable.com/v0/${env.ROBIN_BASE}/${recordId}/${field}/uploadAttachment`, {
    method: "POST", headers: { Authorization: `Bearer ${env.ROBIN_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(w ? { contentType: w.contentType, filename: w.filename, file: btoa(bin) }
      : { contentType: file.type || "image/jpeg", filename: `work-${i + 1}.${ext}`, file: btoa(bin) }),
  });
  if (!r.ok) throw new Error(`photo ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

// One AS Signal per entry. It carries a first name or business and the form, never an email, phone or message text.
async function raiseSignal(env, site, form, who, page, recordId) {
  if (!env.ACTION_CENTER_TOKEN) return "";
  const key = `robin-form:${recordId}`;
  const r = await fetch(`https://api.airtable.com/v0/${SIGNALS.base}/${SIGNALS.table}`, {
    method: "POST", headers: { Authorization: `Bearer ${env.ACTION_CENTER_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify({ typecast: false, records: [{ fields: {
      fldhtJGU2ZT5WMyyH: `${site.brand} site · ${form.label} from ${who}`,
      fldbj4pMCwLyuULW9: ["Ashrey"],
      fldj57xzQiqd9MeyU: `${form.label} sent on ${site.host}${page ? " (" + page + ")" : ""}. Read and answer it in ARC Robin; mark the entry Replied there, then this signal Done.`,
      fldrxZrxLhXOOOArW: "Open",
      fldMXIZZrbORhaCmQ: "Task",
      fldlscMSTnl6AZjNU: key,
      fldGStA0Das02f3Te: `https://airtable.com/${env.ROBIN_BASE}/${env.ROBIN_SUBMISSIONS_TABLE}/${recordId}`,
      fldoqb614Yful5nV4: [SIGNALS.project],
    } }] }),
  });
  if (!r.ok) { console.error("signal", r.status, (await r.text()).slice(0, 200)); return ""; }
  return key;
}

// ---------- handler ----------
const CONFIG_ERR = "This form is not switched on yet. Please email info@supabsorb.com.";

export async function handleForm(request, env) {
  if (!env.ROBIN_TOKEN || !env.ROBIN_BASE) return json({ ok: false, error: CONFIG_ERR, why: !env.ROBIN_TOKEN ? "no ROBIN_TOKEN on this Worker" : "no ROBIN_BASE" }, 503);
  const url = new URL(request.url);
  let sites;
  try { sites = await robinConfig(env); } catch (e) { console.error(e.message); return json({ ok: false, error: CONFIG_ERR, why: String(e.message).slice(0, 120) }, 503); }

  // same-site: the page that sent this must be one of a Robin site's own hostnames
  const origin = request.headers.get("origin");
  const site = siteFor(sites, origin ? hostOf(origin) : url.hostname, env);
  if (!site) return json({ ok: false, error: "Not allowed." }, 403);

  // GET /api/form/config → what the page needs to put Turnstile on its forms
  if (request.method === "GET") {
    // the public inbox each form lands in, so a page can say "email us instead" with the right address
    const mail = {};
    for (const f of site.forms) mail[f.kind] = { inbox: f.inbox || site.inbox || "", routes: f.routes.filter((r) => r.inbox).map((r) => ({ field: r.field, equals: r.equals, inbox: r.inbox })) };
    return json({ ok: true, sitekey: site.sitekey, kinds: site.forms.map((f) => f.kind), mail });
  }

  let b;
  try { b = await readBody(request); } catch { return json({ ok: false, error: "We couldn't read the form." }, 400); }

  // A field people never see, and a send faster than a person can type: pretend it worked, keep nothing.
  if (txt(b.web, 500) || (Number(b.t) && Date.now() - Number(b.t) < MIN_MS)) return json({ ok: true });

  // Turnstile is not optional: no key or secret means the form is off, never open.
  if (!site.sitekey || !env.TURNSTILE_SECRET) return json({ ok: false, error: CONFIG_ERR, why: !site.sitekey ? "no site key in Robin" : "no TURNSTILE_SECRET on this Worker" }, 503);
  const ts = await turnstileOK(b["cf-turnstile-response"], env.TURNSTILE_SECRET, request.headers.get("cf-connecting-ip"));
  if (!ts.ok) {
    console.error("turnstile", ts.codes.join(","));
    return json({ ok: false, error: "Please confirm you're not a robot, then send again.", why: ts.codes.join(", ") }, 400);
  }

  const form = site.forms.find((f) => f.kind === b.kind);
  if (!form) return json({ ok: false, error: "We couldn't tell which form this is." }, 400);
  let rec;
  try { rec = build(form, site, b); } catch (e) {
    if (e instanceof Bad) return json({ ok: false, error: e.message, field: e.field }, 400);
    throw e;
  }

  try {
    const fields = { ...rec.spine, "Page": txt(b.page, 200), "Verified": true, "Site link": [site.id], "Form link": [form.id] };
    if (form.programme !== "None") {
      const progId = await writeRow(env, PROGRAMME_TABLE[form.programme], rec.prog);
      fields[PROGRAMME_LINK[form.programme]] = [progId];
    }
    const id = await writeRow(env, "Submissions", fields);
    for (const [i, file] of rec.photos.entries()) {
      try { await uploadPhoto(env, id, file, i); } catch (e) { console.error(e.message); }
    }
    let signal = "";
    try { signal = await raiseSignal(env, site, form, rec.who, fields["Page"], id); } catch (e) { console.error("signal", e.message); }
    // Last: the tick that sends the team email, so it always carries the photos. One retry; the signal is the backstop.
    const test = TEST_NAME.test(String(fields["Name"] || ""));
    const done = { ...(test ? {} : { "Ready to email": true }), ...(signal ? { Signal: signal } : {}) };
    if (Object.keys(done).length) try { await patchRow(env, "Submissions", id, done); } catch (e) { console.error(e.message); try { await patchRow(env, "Submissions", id, done); } catch (e2) { console.error(e2.message); } }
    return json({ ok: true });
  } catch (e) {
    console.error(e.message);
    return json({ ok: false, error: "Something went wrong on our side. Please email info@supabsorb.com and we'll reply within one business day." }, 502);
  }
}

export const formMethodNotAllowed = () => json({ ok: false, error: "Use POST." }, 405);
