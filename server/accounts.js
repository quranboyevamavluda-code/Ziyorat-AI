// Profillar: turfirma, ziyoratchi, oila a'zosi. Kirish Telegram bot orqali tasdiqlanadi.
const fs = require('fs');
const path = require('path');
const { db, save, newId, DIR } = require('./store');
const AVA = path.join(DIR, 'avatars');
const tg = require('./telegram');
const clientIp = require('./ip');

const ROLES = { ziyoratchi: 'Ziyoratchi', oila: 'Oila a\'zosi', turfirma: 'Turfirma operatori' };
const AGENCY_CODE = process.env.AGENCY_CODE || 'NUR-SAFAR-2026';
const AGENCY_NAME = process.env.AGENCY_NAME || 'Nur Safar';
const LOGIN_TTL = 10 * 60 * 1000;
const SESSION_TTL = 30 * 24 * 3600 * 1000;
const INVITE_TTL = 7 * 24 * 3600 * 1000;
const STAGES = [
  ['jonadi', 'Toshkentdan jo\'nadi'], ['yetdi', 'Jiddaga yetib keldi'], ['joylashdi', 'Makkadagi mehmonxonaga joylashdi'],
  ['umra', 'Umra amallari bajarildi'], ['madina', 'Madinaga jo\'nadi'], ['qaytmoqda', 'Toshkentga qaytmoqda']
];

// Kirish so'rovlari va oxirgi joylashuvlar — qisqa muddatli, xotirada
const logins = new Map();
const lastLoc = new Map(); // userId -> {lat, lon, ts, sos, groupId}

const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const maskPhone = p => p ? String(p).replace(/^(\+?\d{3,5})\d+(\d{2})$/, '$1 *** ** $2') : '';

const photoUrl = u => u && u.photo ? `/api/avatar/${u.id}?v=${u.photo}` : null;
function publicUser(u) {
  return u && { id: u.id, role: u.role, roleName: ROLES[u.role], name: u.name, phone: maskPhone(u.phone), groupId: u.groupId || null, agency: u.agency || null, photo: photoUrl(u), notify: u.notify !== false, telegram: !!u.tgChat };
}

function userFrom(req) {
  const m = String(req.headers.authorization || '').match(/^Bearer\s+([\w-]{20,})$/);
  if (!m) return null;
  const s = db.sessions[m[1]];
  if (!s || Date.now() - s.ts > SESSION_TTL) return null;
  return db.users[s.userId] || null;
}

const familyOf = pilgrimId => Object.values(db.users).filter(u => u.role === 'oila' && u.pilgrimId === pilgrimId);
const usersInGroup = gid => Object.values(db.users).filter(u => u.role === 'ziyoratchi' && u.groupId === gid);
const operators = () => Object.values(db.users).filter(u => u.role === 'turfirma');
const notifyAll = (list, text) => list.forEach(u => u.tgChat && tg.send(u.tgChat, text));

// Xabar uchun joylashuv: oxirgi 15 daqiqada ulashilgan bo'lsa
function locOf(id) { const l = lastLoc.get(id); return l && Date.now() - l.ts < 15 * 60 * 1000 ? { lat: l.lat, lon: l.lon } : null; }
const msgHits = new Map();
function msgLimited(id) { const now = Date.now(), a = (msgHits.get(id) || []).filter(t => now - t < 60000); a.push(now); msgHits.set(id, a); return a.length > 10; }
function avatar(res, id) {
  if (!/^[\w-]{6,20}$/.test(id)) { res.writeHead(404); return res.end(); }
  fs.readFile(path.join(AVA, id + '.jpg'), (err, buf) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=86400' }); res.end(buf);
  });
}

