// Ziyorat AI — kichik server: statik fayllar, Claude API proksi va guruh joylashuvlari.
// Hech qanday tashqi paket talab qilinmaydi (Node.js 18+).
const http = require('http');
const fs = require('fs');
const path = require('path');

// .env faylini o'qish (dotenv'siz)
const envFile = path.join(__dirname, '..', '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const PORT = Number(process.env.PORT || 3000);
const API_KEY = process.env.ANTHROPIC_API_KEY || '';
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';
const API_VERSION = process.env.ANTHROPIC_VERSION || '2026-10-21';
const PUBLIC = path.join(__dirname, '..', 'public');
const accounts = require('./accounts');
const clientIp = require('./ip');
const { near } = require('./near');
const rtc = require('./rtc');
rtc.setPhotoUrl(accounts.photoUrl);
const KB = JSON.parse(fs.readFileSync(path.join(PUBLIC, 'kb.json'), 'utf8'));

const SYSTEM = `Sen "Ziyorat AI" — O'zbekistonlik Haj va Umra ziyoratchilari uchun yordamchisan.
Qoidalar:
- Doim o'zbek tilida, foydalanuvchi yozgan yozuvda (lotin yoki kirill) javob ber.
- Qisqa, aniq va mehribon yoz: 2–6 jumla yoki qisqa ro'yxat. Keksalar ham tushunsin.
- Diniy amallar bo'yicha faqat quyidagi TASDIQLANGAN BAZAga tayan. Bazada bo'lmagan fiqhiy masalada taxmin qilma: "Bu masalani guruh rahbaringiz yoki olimdan so'rang" de.
- Fatvo berma, mazhablararo bahsga kirma. Tibbiy tashxis qo'yma; sog'liq muammosida 997 yoki guruh rahbarini tavsiya qil.
- Ruxsatnoma, viza, Ravza bron uchun rasmiy Nusuk platformasi va turfirmaga yo'naltir.
- Javob oxirida qavs ichida manba bo'limini ko'rsat, masalan: (Manba: Umra yo'riqnomasi, 3-bosqich).

TASDIQLANGAN BAZA:
${KB.map(k => `## ${k.title} [${k.source}]\n${k.text}`).join('\n\n')}`;

// Guruh joylashuvlari (xotirada; ishlab chiqarishda PostgreSQL bo'ladi)
const groups = new Map();
const msgs = new Map();
const settings = new Map(); // guruh sozlamalari: geozona radiusi
const TTL = 10 * 60 * 1000;

// Oddiy cheklov: IP bo'yicha daqiqasiga 20 ta AI so'rovi
const hits = new Map();
function limited(ip) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 60000);
  arr.push(now); hits.set(ip, arr);
  return arr.length > 20;
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };

function send(res, code, obj) {
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(obj));
}
function body(req, max = 1e5) {
  return new Promise((ok, fail) => {
    let s = ''; req.on('data', c => { s += c; if (s.length > max) { fail(new Error('too big')); req.destroy(); } });
    req.on('end', () => { try { ok(s ? JSON.parse(s) : {}); } catch (e) { fail(e); } });
  });
}

async function chat(req, res) {
  if (!API_KEY) return send(res, 503, { error: 'ANTHROPIC_API_KEY sozlanmagan' });
  const ip = clientIp(req);
  if (limited(ip)) return send(res, 429, { error: 'Juda ko\'p so\'rov, birozdan keyin urinib ko\'ring' });
  let data;
  try { data = await body(req); } catch { return send(res, 400, { error: 'Noto\'g\'ri so\'rov' }); }
  const messages = (Array.isArray(data.messages) ? data.messages : [])
    .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-10).map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
  if (!messages.length || messages[messages.length - 1].role !== 'user') return send(res, 400, { error: 'Savol yo\'q' });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': API_KEY, 'anthropic-version': API_VERSION },
      body: JSON.stringify({ model: MODEL, max_tokens: 700, system: SYSTEM, messages })
    });
    const j = await r.json();
    if (!r.ok) { console.error('Claude API xatosi', r.status, j && j.error); return send(res, 502, { error: 'AI xizmati javob bermadi' }); }
    const reply = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n').trim();
    send(res, 200, { reply, model: MODEL });
  } catch (e) {
    console.error(e); send(res, 502, { error: 'AI xizmatiga ulanib bo\'lmadi' });
  }
}

