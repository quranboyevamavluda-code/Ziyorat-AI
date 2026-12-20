// Ziyorat AI — umumiy kirish moduli (ziyoratchi ilovasi, oila sahifasi, turfirma paneli).
// Telegram bot orqali tasdiqlash: ilova kod oladi → foydalanuvchi botda raqamini ulashadi → ilova token oladi.
(function () {
  const KEY = 'za_token';
  const getT = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const setT = v => { try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  async function req(path, opt) {
    opt = opt || {};
    const t = getT(), h = { 'content-type': 'application/json' };
    if (t) h.authorization = 'Bearer ' + t;
    const r = await fetch(path, Object.assign({}, opt, { headers: Object.assign(h, opt.headers || {}) }));
    const j = await r.json().catch(() => ({}));
    // Faqat sessiya haqiqatan yaroqsiz bo'lsa tozalanadi (boshqa rol uchun 401 tokenni o'chirmaydi)
    if (r.status === 401 && t && path === '/api/me' && getT() === t) setT(null);
    if (!r.ok) { const e = new Error(j.error || ('Xato ' + r.status)); e.status = r.status; throw e; }
    return j;
  }

  const css = `.za-l label{display:block;font-weight:600;margin:10px 0 4px}.za-l input{width:100%;min-height:48px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:10px 12px;font:inherit;font-size:16px}
.za-l .za-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:50px;margin-top:14px;border:0;border-radius:12px;background:#229ED9;color:#fff;font:inherit;font-weight:700;cursor:pointer;text-decoration:none}
.za-l .za-b.gh{background:transparent;border:1px solid var(--line);color:var(--ink)}.za-l .za-b.au{background:var(--au);color:#2A2208}
.za-l .za-e{color:var(--red,#C0392B);font-weight:600;margin:10px 0 0;min-height:1em}.za-l .za-m{color:var(--mut);font-size:14px}
.za-l ol{padding-left:20px;margin:10px 0}.za-l li{margin:4px 0}.za-l .za-q{display:flex;justify-content:center;margin:12px 0}.za-l .za-q>div{background:#fff;border-radius:12px;padding:8px}
.za-l .za-w{display:flex;align-items:center;gap:10px;margin-top:12px;font-weight:600}.za-l .za-w i{width:14px;height:14px;border-radius:50%;border:3px solid var(--au);border-right-color:transparent;animation:za-s 1s linear infinite}
@keyframes za-s{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.za-l .za-w i{animation:none}}`;
  function addCss() { if (document.getElementById('za-css')) return; const s = document.createElement('style'); s.id = 'za-css'; s.textContent = css; document.head.appendChild(s); }
  const TGI = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.9 4.3l-3.2 15.1c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13 1.4 11.5c-1-.3-1-1 .2-1.5L20.6 2.9c.9-.3 1.6.2 1.3 1.4z"/></svg>';

  // el ichiga kirish formasini chizadi. opts: {role, title, intro, fields:['invite'|'agencyCode'], values:{}, onDone(user)}
  function loginBox(el, opts) {
    addCss();
    let stop = false;
    const f = opts.fields || [], v = opts.values || {};
    const field = (id, label, ph, extra) => `<label for="za-${id}">${label}</label><input id="za-${id}" ${extra || ''} placeholder="${ph}" value="${esc(v[id] || '')}">`;
    el.innerHTML = `<form class="za-l" novalidate>${opts.intro ? `<p class="za-m" style="margin-top:0">${opts.intro}</p>` : ''}
${field('name', 'Ism va familiya', 'Masalan: Abdulla Rasulov', 'autocomplete="name" maxlength="60"')}
${f.includes('invite') ? field('invite', 'Ziyoratchidan olingan taklif kodi', 'Masalan: K7Q2MX', 'autocapitalize="characters" maxlength="6" style="text-transform:uppercase;letter-spacing:.15em"') : ''}
${f.includes('agencyCode') ? field('agencyCode', 'Turfirma kodi', 'Turfirma administratoridan oling', 'autocomplete="off"') : ''}
<button class="za-b">${TGI} Telegram orqali tasdiqlash</button><p class="za-e" role="alert"></p>
<p class="za-m">Telefon raqamingiz Telegram orqali tasdiqlanadi — parol kerak emas. Bot sizga guruh xabarlari va foydali maslahatlarni ham yuboradi.</p></form>`;
    const form = el.querySelector('form'), err = el.querySelector('.za-e');
    form.addEventListener('submit', async e => {
      e.preventDefault(); err.textContent = '';
      const val = id => { const i = el.querySelector('#za-' + id); return i ? i.value.trim() : ''; };
      const data = { role: opts.role, name: val('name'), invite: val('invite'), agencyCode: val('agencyCode') };
      if (data.name.length < 2) { err.textContent = 'Ismingizni yozing'; el.querySelector('#za-name').focus(); return; }
      const btn = form.querySelector('button'); btn.disabled = true;
      let s;
      try { s = await req('/api/auth/start', { method: 'POST', body: JSON.stringify(data) }); }
      catch (x) { err.textContent = x.status ? x.message : 'Server bilan aloqa yo\'q'; btn.disabled = false; return; }
      wait(s);
    });
    function wait(s) {
      el.innerHTML = `<div class="za-l"><b>Telegramda tasdiqlang</b><ol><li>Pastdagi tugma bilan ${s.botName ? `<b>${esc(s.botName)}</b> botini` : 'botni'} oching</li><li><b>Start</b> ni bosing</li><li><b>«📱 Raqamni ulashish»</b> tugmasini bosing</li></ol>
${s.bot ? `<a class="za-b" href="${esc(s.bot)}" target="_blank" rel="noopener">${TGI} Telegram botni ochish</a><div class="za-q" id="za-qr"></div><p class="za-m" style="text-align:center;margin:0">Kompyuterda bo'lsangiz — telefon kamerasi bilan skanerlang</p>`
  : `<p class="za-m">Telegram bot hali sozlanmagan (serverda <code>TELEGRAM_BOT_TOKEN</code> yo'q). Demo uchun tasdiqlashni shu yerda taqlid qilish mumkin.</p><button type="button" class="za-b au" id="za-demo">Demo: tasdiqlash</button>`}
<div class="za-w" role="status"><i></i><span id="za-st">Tasdiqlash kutilmoqda…</span></div><p class="za-e" role="alert"></p><button type="button" class="za-b gh" id="za-back">Orqaga</button></div>`;
      const err2 = el.querySelector('.za-e');
      if (s.bot && window.qrcode) { try { const q = qrcode(0, 'M'); q.addData(s.bot); q.make(); const box = el.querySelector('#za-qr'); box.innerHTML = '<div>' + q.createSvgTag({ cellSize: 4, margin: 1, scalable: true }) + '</div>'; const svg = box.querySelector('svg'); if (svg) { svg.style.width = '160px'; svg.style.height = 'auto'; } } catch (x) {} }
      const d = el.querySelector('#za-demo');
      if (d) d.onclick = () => req('/api/auth/demo-confirm', { method: 'POST', body: JSON.stringify({ code: s.code }) }).catch(x => { err2.textContent = x.message; });
      el.querySelector('#za-back').onclick = () => { stop = true; loginBox(el, opts); };
      const t0 = Date.now();
      (async function poll() {
        if (stop || !el.isConnected) return;
        try {
          const j = await req('/api/auth/status?code=' + encodeURIComponent(s.code));
          if (j.token) { setT(j.token); opts.onDone && opts.onDone(j.user); return; }
          if (j.opened) { const st = el.querySelector('#za-st'); if (st) st.textContent = 'Bot ochildi — raqamingizni ulashing…'; }
        } catch (x) {
          if (x.status === 410) { err2.textContent = 'Kod eskirdi. «Orqaga» ni bosib qaytadan urinib ko\'ring.'; return; }
        }
        if (Date.now() - t0 > 10 * 60 * 1000) { err2.textContent = 'Vaqt tugadi. Qaytadan urinib ko\'ring.'; return; }
        setTimeout(poll, 2000);
      })();
    }
  }

  async function me() { if (!getT()) return null; try { return await req('/api/me'); } catch (e) { return e.status === 401 ? null : { offline: true }; } }
  async function logout() { try { await req('/api/auth/logout', { method: 'POST' }); } catch (e) {} setT(null); }

  // Profil rasmi: tanlash → markazdan kvadrat qirqish (320px JPEG) → serverga
  function pickPhoto() {
    return new Promise((ok, fail) => {
      const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
      i.onchange = () => {
        const f = i.files && i.files[0]; if (!f) return fail(new Error('Rasm tanlanmadi'));
        const img = new Image(), u = URL.createObjectURL(f);
        img.onload = () => { const s = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 320; c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 320, 320); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.82)); };
        img.onerror = () => { URL.revokeObjectURL(u); fail(new Error('Rasmni o\'qib bo\'lmadi')); };
        img.src = u;
      };
      i.click();
    });
  }
  async function setPhoto() { const d = await pickPhoto(); return req('/api/me/photo', { method: 'POST', body: JSON.stringify({ image: d }) }); }
  // Avatar: rasm bo'lsa — rasm, bo'lmasa ism bosh harflari (rolga qarab rang)
  const ROLE_C = { turfirma: '#B7950B', rahbar: '#B7950B', ziyoratchi: '#0B5D4B', oila: '#7D3C98' };
  function avatar(name, photo, role, size) {
    size = size || 44;
    const ini = String(name || '?').split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase();
    const st = `width:${size}px;height:${size}px;border-radius:50%;flex:none;display:inline-grid;place-items:center;overflow:hidden;font-weight:800;font-size:${Math.round(size * 0.38)}px;color:#fff;background:${ROLE_C[role] || '#0B5D4B'};box-shadow:0 0 0 2px var(--card),0 0 0 3px ${ROLE_C[role] || 'var(--line)'}`;
    return photo && /^\/api\/avatar\/[\w-]+(\?v=\d+)?$/.test(photo)
      ? `<span style="${st}"><img src="${esc(photo)}" alt="" style="width:100%;height:100%;object-fit:cover"></span>`
      : `<span style="${st}" aria-hidden="true">${esc(ini)}</span>`;
  }

  window.ZA = { req, me, logout, loginBox, token: getT, esc, pickPhoto, setPhoto, avatar };
})();