// ---- Bildirishnomalar (server.js dan chaqiriladi) ----
function onGroupMessage(gid, from, text, sender) {
  const to = usersInGroup(gid).filter(u => !sender || u.id !== sender.id).concat(sender && sender.role === 'ziyoratchi' ? operators() : []);
  notifyAll(to, `📢 <b>${esc(from)}</b> (guruh № ${esc(gid)}):\n${esc(text)}`);
}
function onLocation(user, gid, lat, lon, sos) {
  if (!user || user.role !== 'ziyoratchi') return;
  const prev = lastLoc.get(user.id);
  lastLoc.set(user.id, { lat, lon, ts: Date.now(), sos, groupId: gid });
  if (sos && !(prev && prev.sos)) {
    require('./rtc').sos(user, lat, lon);
    const map = `https://maps.google.com/?q=${lat},${lon}`;
    notifyAll(familyOf(user.id), `🆘 <b>${esc(user.name)}</b> «Adashib qoldim» signalini yubordi. Turfirma xabardor qilindi.\n<a href="${map}">Joylashuv</a>`);
    notifyAll(operators(), `🆘 SOS: <b>${esc(user.name)}</b> (guruh № ${esc(gid)})\n<a href="${map}">Xaritada ochish</a>`);
  }
}
function onSosCleared(memberUid) {
  const u = db.users[memberUid];
  if (!u) return;
  const l = lastLoc.get(u.id); if (l) l.sos = false;
  if (u.tgChat) tg.send(u.tgChat, '✅ SOS qabul qilindi. Rahbaringiz yo\'lda — turgan joyingizda kuting.');
  notifyAll(familyOf(u.id), `✅ ${esc(u.name)} ning SOS chaqiruvi turfirma tomonidan qabul qilindi, yordam yuborildi.`);
}

// ---- Telegram bot ----
const TIPS = [
  '💧 Kuniga kamida 2–3 litr suv iching. Zamzam suvi masjidlarda bepul.',
  '🪪 Pasport va vizaning nusxasini telefoningizda ham saqlang, asl nusxani mehmonxona seyfida qoldiring.',
  '📍 Har gal masjidga kirganda qaysi darvozadan kirganingizni eslab qoling (raqami yozilgan bo\'ladi).',
  '☀️ Kunduzi soyabon yoki oq ro\'mol ishlating, issiq urishidan ehtiyot bo\'ling.',
  '🔋 Powerbank oling — GPS va xarita batareyani tez sarflaydi.',
  '👟 Qulay, oldindan kiyib ko\'rilgan oyoq kiyim tanlang: kuniga 10–15 km yuriladi.',
  '💊 Doimiy ichadigan dorilaringizni retsepti bilan yoningizda olib yuring.',
  '🚑 Favqulodda holatda: tez yordam 997, politsiya 999 (Saudiya). Guruh rahbaringiz raqamini saqlang.',
  '🕋 Tavof va sa\'yni Ziyorat AI ilovasidagi GPS hisoblagich bilan sanashingiz mumkin.',
  '🤲 Yaqinlaringiz so\'ragan duolarni ilovadagi «Duo omonati» ro\'yxatiga yozib boring.'
];
const tip = () => TIPS[Math.floor(Math.random() * TIPS.length)];

