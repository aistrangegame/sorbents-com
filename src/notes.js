// /api/notes — the page-feedback layer: anybody walking this staging site can leave a note,
// typed, spoken, or with a picture, about a whole page or one spot on it. Every note is written
// straight into the ARC Action Center ("AS Page Notes"), the same table every other staging site
// (and akaswisdom.com) writes to — so Ashrey sees it all in one place instead of a separate
// Google Doc per reviewer. No login: just a name.
//
// Secrets (Cloudflare → Workers → sorbents-com → Settings → Variables and Secrets):
//   ACTION_CENTER_TOKEN   a personal access token with data.records:read + data.records:write
//                         on the ARC Action Center base (appDj0cvmKGYFOXuW) only.
//                         (Separate from AIRTABLE_TOKEN, which is scoped to CRM - Eagle for the forms.)
//
// Nothing here touches CRM - Eagle or the five customer-facing forms in form.js.

const NOTES_BASE = "appDj0cvmKGYFOXuW";              // ARC Action Center
const NOTES_TABLE = "tblhxQwrGN7q1SDvb";             // AS Page Notes
const PROJECT_ID = "rec51NpjzvtgJ5n0u";              // AS Projects · "superabsorbentmats.com: the Sorbents B2B website"
const SITE_PREFIX = "superabsorbentmats.com";             // stamped into Page so rows read as "superabsorbentmats.com/..."

const F = {
  page: "fldmjfQnmWFLcOAko", section: "fldP7Vf83a86zb8kI", sectionTitle: "fldvIHh0pMetx4l4E",
  note: "fldcPoZJvP2d0IyZ9", name: "fldLLg0fH4jwZxoAw", status: "fldAXOhAplf1SauRU",
  reply: "fldd9i7HaDhp4PJQU", created: "fldQcK8AtrPuZJc32", project: "fldBtMAZmyZwAnXVX",
  kind: "fld2Th3NVHi97JBeK", spot: "fldEAZXBzlMwYZALG", attachment: "fld75G19QFQzUyW2H",
};

const MAX_FILE = 5 * 1024 * 1024; // 5MB, matches the other sites' notes layers
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const clean = (s, n) => String(s || "").replace(/[\u0000-\u0008\u000B-\u001F]/g, "").trim().slice(0, n);

function atHeaders(env) {
  return { Authorization: `Bearer ${env.ACTION_CENTER_TOKEN}`, "content-type": "application/json" };
}

async function listNotes(env, page) {
  const q = new URLSearchParams({
    filterByFormula: `{Page}='${page.replace(/'/g, "\\'")}'`,
    "sort[0][field]": "Created", "sort[0][direction]": "desc",
    pageSize: "100",
  });
  const r = await fetch(`https://api.airtable.com/v0/${NOTES_BASE}/${NOTES_TABLE}?${q}`, { headers: atHeaders(env) });
  if (!r.ok) throw new Error("airtable " + r.status);
  const d = await r.json();
  return d.records.map((x) => ({
    id: x.id,
    section: x.fields["Section"] || "page",
    sectionTitle: x.fields["Section Title"] || "",
    spot: x.fields["Spot"] || "",
    text: x.fields["Note"] || "",
    name: x.fields["Name"] || "",
    kind: x.fields["Kind"] || "Text",
    status: x.fields["Status"] || "New",
    reply: x.fields["Reply"] || "",
    created: x.fields["Created"] || "",
    file: x.fields["Attachment"]?.[0]?.url || null,
    fileType: x.fields["Attachment"]?.[0]?.type || null,
  }));
}

async function createNote(env, fields) {
  const r = await fetch(`https://api.airtable.com/v0/${NOTES_BASE}/${NOTES_TABLE}`, {
    method: "POST",
    headers: atHeaders(env),
    body: JSON.stringify({ records: [{ fields }], typecast: false }), // no new select options, ever
  });
  if (!r.ok) throw new Error("airtable " + r.status + ": " + (await r.text()).slice(0, 300));
  return (await r.json()).records[0].id;
}

async function attachFile(env, recordId, blob, filename) {
  const buf = await blob.arrayBuffer();
  let binary = "";
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  const base64 = btoa(binary);
  const r = await fetch(`https://content.airtable.com/v0/${NOTES_BASE}/${recordId}/${F.attachment}/uploadAttachment`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.ACTION_CENTER_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify({ contentType: blob.type || "application/octet-stream", filename, file: base64 }),
  });
  if (!r.ok) throw new Error("airtable upload " + r.status + ": " + (await r.text()).slice(0, 300));
}

export async function handleNotes(request, env) {
  if (!env.ACTION_CENTER_TOKEN) return json({ error: "notes aren't set up on this site yet" }, 503);

  const url = new URL(request.url);
  try {
    if (request.method === "GET") {
      const page = clean(url.searchParams.get("page"), 160);
      if (!page) return json({ error: "page missing" }, 400);
      return json({ notes: await listNotes(env, `${SITE_PREFIX}/${page}`) });
    }

    if (request.method === "POST") {
      const fd = await request.formData();
      const page = clean(fd.get("page"), 160);
      const name = clean(fd.get("name"), 80);
      const text = clean(fd.get("text"), 4000);
      const spot = clean(fd.get("spot"), 400);
      const section = clean(fd.get("section"), 80) || "page";
      const sectionTitle = clean(fd.get("sectionTitle"), 200);
      const file = fd.get("file"); // a Blob/File, or null

      if (!page) return json({ error: "page missing" }, 400);
      if (!name) return json({ error: "Please add your name so we know who to thank." }, 400);
      const hasFile = file && typeof file === "object" && "size" in file && file.size > 0;
      if (!text && !hasFile) return json({ error: "Type, speak, or add a picture first." }, 400);
      if (hasFile && file.size > MAX_FILE) return json({ error: "That file is too large (5MB max)." }, 400);

      const kind = !hasFile ? "Text" : String(file.type || "").startsWith("audio/") ? "Voice" : "Picture";

      const fields = {
        [F.page]: `${SITE_PREFIX}/${page}`,
        [F.section]: section,
        [F.sectionTitle]: sectionTitle,
        [F.note]: text || `(${kind.toLowerCase()} note)`,
        [F.name]: name,
        [F.kind]: kind,
        [F.spot]: spot,
        [F.status]: "New",
        [F.project]: [PROJECT_ID],
      };

      const id = await createNote(env, fields);
      if (hasFile) {
        const filename = kind === "Voice" ? "voice-note" + (file.name?.includes(".") ? file.name.slice(file.name.lastIndexOf(".")) : ".webm")
                                           : (file.name || "picture.jpg");
        try { await attachFile(env, id, file, filename); } catch (e) { console.error(e.message); } // note is saved either way
      }
      return json({ ok: true, id });
    }

    return json({ error: "method" }, 405);
  } catch (e) {
    console.error(e.message);
    return json({ error: "Notes aren't available right now. Please try again shortly." }, 502);
  }
}

export const notesMethodNotAllowed = () => json({ error: "Use GET or POST." }, 405);
