// Ziyorat AI — ilova ichida ovozli va video qo'ng'iroq (WebRTC), SOS ovozli ogohlantirish.
// auth.js (window.ZA) dan keyin ulanadi. SIM karta shart emas — internet orqali ishlaydi.
(function () {
  if (!window.ZA) return;
  const $ = s => document.querySelector(s), esc = ZA.esc;
  const S = { es: null, ice: null, room: null, video: false, local: null, peers: new Map(), incoming: null, mute: false, camOff: false, t0: 0, timer: null, hello: null, contacts: [] };
  const api = (p, b) => ZA.req('/api/rtc/' + p, { method: 'POST', body: JSON.stringify(b || {}) });
  const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  const say = t => { const e = $('#toast'); if (e) { e.textContent = t; e.style.display = 'block'; clearTimeout(say.h); say.h = setTimeout(() => e.style.display = 'none', 3200); } };
  const ROLE = { ziyoratchi: 'Ziyoratchi', oila: 'Oila a\'zosi', turfirma: 'Turfirma' };

  // ---------- ovozlar (WebAudio): qo'ng'iroq, kutish signali, SOS sirena ----------
  let ac = null;
  const unlock = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) {} };
  addEventListener('pointerdown', unlock, { once: true });
  let tone = null;
  function stopTone() { if (tone) { clearInterval(tone.iv); try { tone.g.disconnect(); } catch (e) {} tone = null; } }
  function playTone(kind) {
    stopTone(); unlock(); if (!ac) return;
    const g = ac.createGain(); g.gain.value = 0; g.connect(ac.destination);
    const o = ac.createOscillator(); o.type = kind === 'sos' ? 'sawtooth' : 'sine'; o.connect(g); o.start();
    let k = 0;
    const step = () => {
      const t = ac.currentTime;
      if (kind === 'ring') { o.frequency.setValueAtTime(k % 2 ? 660 : 880, t); g.gain.setTargetAtTime(k % 4 < 2 ? 0.25 : 0, t, 0.02); }
      else if (kind === 'back') { o.frequency.setValueAtTime(425, t); g.gain.setTargetAtTime(k % 5 < 2 ? 0.12 : 0, t, 0.02); }
      else { o.frequency.setValueAtTime(k % 2 ? 700 : 1100, t); g.gain.setTargetAtTime(0.35, t, 0.02); }
      k++;
    };
    step(); tone = { g, iv: setInterval(step, kind === 'sos' ? 450 : 500) };
  }

  // ---------- uslublar va ekranlar ----------
  const css = `.zc-o{position:fixed;inset:0;z-index:90;display:none;flex-direction:column;background:radial-gradient(circle at 50% 20%,#0E6B57,#021712 70%);color:#F3EEDF;font-family:Manrope,system-ui,sans-serif}
.zc-o.on{display:flex}.zc-top{padding:max(18px,env(safe-area-inset-top)) 18px 6px;text-align:center}.zc-top b{display:block;font:700 24px Lora,serif}.zc-top span{color:#BFD3CA}
.zc-grid{flex:1;display:grid;gap:10px;padding:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));align-content:center}
.zc-t{position:relative;border-radius:20px;overflow:hidden;background:rgba(0,0,0,.25);min-height:200px;display:grid;place-items:center;border:2px solid rgba(232,208,138,.3)}
.zc-grid:has(>.zc-t:only-child) .zc-t{min-height:min(62vh,560px)}
.zc-t video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.zc-t .zc-n{position:absolute;left:10px;bottom:10px;background:rgba(0,0,0,.55);padding:4px 10px;border-radius:99px;font-weight:700;font-size:14px}
.zc-t .zc-a{display:grid;justify-items:center;gap:8px;text-align:center}.zc-t.talk{border-color:#2ECC71}
.zc-me{position:absolute;right:14px;top:max(84px,calc(env(safe-area-inset-top) + 70px));width:110px;aspect-ratio:3/4;border-radius:14px;overflow:hidden;border:2px solid #E8D08A;background:#000;display:none;z-index:2}.zc-me video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}
.zc-bar{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;padding:14px 12px max(22px,env(safe-area-inset-bottom))}
.zc-b{display:grid;justify-items:center;gap:6px;background:none;border:0;color:#F3EEDF;font:600 13px Manrope,sans-serif;cursor:pointer;min-width:70px}
.zc-b i{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.14);font-style:normal}.zc-b.off i{background:#F3EEDF;color:#06392E}
.zc-b.end i{background:#C0392B}.zc-b.ok i{background:#1E8449;animation:zcp 1.2s infinite}@keyframes zcp{50%{box-shadow:0 0 0 14px rgba(46,204,113,.25)}}
.zc-in .zc-who{flex:1;display:grid;place-items:center;align-content:center;gap:14px;text-align:center;padding:20px}.zc-in .zc-who b{font:700 30px Lora,serif}
.zc-sos{background:radial-gradient(circle at 50% 20%,#C0392B,#4A0F0A 75%)}.zc-sos .zc-who b{font-size:28px}
.zc-pick{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.6);display:none;place-items:center;padding:16px}.zc-pick.on{display:grid}
.zc-pick>div{background:var(--card,#fff);color:var(--ink,#111);border-radius:20px;padding:18px;width:100%;max-width:420px;max-height:80vh;overflow:auto;border:2px solid #C9A227}
.zc-row{display:flex;gap:12px;align-items:center;width:100%;min-height:62px;border:0;border-bottom:1px solid var(--line,#ddd);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.zc-dot{width:10px;height:10px;border-radius:50%;background:#95A5A6;display:inline-block;margin-right:4px}.zc-dot.on{background:#2ECC71}
@media (prefers-reduced-motion:reduce){.zc-b.ok i{animation:none}}`;
  const I = {
    mic: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4"/></svg>',
    cam: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/></svg>',
    end: '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M12 9c-2.5 0-4.9.5-7 1.4-.7.3-1 1-.9 1.7l.4 2.2c.1.6.7 1 1.3.9l2.6-.5c.6-.1 1-.6 1-1.2v-1.6c1.7-.5 3.5-.5 5.2 0v1.6c0 .6.4 1.1 1 1.2l2.6.5c.6.1 1.2-.3 1.3-.9l.4-2.2c.1-.7-.2-1.4-.9-1.7-2.1-.9-4.5-1.4-7-1.4z"/></svg>',
    ok: '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
    add: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7M19 8v6M16 11h6"/></svg>'
  };
  function ensureDom() {
    if ($('#zcCall')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    document.body.insertAdjacentHTML('beforeend', `<div class="zc-o" id="zcCall" role="dialog" aria-modal="true" aria-label="Qo'ng'iroq"><div class="zc-top"><b id="zcTitle">Qo'ng'iroq</b><span id="zcSub"></span></div><div class="zc-me" id="zcMe"><video id="zcMeV" autoplay muted playsinline></video></div><div class="zc-grid" id="zcGrid"></div>
<div class="zc-bar"><button class="zc-b" id="zcMute"><i>${I.mic}</i><span>Mikrofon</span></button><button class="zc-b" id="zcCam"><i>${I.cam}</i><span>Kamera</span></button><button class="zc-b" id="zcAdd"><i>${I.add}</i><span>Qo'shish</span></button><button class="zc-b end" id="zcEnd"><i>${I.end}</i><span>Tugatish</span></button></div></div>
<div class="zc-o zc-in" id="zcIn" role="dialog" aria-modal="true" aria-label="Kiruvchi qo'ng'iroq"><div class="zc-who" id="zcWho"></div><div class="zc-bar" style="gap:48px"><button class="zc-b end" id="zcNo"><i>${I.end}</i><span>Rad etish</span></button><button class="zc-b ok" id="zcYes"><i>${I.ok}</i><span>Qabul qilish</span></button></div></div>
<div class="zc-o zc-in zc-sos" id="zcSos" role="alertdialog" aria-modal="true" aria-label="SOS"><div class="zc-who" id="zcSosWho"></div><div class="zc-bar"><button class="zc-b" id="zcSosOff"><i>✕</i><span>Ovozni o'chirish</span></button><button class="zc-b ok" id="zcSosCall"><i>${I.ok}</i><span>Qo'ng'iroq qilish</span></button><button class="zc-b" id="zcSosMap"><i>📍</i><span>Xaritada</span></button></div></div>
<div class="zc-pick" id="zcPick"><div><b style="font:700 20px Lora,serif">Kimni qo'shamiz?</b><div id="zcPickL" style="margin-top:8px"></div><button class="zc-b" id="zcPickX" style="width:100%;color:inherit;margin-top:10px"><span>Yopish</span></button></div></div>`);
    $('#zcMute').onclick = () => { S.mute = !S.mute; S.local && S.local.getAudioTracks().forEach(t => t.enabled = !S.mute); $('#zcMute').classList.toggle('off', S.mute); $('#zcMute span').textContent = S.mute ? 'Ovoz o\'chiq' : 'Mikrofon'; };
    $('#zcCam').onclick = () => { S.camOff = !S.camOff; S.local && S.local.getVideoTracks().forEach(t => t.enabled = !S.camOff); $('#zcCam').classList.toggle('off', S.camOff); };
    $('#zcEnd').onclick = () => hangup();
    $('#zcAdd').onclick = () => pick(ids => { if (ids.length) api('invite', { room: S.room, to: ids }).then(r => say(r.offline && r.offline.length ? 'Taklif yuborildi (oflayn — Telegramga xabar ketdi)' : 'Taklif yuborildi')).catch(e => say(e.message)); }, [...S.peers.keys()]);
    $('#zcYes').onclick = () => accept(); $('#zcNo').onclick = () => decline();
    $('#zcPickX').onclick = () => $('#zcPick').classList.remove('on');
    $('#zcSosOff').onclick = () => { stopTone(); $('#zcSos').classList.remove('on'); };
  }

  // ---------- media va peer ulanishlar ----------
  async function getMedia(video) {
    try { S.local = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: video ? { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } : false }); }
    catch (e) {
      if (video) { try { S.local = await navigator.mediaDevices.getUserMedia({ audio: true }); say('Kamera ishlamadi — ovozli davom etamiz'); return; } catch (x) {} }
      S.local = null; say('Mikrofonga ruxsat berilmadi — faqat eshitasiz');
    }
  }
  function peer(uid, inf) {
    let p = S.peers.get(uid); if (p) return p;
    const pc = new RTCPeerConnection({ iceServers: S.ice || [] });
    if (S.local) S.local.getTracks().forEach(t => pc.addTrack(t, S.local));
    else { pc.addTransceiver('audio', { direction: 'recvonly' }); if (S.video) pc.addTransceiver('video', { direction: 'recvonly' }); }
    p = { pc, info: inf || { id: uid, name: '…' }, q: [], stream: null, state: 'ulanmoqda' };
    pc.onicecandidate = e => { if (e.candidate) api('signal', { room: S.room, to: uid, data: { ice: e.candidate } }).catch(() => {}); };
    pc.ontrack = e => { p.stream = e.streams[0] || new MediaStream([e.track]); e.track.onunmute = e.track.onmute = e.track.onended = () => drawCall(); drawCall(); };
    pc.onconnectionstatechange = () => { p.state = { connected: 'ulandi', connecting: 'ulanmoqda', failed: 'aloqa uzildi', disconnected: 'aloqa zaif' }[pc.connectionState] || p.state; if (pc.connectionState === 'connected') { stopTone(); if (!S.t0) { S.t0 = Date.now(); tick(); } } drawCall(); };
    S.peers.set(uid, p); drawCall(); return p;
  }
  async function onSignal(m) {
    if (m.room !== S.room) return;
    const p = peer(m.from), pc = p.pc, d = m.data || {};
    try {
      if (d.sdp) {
        await pc.setRemoteDescription(d.sdp);
        for (const c of p.q.splice(0)) await pc.addIceCandidate(c).catch(() => {});
        if (d.sdp.type === 'offer') { await pc.setLocalDescription(await pc.createAnswer()); await api('signal', { room: S.room, to: m.from, data: { sdp: pc.localDescription } }); }
      } else if (d.ice) { if (pc.remoteDescription) await pc.addIceCandidate(d.ice).catch(() => {}); else p.q.push(d.ice); }
    } catch (e) { console.warn('RTC signal', e); }
  }
  async function offerTo(uid, inf) {
    const p = peer(uid, inf);
    await p.pc.setLocalDescription(await p.pc.createOffer());
    await api('signal', { room: S.room, to: uid, data: { sdp: p.pc.localDescription } });
  }

  // ---------- ekran ----------
  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  function tick() { clearInterval(S.timer); S.timer = setInterval(() => { if (S.t0) $('#zcSub').textContent = fmt(Math.round((Date.now() - S.t0) / 1000)); }, 1000); }
  function drawCall() {
    if (!S.room) return;
    const tiles = [...S.peers.values()];
    $('#zcTitle').textContent = tiles.length ? tiles.map(p => p.info.name).join(', ') : (S.waitFor || 'Qo\'ng\'iroq');
    if (!S.t0) $('#zcSub').textContent = tiles.some(p => p.state === 'ulanmoqda') ? 'Ulanmoqda…' : tiles.length ? '' : 'Jiringlamoqda…';
    const g = $('#zcGrid');
    // mavjud video elementlarini saqlab qolish (qayta chizishda ovoz uzilmasin)
    tiles.forEach(p => {
      let t = g.querySelector(`[data-u="${CSS.escape(p.info.id)}"]`);
      if (!t) { t = document.createElement('div'); t.className = 'zc-t'; t.dataset.u = p.info.id; t.innerHTML = `<video autoplay playsinline></video><div class="zc-a">${ZA.avatar(p.info.name, p.info.photo, p.info.role, 96)}<b></b><span></span></div><span class="zc-n"></span>`; g.appendChild(t); }
      const v = t.querySelector('video');
      if (p.stream && v.srcObject !== p.stream) { v.srcObject = p.stream; v.play().catch(() => {}); }
      const hasV = p.stream && p.stream.getVideoTracks().some(x => x.readyState === 'live' && !x.muted);
      v.style.display = hasV ? '' : 'none'; t.querySelector('.zc-a').style.display = hasV ? 'none' : '';
      t.querySelector('.zc-a b').textContent = p.info.name; t.querySelector('.zc-a span').textContent = p.state; t.querySelector('.zc-n').textContent = p.info.name;
    });
    [...g.children].forEach(t => { if (!S.peers.has(t.dataset.u)) t.remove(); });
    if (!tiles.length && !g.querySelector('.zc-wait')) g.innerHTML = `<div class="zc-t zc-wait"><div class="zc-a">${ZA.avatar(S.waitFor || '?', S.waitPhoto, S.waitRole, 110)}<b>${esc(S.waitFor || '')}</b><span>Jiringlamoqda…</span></div></div>`;
    if (tiles.length) { const w = g.querySelector('.zc-wait'); if (w) w.remove(); }
    const hasLocalV = S.local && S.local.getVideoTracks().length;
    $('#zcMe').style.display = hasLocalV ? 'block' : 'none'; if (hasLocalV && $('#zcMeV').srcObject !== S.local) $('#zcMeV').srcObject = S.local;
    $('#zcCam').style.display = hasLocalV ? '' : 'none';
  }
  function showCall() { ensureDom(); $('#zcCall').classList.add('on'); drawCall(); }
  function cleanup(msg) {
    stopTone(); clearInterval(S.timer);
    S.peers.forEach(p => { try { p.pc.close(); } catch (e) {} }); S.peers.clear();
    if (S.local) S.local.getTracks().forEach(t => t.stop());
    Object.assign(S, { room: null, local: null, t0: 0, mute: false, camOff: false, waitFor: null });
    if ($('#zcCall')) { $('#zcCall').classList.remove('on'); $('#zcGrid').innerHTML = ''; $('#zcMute').classList.remove('off'); $('#zcCam').classList.remove('off'); }
    if (msg) say(msg);
  }

  // ---------- amallar ----------
  async function start(ids, video, who) {
    ensureDom(); unlock();
    if (S.room) return say('Siz hozir qo\'ng\'iroqdasiz');
    if (!window.RTCPeerConnection) return say('Bu brauzer qo\'ng\'iroqni qo\'llamaydi');
    connect(); S.video = !!video;
    Object.assign(S, { waitFor: who && who.name, waitPhoto: who && who.photo, waitRole: who && who.role });
    await getMedia(video);
    let r; try { r = await api('call', { to: ids, video }); } catch (e) { cleanup(e.message); return; }
    S.room = r.room; S.ice = r.ice; showCall(); playTone('back');
    if (r.offline && r.offline.length && !r.ringing.length) $('#zcSub').textContent = 'Oflayn — Telegramga xabar yuborildi, kutamiz…';
  }
  async function accept() {
    const inc = S.incoming; if (!inc) return;
    S.incoming = null; stopTone(); $('#zcIn').classList.remove('on');
    S.video = inc.video; S.room = inc.room;
    await getMedia(inc.video);
    let r; try { r = await api('join', { room: inc.room }); } catch (e) { cleanup(e.message); return; }
    S.ice = r.ice; showCall();
    for (const m of r.members) offerTo(m.id, m).catch(e => console.warn(e));
  }
  function decline() { const inc = S.incoming; S.incoming = null; stopTone(); $('#zcIn').classList.remove('on'); if (inc) api('decline', { room: inc.room }).catch(() => {}); }
  function hangup(msg) { const room = S.room; cleanup(typeof msg === 'string' ? msg : 'Qo\'ng\'iroq tugadi'); if (room) api('leave', { room }).catch(() => {}); }
  addEventListener('pagehide', () => { if (S.room) fetch('/api/rtc/leave', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + ZA.token() }, body: JSON.stringify({ room: S.room }) }).catch(() => {}); });

  async function contacts() { const j = await ZA.req('/api/rtc/contacts'); S.ice = j.ice; S.contacts = j.contacts; return j.contacts; }
  async function pick(cb, exclude) {
    ensureDom(); let list = [];
    try { list = (await contacts()).filter(c => !(exclude || []).includes(c.id)); } catch (e) { return say(e.message); }
    $('#zcPickL').innerHTML = list.length ? list.map(c => `<button class="zc-row" data-pk="${esc(c.id)}">${ZA.avatar(c.name, c.photo, c.role, 44)}<span style="flex:1"><b>${esc(c.name)}</b><br><small><span class="zc-dot${c.online ? ' on' : ''}"></span>${c.online ? 'Onlayn' : 'Oflayn'} · ${ROLE[c.role] || ''}</small></span></button>`).join('') : '<p>Qo\'shish mumkin bo\'lgan odam yo\'q.</p>';
    $('#zcPickL').onclick = e => { const b = e.target.closest('[data-pk]'); if (!b) return; $('#zcPick').classList.remove('on'); cb([b.dataset.pk]); };
    $('#zcPick').classList.add('on');
  }

  // ---------- SSE: kiruvchi qo'ng'iroqlar, signal, SOS ----------
  function connect() {
    if (S.es || !ZA.token() || !window.EventSource) return;
    ensureDom();
    const es = new EventSource('/api/rtc/events?t=' + encodeURIComponent(ZA.token())); S.es = es;
    es.addEventListener('ring', e => {
      const m = JSON.parse(e.data);
      if (S.room === m.room || (S.incoming && S.incoming.room === m.room)) return;
      if (S.room) { api('decline', { room: m.room }).catch(() => {}); return; } // band
      S.incoming = m; vib([400, 200, 400, 200, 400]); playTone('ring');
      $('#zcWho').innerHTML = `${ZA.avatar(m.from.name, m.from.photo, m.from.role, 130)}<b>${esc(m.from.name)}</b><span style="color:#BFD3CA;font-size:18px">${m.video ? '🎥 Video qo\'ng\'iroq' : '📞 Ovozli qo\'ng\'iroq'}${m.members.length > 1 ? ` · ${m.members.length} kishi` : ''}</span><span style="color:#BFD3CA">${ROLE[m.from.role] || ''} · Ziyorat AI orqali</span>`;
      $('#zcIn').classList.add('on');
    });
    es.addEventListener('cancel', e => { const m = JSON.parse(e.data); if (S.incoming && S.incoming.room === m.room) { S.incoming = null; stopTone(); $('#zcIn').classList.remove('on'); say('Qo\'ng\'iroq bekor qilindi'); } });
    es.addEventListener('signal', e => onSignal(JSON.parse(e.data)));
    es.addEventListener('joined', e => { const m = JSON.parse(e.data); if (m.room !== S.room) return; stopTone(); peer(m.user.id, m.user).info = m.user; drawCall(); });
    es.addEventListener('left', e => { const m = JSON.parse(e.data); if (m.room !== S.room) return; const p = S.peers.get(m.user.id); if (p) { try { p.pc.close(); } catch (x) {} S.peers.delete(m.user.id); } if (!S.peers.size || m.alone) hangup(); else { say(`${m.user.name} chiqdi`); drawCall(); } });
    es.addEventListener('declined', e => { const m = JSON.parse(e.data); if (m.room !== S.room) return; if (!S.peers.size) hangup(`${m.user.name} qabul qilmadi`); else say(`${m.user.name} qabul qilmadi`); });
    es.addEventListener('noanswer', e => { const m = JSON.parse(e.data); if (m.room !== S.room) return; if (!S.peers.size) hangup(`${m.user.name} javob bermadi`); else say(`${m.user.name} javob bermadi`); });
    es.addEventListener('sos', e => {
      const m = JSON.parse(e.data); vib([800, 300, 800, 300, 800]); playTone('sos'); setTimeout(stopTone, 15000);
      $('#zcSosWho').innerHTML = `${ZA.avatar(m.user.name, m.user.photo, m.user.role, 120)}<b>🆘 ${esc(m.user.name)}</b><span style="font-size:20px">yordam so'rayapti — «Adashib qoldim»</span><span style="color:#F5B7B1">${new Date(m.ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>`;
      $('#zcSosCall').onclick = () => { stopTone(); $('#zcSos').classList.remove('on'); start([m.user.id], false, m.user); };
      $('#zcSosMap').onclick = () => { stopTone(); $('#zcSos').classList.remove('on'); (window.ZACall.onSosMap || (() => {}))(m); };
      $('#zcSosMap').style.display = m.lat != null && window.ZACall.onSosMap ? '' : 'none';
      $('#zcSos').classList.add('on');
      if (typeof window.ZACall.onSos === 'function') window.ZACall.onSos(m);
    });
    es.onerror = () => { if (!ZA.token()) { es.close(); S.es = null; } };
  }
  function disconnect() { if (S.es) { S.es.close(); S.es = null; } }

  window.ZACall = { connect, disconnect, start, contacts, pick, hangup, get inCall() { return !!S.room; } };
  if (ZA.token()) connect();
})();