async function onUpdate(u) {
  const m = u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  const chat = m.chat.id, from = m.from.id, text = (m.text || '').trim();
  const mine = Object.values(db.users).filter(x => x.tgId === from);

  if (m.contact) {
    if (m.contact.user_id !== from) return tg.send(chat, 'Iltimos, <b>o\'z</b> raqamingizni pastdagi tugma orqali ulashing.');
    let login = null;
    for (const l of logins.values()) if (l.tgFrom === from && l.status === 'pending' && (!login || l.ts > login.ts)) login = l;
    if (!login) return tg.send(chat, 'Faol kirish so\'rovi topilmadi. Ilovada «Telegram orqali tasdiqlash» tugmasini qayta bosing.', { reply_markup: { remove_keyboard: true } });
    const phone = '+' + String(m.contact.phone_number).replace(/\D/g, '');
    let user = Object.values(db.users).find(x => x.tgId === from && x.role === login.role);
    if (!user) { user = { id: newId(9), role: login.role, createdAt: Date.now(), notify: true }; db.users[user.id] = user; }
    Object.assign(user, { name: login.name, phone, tgId: from, tgChat: chat });
    if (login.role === 'oila') {
      const inv = db.invites[login.invite];
      user.pilgrimId = inv.pilgrimId; delete db.invites[login.invite];
      const p = db.users[user.pilgrimId];
      if (p && p.tgChat) tg.send(p.tgChat, `👨‍👩‍👧 <b>${esc(user.name)}</b> sizning safaringizni oila a'zosi sifatida kuzatmoqda.`);
    }
    if (login.role === 'turfirma') user.agency = AGENCY_NAME;
    login.status = 'ok'; login.userId = user.id; save();
    const extra = login.role === 'oila' && db.users[user.pilgrimId] ? `\n\nSiz <b>${esc(db.users[user.pilgrimId].name)}</b> safarini kuzatasiz: bosqichlar va SOS xabarlari shu yerga keladi.` : '';
    return tg.send(chat, `✅ Tasdiqlandi! Siz «Ziyorat AI» da <b>${ROLES[login.role]}</b> sifatida kirdingiz. Ilovaga qayting.${extra}\n\nHar kuni ertalab foydali maslahatlar yuboramiz. O'chirish: /obuna`, { reply_markup: { remove_keyboard: true } });
  }

  const start = text.match(/^\/start(?:\s+([\w-]{6,64}))?$/);
  if (start && start[1]) {
    const l = logins.get(start[1]);
    if (!l || l.status !== 'pending' || Date.now() - l.ts > LOGIN_TTL) return tg.send(chat, 'Bu kod eskirgan. Ilovada qaytadan urinib ko\'ring.');
    l.tgFrom = from;
    return tg.send(chat, `Assalomu alaykum, <b>${esc(l.name)}</b>!\n«Ziyorat AI» ga <b>${ROLES[l.role]}</b> sifatida kirishni tasdiqlash uchun pastdagi tugma orqali telefon raqamingizni ulashing.`, {
      reply_markup: { keyboard: [[{ text: '📱 Raqamni ulashish', request_contact: true }]], resize_keyboard: true, one_time_keyboard: true }
    });
  }
  if (text.startsWith('/start')) return tg.send(chat, 'Assalomu alaykum! Bu — <b>Ziyorat AI</b> boti: kirishni tasdiqlaydi, guruh xabarlari, SOS va foydali maslahatlarni yuboradi.\n\nBuyruqlar: /maslahat · /holat · /obuna · /yordam');
  if (text === '/maslahat') return tg.send(chat, tip());
  if (text === '/yordam') return tg.send(chat, '🚑 Tez yordam: <b>997</b>\n👮 Politsiya: <b>999</b>\n🔥 Fuqaro muhofazasi: <b>998</b>\n🇺🇿 O\'zbekiston bosh konsulligi (Jidda) — turfirmangizdan raqamni oling.\n\nIlovada SOS tugmasi joylashuvingizni rahbaringizga yuboradi.');
  if (text === '/obuna') {
    if (!mine.length) return tg.send(chat, 'Avval ilova orqali kiring.');
    const on = !(mine[0].notify !== false); mine.forEach(x => { x.notify = on; }); save();
    return tg.send(chat, on ? '🔔 Kundalik maslahatlar yoqildi.' : '🔕 Kundalik maslahatlar o\'chirildi. Guruh va SOS xabarlari kelaveradi.');
  }
  if (text === '/holat') {
    if (!mine.length) return tg.send(chat, 'Siz hali ilova orqali kirmagansiz.');
    const lines = mine.map(x => {
      if (x.role === 'oila') {
        const p = db.users[x.pilgrimId], st = (db.stages[x.pilgrimId] || []);
        const last = STAGES.filter(s => st.includes(s[0])).pop();
        return `👨‍👩‍👧 ${esc(p ? p.name : '—')}: ${last ? last[1] : 'hali bosqich belgilanmagan'}`;
      }
      return `• ${ROLES[x.role]}: ${esc(x.name)}${x.groupId ? `, guruh № ${esc(x.groupId)}` : ''}`;
    });
    return tg.send(chat, lines.join('\n'));
  }
  if (text) tg.send(chat, 'Buyruqlar: /maslahat · /holat · /obuna · /yordam');
}

