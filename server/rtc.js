// Ilova ichidagi qo'ng'iroqlar: WebRTC signalizatsiyasi (SSE + POST), tashqi paketsiz.
// Media to'g'ridan-to'g'ri qurilmalar orasida (P2P) yuradi; server faqat SDP/ICE xabarlarini uzatadi.
// Bir qo'ng'iroqda 4 kishigacha (mesh). Saudiya mobil tarmoqlari uchun TURN server sozlash tavsiya etiladi.
const crypto = require('crypto');
const { db } = require('./store');
const tg = require('./telegram');

const MAX = 4, RING_MS = 45000;
const clients = new Map(); // userId -> Set<res>
const rooms = new Map();   // roomId -> {id, by, video, members:Set, invited:Map(uid->timer), ts}
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function ice() {
  const list = [{ urls: (process.env.STUN_URLS || 'stun:stun.l.google.com:19302,stun:stun1.l.google.com:19302').split(',') }];
  if (process.env.TURN_URLS) list.push({ urls: process.env.TURN_URLS.split(','), username: process.env.TURN_USER || '', credential: process.env.TURN_PASS || '' });
  return list;
}
const online = id => (clients.get(id) || new Set()).size > 0;
function push(id, type, data) {
  for (const res of clients.get(id) || []) { try { res.write(`event: ${type}\ndata: ${JSON.stringify(data)}\n\n`); } catch {} }
}

let photoUrl = () => null;
const info = u => ({ id: u.id, name: u.name, role: u.role, photo: photoUrl(u), online: online(u.id) });
const users = () => Object.values(db.users);

// Kim kimga qo'ng'iroq qila oladi
function contacts(me) {
  let list = [];
  if (me.role === 'ziyoratchi') {
    list = users().filter(u => (u.role === 'oila' && u.pilgrimId === me.id) || (u.role === 'ziyoratchi' && u.id !== me.id && me.groupId && u.groupId === me.groupId) || u.role === 'turfirma');
  } else if (me.role === 'oila') {
    list = users().filter(u => u.id === me.pilgrimId || (u.role === 'oila' && u.id !== me.id && me.pilgrimId && u.pilgrimId === me.pilgrimId));
  } else if (me.role === 'turfirma') {
    list = users().filter(u => u.role === 'ziyoratchi');
  }
  const group = u => u.role === 'oila' ? 'oila' : u.role === 'turfirma' ? 'turfirma' : me.role === 'oila' ? 'yaqin' : 'guruh';
  return list.map(u => Object.assign(info(u), { group: group(u) }));
}
const canCall = (me, id) => contacts(me).some(c => c.id === id);

function roomInfo(r) { return { room: r.id, video: r.video, members: [...r.members].map(id => db.users[id]).filter(Boolean).map(info) }; }
function endIfEmpty(r) {
  if (r.members.size > 0) return;
  for (const [id, t] of r.invited) { clearTimeout(t); push(id, 'cancel', { room: r.id }); }
  rooms.delete(r.id);
}
function invite(r, from, ids) {
  const out = { ringing: [], offline: [] };
  for (const id of ids) {
    if (r.members.has(id) || r.invited.has(id) || r.members.size + r.invited.size >= MAX) continue;
    const u = db.users[id]; if (!u) continue;
    const t = setTimeout(() => {
      r.invited.delete(id); push(id, 'cancel', { room: r.id });
      for (const m of r.members) push(m, 'noanswer', { room: r.id, user: info(u) });
    }, RING_MS);
    r.invited.set(id, t);
    push(id, 'ring', Object.assign(roomInfo(r), { from: info(from) }));
    if (online(id)) out.ringing.push(id);
    else {
      out.offline.push(id);
      if (u.tgChat) tg.send(u.tgChat, `📞 <b>${esc(from.name)}</b> sizga Ziyorat AI orqali ${r.video ? 'video ' : ''}qo'ng'iroq qilyapti. Ilovani oching.`);
    }
  }
  return out;
}

// SOS — guruhdoshlar, oila va operatorlarga ovozli ogohlantirish
function sos(user, lat, lon) {
  const to = users().filter(u => u.id !== user.id && ((u.role === 'ziyoratchi' && user.groupId && u.groupId === user.groupId) || (u.role === 'oila' && u.pilgrimId === user.id) || u.role === 'turfirma'));
  const data = { user: info(user), lat, lon, ts: Date.now() };
  to.forEach(u => push(u.id, 'sos', data));
}

