// POST /api/free-class — sign-ups for the free live taster class (landing page → "Join the free class").
// No login. One sign-up per WhatsApp number: signing up again updates the day. Only the facilitator can read them
// (Facilitator → Free class), where the numbers can be copied to send the Google Meet link on WhatsApp.

const crypto = require("crypto");
const { ready, db, send, readJson } = require("./_fb");

// Keep in step with window.MAVEN_FREE_CLASS in assets/site-config.js.
const SESSIONS = {
  "sat-19-dec": "2026-12-19T18:00:00+01:00",
  "sun-20-dec": "2026-12-20T18:00:00+01:00"
};
const cut = (v, n) => { const s = String(v == null ? "" : v).replace(/\s+/g, " ").trim(); return s ? s.slice(0, n) : null; };

// Nigerian numbers in any common form (0803…, 803…, +234 803…, 234803…) become 234XXXXXXXXXX.
// Numbers from other countries are kept as typed with "+", if they look like a full international number.
function phone(v) {
  const raw = String(v || "").trim(), d = raw.replace(/\D/g, "");
  if (/^0[789][01]\d{8}$/.test(d)) return "234" + d.slice(1);
  if (/^[789][01]\d{8}$/.test(d)) return "234" + d;
  if (/^234[789][01]\d{8}$/.test(d)) return d;
  if (raw.startsWith("+") && d.length >= 8 && d.length <= 15 && !d.startsWith("234")) return d;
  return null;
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "method" });
  if (!ready()) return send(res, 503, { error: "not_configured" });
  const b = await readJson(req);
  if (b.website) return send(res, 200, { ok: true }); // honeypot: bots fill every field

  const name = cut(b.name, 80), wa = phone(b.whatsapp), session = String(b.session || "");
  if (!name || name.length < 2) return send(res, 400, { error: "name" });
  if (!wa) return send(res, 400, { error: "whatsapp" });
  if (!SESSIONS[session]) return send(res, 400, { error: "session" });
  if (Date.now() > Date.parse(SESSIONS[session])) return send(res, 400, { error: "session_over" });

  const now = new Date().toISOString();
  try {
    const id = "fc_" + crypto.createHash("sha256").update(wa).digest("hex").slice(0, 24);
    const ref = db().collection("free_class_signups").doc(id), cur = await ref.get();
    await ref.set({ id, name, whatsapp: wa, session, source: cut(b.source, 40), updated_at: now, created_at: cur.exists ? cur.data().created_at : now }, { merge: true });
    return send(res, 200, { ok: true, updated: cur.exists });
  } catch (e) {
    return send(res, 500, { error: "server" });
  }
};