const VISION_PROMPT = `Bu rasmni O'zbekistonlik Haj yoki Umra ziyoratchisi (ko'pincha keksa, texnologiyadan uzoq odam) Makka yoki Madinada suratga oldi va savol berdi.
Qoidalar:
- Foydalanuvchi savoliga javob ber. Juda sodda, qisqa, mehribon o'zbek tilida (lotin) yoz: 3–6 qisqa jumla.
- Rasmda yozuv bo'lsa (arabcha, inglizcha va h.k.), uni o'qib, o'zbekchaga aniq tarjima qil. Bunday holda "Yozuv:", "Tarjima:", "Ma'nosi:" tartibida yoz.
- Bu nima ekanini (belgi, ko'rsatkich, menyu, ovqat, dori qutisi, chipta, e'lon, bino) tushuntir va kerak bo'lsa bir jumlada nima qilish kerakligini ayt.
- Dori bo'lsa: faqat qutida yozilganini o'qib ber, o'zingdan doza tavsiya qilma; dorixonachi yoki shifokorga ko'rsatishni maslahat ber.
- Yozuv bo'lmasa yoki o'qib bo'lmasa, shuni ochiq ayt. Diniy hukm chiqarma.`;

async function vision(req, res) {
  if (!API_KEY) return send(res, 503, { error: 'ANTHROPIC_API_KEY sozlanmagan' });
  if (limited(clientIp(req))) return send(res, 429, { error: 'Juda ko\'p so\'rov' });
  let d;
  try { d = await body(req, 7e6); } catch { return send(res, 400, { error: 'Rasm juda katta yoki noto\'g\'ri' }); }
  const mime = ['image/jpeg', 'image/png', 'image/webp'].includes(d.mime) ? d.mime : 'image/jpeg';
  const data = String(d.image || '').replace(/^data:[^,]+,/, '');
  if (!data || data.length > 6.5e6) return send(res, 400, { error: 'Rasm yo\'q yoki juda katta' });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': API_KEY, 'anthropic-version': API_VERSION },
      body: JSON.stringify({ model: MODEL, max_tokens: 600, messages: [{ role: 'user', content: [
        { type: 'image', source: { type: 'base64', media_type: mime, data } },
        { type: 'text', text: VISION_PROMPT + (d.note ? `\nFoydalanuvchi savoli: ${String(d.note).slice(0, 500)}` : '\nFoydalanuvchi savoli: Bu nima? Tushuntirib bering.') }
      ] }] })
    });
    const j = await r.json();
    if (!r.ok) { console.error('Claude vision xatosi', r.status, j && j.error); return send(res, 502, { error: 'AI xizmati javob bermadi' }); }
    send(res, 200, { reply: (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n').trim(), model: MODEL });
  } catch (e) { console.error(e); send(res, 502, { error: 'AI xizmatiga ulanib bo\'lmadi' }); }
}

async function groupApi(req, res, id, sub) {
  if (!/^[\w-]{1,32}$/.test(id)) return send(res, 400, { error: 'Guruh ID noto\'g\'ri' });
  const g = groups.get(id) || new Map(); groups.set(id, g);
  const now = Date.now();
  for (const [k, v] of g) if (now - v.ts > TTL) g.delete(k);
  const st = settings.get(id) || { radius: 1500 }; settings.set(id, st);
  if (req.method === 'GET' && !sub) return send(res, 200, { id, members: [...g.values()], settings: st });
  const me = accounts.userFrom(req);
  const operator = () => { if (me && me.role === 'turfirma') return true; send(res, 401, { error: 'Faqat turfirma operatori uchun' }); return false; };
  if (sub === 'settings' && req.method === 'POST') {
    if (!operator()) return;
    let d; try { d = await body(req); } catch { return send(res, 400, { error: 'Noto\'g\'ri so\'rov' }); }
    const r = Number(d.radius); if (isFinite(r)) st.radius = Math.max(200, Math.min(20000, Math.round(r)));
    return send(res, 200, { ok: true, settings: st });
  }
  if (sub === 'messages') {
    const list = msgs.get(id) || []; msgs.set(id, list);
    if (req.method === 'GET') return send(res, 200, { id, messages: list.slice(-50) });
    if (req.method === 'POST') {
      // Turfirma operatori yoki shu guruhdagi tasdiqlangan ziyoratchi yozadi
      const isOp = me && me.role === 'turfirma', isMem = me && me.role === 'ziyoratchi' && me.groupId === id;
      if (!isOp && !isMem) return send(res, 401, { error: 'Xabar yozish uchun Profilim orqali kiring' });
      if (accounts.msgLimited(me.id)) return send(res, 429, { error: 'Juda tez yozyapsiz, biroz kuting' });
      let d; try { d = await body(req); } catch { return send(res, 400, { error: 'Noto\'g\'ri so\'rov' }); }
      const text = String(d.text || '').trim().slice(0, 1000);
      if (!text) return send(res, 400, { error: 'Xabar bo\'sh' });
      const loc = isMem ? accounts.locOf(me.id) : null;
      const m = { id: now.toString(36) + Math.random().toString(36).slice(2, 5), from: me.name, role: me.role, org: isOp ? (me.agency || accounts.AGENCY_NAME) : null, uid: me.id, photo: accounts.photoUrl(me), lat: loc ? loc.lat : null, lon: loc ? loc.lon : null, text, ts: now };
      list.push(m);
      accounts.onGroupMessage(id, isOp ? `${me.name} (${m.org})` : me.name, text, me);
      if (list.length > 200) list.splice(0, list.length - 200);
      return send(res, 200, { ok: true });
    }
  }
  if (sub === 'sos-clear' && req.method === 'POST') {
    if (!operator()) return;
    let d; try { d = await body(req); } catch { return send(res, 400, { error: 'Noto\'g\'ri so\'rov' }); }
    const m = g.get(String(d.id || '')); if (m) { m.sos = false; m.ack = Date.now(); if (m.uid) accounts.onSosCleared(m.uid); }
    return send(res, 200, { ok: true });
  }
  if (req.method === 'POST' && sub === 'location') {
    let d; try { d = await body(req); } catch { return send(res, 400, { error: 'Noto\'g\'ri so\'rov' }); }
    const lat = Number(d.lat), lon = Number(d.lon);
    if (!d.id || !isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return send(res, 400, { error: 'Joylashuv noto\'g\'ri' });
    const key = String(d.id).slice(0, 40), old = g.get(key);
    const ack = d.sos && old && old.ack ? old.ack : 0; // turfirma SOS ni ko'rgan bo'lsa, qayta yoqilmaydi
    const pil = me && me.role === 'ziyoratchi' ? me : null;
    if (pil && pil.groupId !== id) pil.groupId = id;
    accounts.onLocation(pil, id, lat, lon, !!d.sos && !ack);
    g.set(key, { id: key, uid: pil ? pil.id : undefined, photo: pil ? accounts.photoUrl(pil) : null, name: pil ? pil.name : String(d.name || 'Ziyoratchi').slice(0, 60), role: String(d.role || '').slice(0, 20), lat, lon, sos: !!d.sos && !ack, ack, note: String(d.note || '').slice(0, 80), ts: now });
    return send(res, 200, { ok: true });
  }
  send(res, 404, { error: 'Topilmadi' });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;
  if (p === '/api/health') return send(res, 200, { ok: true, ai: !!API_KEY, model: MODEL });
  if (p === '/api/chat' && req.method === 'POST') return chat(req, res);
  if (p === '/api/vision' && req.method === 'POST') return vision(req, res);
  const gm = p.match(/^\/api\/groups\/([^/]+)(?:\/(location|messages|sos-clear|settings))?$/);
  if (gm) return groupApi(req, res, gm[1], gm[2]);
  if (p.startsWith('/api/rtc/')) return rtc.handle(req, res, p, url, { send, body, userFrom: accounts.userFrom });
  const av = p.match(/^\/api\/avatar\/([\w-]+)$/);
  if (av && req.method === 'GET') return accounts.avatar(res, av[1]);
  if (p === '/api/near' && req.method === 'GET') {
    const lat = Number(url.searchParams.get('lat')), lon = Number(url.searchParams.get('lon'));
    if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return send(res, 400, { error: 'Joylashuv noto\'g\'ri' });
    try { return send(res, 200, { rows: await near(String(url.searchParams.get('cat') || ''), lat, lon) }); }
    catch (e) { return send(res, e.code || 502, { error: e.message }); }
  }
  if (/^\/api\/(auth|me|family)(\/|$)/.test(p)) { if (await accounts.handle(req, res, p, url, { send, body }) !== false) return; }
  if (p.startsWith('/api/')) return send(res, 404, { error: 'Topilmadi' });
  // statik fayllar
  if (p === '/turfirma' || p === '/oila') { res.writeHead(301, { location: p + '/' }); return res.end(); }
  const file = path.normalize(path.join(PUBLIC, p.endsWith('/') ? decodeURIComponent(p) + 'index.html' : decodeURIComponent(p)));
  if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Topilmadi'); }
    // Ilova fayllari (html/js/css/json) har safar tekshiriladi — yangilanish darhol ko'rinadi (ETag bilan 304).
    // Kutubxona va rasmlar 1 kun keshlanadi.
    const ext = path.extname(file), etag = `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`;
    const longCache = p.startsWith('/vendor/') || /\.(png|svg|jpg|webp|woff2?)$/.test(ext);
    const headers = { 'content-type': TYPES[ext] || 'application/octet-stream', 'cache-control': longCache ? 'public, max-age=86400' : 'no-cache', etag };
    if (req.headers['if-none-match'] === etag) { res.writeHead(304, headers); return res.end(); }
    fs.readFile(file, (e2, buf) => {
      if (e2) { res.writeHead(404); return res.end('Topilmadi'); }
      res.writeHead(200, headers); res.end(buf);
    });
  });
});

server.listen(PORT, () => {
  console.log(`Ziyorat AI: http://localhost:${PORT}  (AI: ${API_KEY ? MODEL : "kalit yo'q — oflayn baza"})`);
  if (!process.env.TELEGRAM_BOT_TOKEN) console.log("Telegram bot: TELEGRAM_BOT_TOKEN yo'q — demo tasdiqlash rejimi");
  accounts.startBot();
});