async function handle(req, res, p, url, { send, body, userFrom }) {
  if (p === '/api/rtc/events' && req.method === 'GET') {
    // EventSource sarlavha yubora olmaydi — token so'rov parametrida
    const me = userFrom({ headers: { authorization: 'Bearer ' + (url.searchParams.get('t') || '') } });
    if (!me) return send(res, 401, { error: 'Avval kiring' });
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive', 'x-accel-buffering': 'no' });
    res.write(`retry: 3000\nevent: hello\ndata: ${JSON.stringify({ id: me.id })}\n\n`);
    const set = clients.get(me.id) || new Set(); set.add(res); clients.set(me.id, set);
    const ka = setInterval(() => { try { res.write(': ka\n\n'); } catch {} }, 25000);
    // ulanish paytida jiringlayotgan qo'ng'iroq bo'lsa — qayta yuborish
    for (const r of rooms.values()) if (r.invited.has(me.id)) { const by = db.users[r.by]; if (by) res.write(`event: ring\ndata: ${JSON.stringify(Object.assign(roomInfo(r), { from: info(by) }))}\n\n`); }
    req.on('close', () => { clearInterval(ka); set.delete(res); if (!set.size) clients.delete(me.id); });
    return;
  }
  const me = userFrom(req);
  if (!me) return send(res, 401, { error: 'Avval kiring' });
  if (p === '/api/rtc/contacts' && req.method === 'GET') return send(res, 200, { contacts: contacts(me), ice: ice() });
  if (req.method !== 'POST') return send(res, 404, { error: 'Topilmadi' });
  let d; try { d = await body(req, 2e5); } catch { return send(res, 400, { error: 'Noto\'g\'ri so\'rov' }); }
  const r = rooms.get(String(d.room || ''));

  if (p === '/api/rtc/call') {
    const ids = [...new Set((Array.isArray(d.to) ? d.to : [d.to]).map(String))].filter(id => canCall(me, id)).slice(0, MAX - 1);
    if (!ids.length) return send(res, 403, { error: 'Bu odamga qo\'ng\'iroq qilib bo\'lmaydi' });
    const room = { id: crypto.randomBytes(9).toString('base64url'), by: me.id, video: !!d.video, members: new Set([me.id]), invited: new Map(), ts: Date.now() };
    rooms.set(room.id, room);
    return send(res, 200, Object.assign({ room: room.id, ice: ice() }, invite(room, me, ids)));
  }
  if (!r) return send(res, 410, { error: 'Qo\'ng\'iroq tugagan' });
  const inRoom = r.members.has(me.id);
  if (p === '/api/rtc/join') {
    if (!inRoom && !r.invited.has(me.id)) return send(res, 403, { error: 'Taklif yo\'q' });
    clearTimeout(r.invited.get(me.id)); r.invited.delete(me.id);
    const others = [...r.members].map(id => db.users[id]).filter(Boolean).map(info);
    r.members.add(me.id);
    for (const m of r.members) if (m !== me.id) push(m, 'joined', { room: r.id, user: info(me) });
    return send(res, 200, { room: r.id, video: r.video, members: others, ice: ice() });
  }
  if (p === '/api/rtc/decline') {
    if (r.invited.has(me.id)) { clearTimeout(r.invited.get(me.id)); r.invited.delete(me.id); for (const m of r.members) push(m, 'declined', { room: r.id, user: info(me) }); }
    return send(res, 200, { ok: true });
  }
  if (!inRoom) return send(res, 403, { error: 'Siz bu qo\'ng\'iroqda emassiz' });
  if (p === '/api/rtc/signal') {
    const to = String(d.to || '');
    if (!r.members.has(to)) return send(res, 409, { error: 'Qatnashchi yo\'q' });
    push(to, 'signal', { room: r.id, from: me.id, data: d.data });
    return send(res, 200, { ok: true });
  }
  if (p === '/api/rtc/invite') {
    const ids = (Array.isArray(d.to) ? d.to : [d.to]).map(String).filter(id => canCall(me, id));
    return send(res, 200, invite(r, me, ids));
  }
  if (p === '/api/rtc/leave') {
    r.members.delete(me.id);
    for (const m of r.members) push(m, 'left', { room: r.id, user: info(me) });
    if (r.members.size === 1 && !r.invited.size) { const last = [...r.members][0]; push(last, 'left', { room: r.id, user: info(me), alone: true }); }
    endIfEmpty(r);
    return send(res, 200, { ok: true });
  }
  return send(res, 404, { error: 'Topilmadi' });
}

module.exports = { handle, sos, setPhotoUrl: f => { photoUrl = f; } };