// Har kuni Toshkent vaqti bilan 08:00 da maslahat
function dailyTick() {
  const now = new Date(Date.now() + 5 * 3600 * 1000); // UTC+5
  const day = now.toISOString().slice(0, 10);
  if (now.getUTCHours() !== 8 || db.lastDaily === day) return;
  db.lastDaily = day; save();
  const t = '☀️ <b>Kunlik maslahat</b>\n' + tip();
  const seen = new Set();
  for (const u of Object.values(db.users)) if (u.tgChat && u.notify !== false && !seen.has(u.tgChat)) { seen.add(u.tgChat); tg.send(u.tgChat, t); }
}

function startBot() {
  tg.start(onUpdate, () => db.tgOffset, v => { db.tgOffset = v; save(); });
  setInterval(dailyTick, 60 * 1000).unref();
}

// ---- HTTP API ----
const hits = new Map();
function limited(ip, max) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 60000);
  arr.push(now); hits.set(ip, arr); return arr.length > max;
}

async function handle(req, res, p, url, { send, body }) {
  const json = async () => { try { return await body(req); } catch { send(res, 400, { error: 'Noto\'g\'ri so\'rov' }); return null; } };
  const me = userFrom(req);
  const need = role => { if (!me || (role && me.role !== role)) { send(res, 401, { error: 'Avval kiring' }); return false; } return true; };

  if (p === '/api/auth/start' && req.method === 'POST') {
    if (limited(clientIp(req), 10)) return send(res, 429, { error: 'Juda ko\'p urinish, bir daqiqadan keyin' });
    const d = await json(); if (!d) return;
    const role = String(d.role || ''), name = String(d.name || '').trim().slice(0, 60);
    if (!ROLES[role]) return send(res, 400, { error: 'Rol noto\'g\'ri' });
    if (name.length < 2) return send(res, 400, { error: 'Ismingizni yozing' });
    let invite = null;
    if (role === 'oila') {
      invite = String(d.invite || '').trim().toUpperCase();
      const inv = db.invites[invite];
      if (!inv || Date.now() - inv.ts > INVITE_TTL || !db.users[inv.pilgrimId]) return send(res, 400, { error: 'Taklif kodi noto\'g\'ri yoki eskirgan. Ziyoratchidan yangi kod so\'rang.' });
    }
    if (role === 'turfirma' && String(d.agencyCode || '').trim() !== AGENCY_CODE) return send(res, 403, { error: 'Turfirma kodi noto\'g\'ri' });
    for (const [k, l] of logins) if (Date.now() - l.ts > LOGIN_TTL) logins.delete(k);
    const code = newId(12);
    logins.set(code, { role, name, invite, ts: Date.now(), status: 'pending' });
    const bot = tg.username();
    return send(res, 200, { code, bot: tg.enabled() && bot ? `https://t.me/${bot}?start=${code}` : null, botName: bot ? '@' + bot : null, demo: !tg.enabled() });
  }
  if (p === '/api/auth/status' && req.method === 'GET') {
    const l = logins.get(url.searchParams.get('code') || '');
    if (!l || Date.now() - l.ts > LOGIN_TTL) return send(res, 410, { error: 'Kod eskirgan' });
    if (l.status === 'pending') return send(res, 200, { status: 'pending', opened: !!l.tgFrom });
    if (l.status !== 'ok') return send(res, 410, { error: 'Kod ishlatilgan' });
    l.status = 'used';
    const token = newId(32);
    db.sessions[token] = { userId: l.userId, ts: Date.now() }; save();
    return send(res, 200, { status: 'ok', token, user: publicUser(db.users[l.userId]) });
  }
  if (p === '/api/auth/demo-confirm' && req.method === 'POST') {
    // Faqat bot sozlanmagan bo'lsa (lokal demo): Telegram tasdiqlashini taqlid qiladi
    if (tg.enabled()) return send(res, 403, { error: 'Telegram orqali tasdiqlang' });
    const d = await json(); if (!d) return;
    const l = logins.get(String(d.code || ''));
    if (!l || l.status !== 'pending') return send(res, 410, { error: 'Kod eskirgan' });
    const fakeTg = -Math.floor(Math.random() * 1e9);
    l.tgFrom = fakeTg;
    await onUpdate({ message: { chat: { id: null, type: 'private' }, from: { id: fakeTg }, contact: { user_id: fakeTg, phone_number: '998900000000' } } });
    return send(res, 200, { ok: true });
  }
  if (p === '/api/auth/logout' && req.method === 'POST') {
    const m = String(req.headers.authorization || '').match(/^Bearer\s+(\S+)$/);
    if (m) { delete db.sessions[m[1]]; save(); }
    return send(res, 200, { ok: true });
  }
  if (p === '/api/me' && req.method === 'GET') {
    if (!need()) return;
    const out = { user: publicUser(me), stages: STAGES };
    if (me.role === 'ziyoratchi') {
      out.done = db.stages[me.id] || [];
      out.family = familyOf(me.id).map(f => ({ id: f.id, name: f.name }));
    }
    return send(res, 200, out);
  }
  if (p === '/api/me/group' && req.method === 'POST') {
    if (!need('ziyoratchi')) return;
    const d = await json(); if (!d) return;
    const gid = String(d.groupId || '');
    if (!/^[\w-]{1,32}$/.test(gid)) return send(res, 400, { error: 'Guruh ID noto\'g\'ri' });
    me.groupId = gid; save();
    return send(res, 200, { ok: true });
  }
  if (p === '/api/me/stage' && req.method === 'POST') {
    if (!need('ziyoratchi')) return;
    const d = await json(); if (!d) return;
    const st = STAGES.find(s => s[0] === d.stage);
    if (!st) return send(res, 400, { error: 'Bosqich noto\'g\'ri' });
    const list = db.stages[me.id] || (db.stages[me.id] = []);
    const i = list.indexOf(st[0]);
    if (d.done && i < 0) { list.push(st[0]); notifyAll(familyOf(me.id), `🕋 <b>${esc(me.name)}</b>: ${st[1]}.`); }
    if (!d.done && i >= 0) list.splice(i, 1);
    save();
    return send(res, 200, { ok: true, done: list });
  }
  if (p === '/api/family/invite' && req.method === 'POST') {
    if (!need('ziyoratchi')) return;
    let code; do { code = newId(6).replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase(); } while (code.length < 6 || db.invites[code]);
    db.invites[code] = { pilgrimId: me.id, ts: Date.now() }; save();
    return send(res, 200, { code, days: 7 });
  }
  if (p === '/api/family/remove' && req.method === 'POST') {
    if (!need('ziyoratchi')) return;
    const d = await json(); if (!d) return;
    const f = db.users[String(d.id || '')];
    if (f && f.role === 'oila' && f.pilgrimId === me.id) {
      delete f.pilgrimId; save();
      if (f.tgChat) tg.send(f.tgChat, `${esc(me.name)} kuzatuv ruxsatini bekor qildi.`);
    }
    return send(res, 200, { ok: true });
  }
  if (p === '/api/me/photo' && req.method === 'POST') {
    if (!need()) return;
    let d; try { d = await body(req, 6e5); } catch { return send(res, 400, { error: 'Rasm juda katta' }); }
    const m = String(d.image || '').match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
    const buf = m && Buffer.from(m[1], 'base64');
    if (!buf || buf.length < 200 || buf.length > 4e5 || buf[0] !== 0xFF || buf[1] !== 0xD8) return send(res, 400, { error: 'Faqat JPEG rasm (400 KB gacha)' });
    fs.mkdirSync(AVA, { recursive: true });
    fs.writeFileSync(path.join(AVA, me.id + '.jpg'), buf);
    me.photo = Date.now(); save();
    return send(res, 200, { ok: true, photo: photoUrl(me) });
  }
  if (p === '/api/family' && req.method === 'GET') {
    if (!need('oila')) return;
    const pg = db.users[me.pilgrimId];
    if (!pg) return send(res, 200, { pilgrim: null });
    const done = db.stages[pg.id] || [], loc = lastLoc.get(pg.id);
    return send(res, 200, {
      pilgrim: { name: pg.name, groupId: pg.groupId || null },
      stages: STAGES.map(([k, t]) => ({ k, t, done: done.includes(k) })),
      location: loc && Date.now() - loc.ts < 6 * 3600 * 1000 ? loc : null
    });
  }
  return false;
}

module.exports = { handle, userFrom, startBot, onGroupMessage, onLocation, onSosCleared, AGENCY_NAME, locOf, msgLimited, avatar, photoUrl };
