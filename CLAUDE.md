# Ziyorat AI — Claude Code uchun kontekst

Haj va Umra ziyoratchilari uchun o'zbek tilidagi AI yordamchi. Hakaton loyihasi (Hackathon 2026, AI trek). Javoblar va UI matnlari — **o'zbek tilida (lotin)**.

## Tuzilish
- `public/` — ziyoratchi ilovasi (PWA, build yo'q): `index.html` (markup + CSS bo'limlarga bo'lingan), `app.js` (bitta `{ }` blok, vanilla JS), `kb.json` (tasdiqlangan bilimlar bazasi), `sw.js`, `manifest.webmanifest`.
- `public/turfirma/index.html` — turfirma operatori paneli (alohida ilova, faqat turfirmalar uchun).
- `public/vendor/` — Leaflet 1.9.4, qrcode-generator (oflayn uchun ichida; CDN ishlatmang).
- `public/oila/index.html` — oila a'zosi sahifasi. `public/auth.js` — 3 sahifa uchun umumiy kirish moduli (`window.ZA`: `loginBox`, `req`, `me`, `logout`, `token`; token `za_token`).
- `server/server.js` — Node 18+, tashqi paketsiz: statik fayllar + API. `server/accounts.js` — profillar (rollar: `ziyoratchi`, `oila`, `turfirma`), sessiyalar, bot buyruqlari, bildirishnomalar. `server/telegram.js` — Bot API long polling. `server/store.js` — `data/db.json` (gitda yo'q; Node 20 da `node:sqlite` yo'q).

## Ishga tushirish
```
cp .env.example .env   # ANTHROPIC_API_KEY
npm start              # http://localhost:3000, panel: /turfirma/
```

## API
`/api/chat` (Claude, kb.json system promptda) · `/api/vision` (rasm tarjimasi) · `/api/groups/:id` GET · `/location` POST `{id,name,lat,lon,sos,note}` · `/messages` GET/POST · `/sos-clear` POST · `/settings` POST `{radius}` · `/api/health`.
Qo'ng'iroqlar: `public/call.js` (window.ZACall) + `server/rtc.js` (SSE signal, 4 kishigacha mesh, SOS sirena). TURN: `TURN_URLS`.
Yaqin joylar: `/api/near?cat=&lat=&lon=` (`server/near.js`: Overpass → Photon → boshqa oynalar, 24 soat kesh). Piyoda yo'l: brauzerdan `routing.openstreetmap.de/routed-foot` (OSRM). Ilovada Google/Nusuk havolalari yo'q — hamma narsa ilova ichidagi xaritada.
Profillar: `/api/auth/start|status|demo-confirm|logout` · `/api/me` · `/api/me/group|stage` · `/api/family` · `/api/family/invite|remove`. Guruh `messages` POST, `sos-clear`, `settings` — faqat `turfirma` tokeni bilan. Kirish: Telegram botda o'z kontaktini ulashish (`TELEGRAM_BOT_TOKEN` yo'q bo'lsa — demo tasdiqlash). Turfirma kodi: `AGENCY_CODE`.
Model: `ANTHROPIC_MODEL` (standart `claude-sonnet-5-5`), header `anthropic-version: 2026-10-21`. Kalit faqat serverda.

## Asosiy funksiyalar
Umra/Haj yo'riqnomasi · GPS tavof/sa'y hisoblagichi (burchak usuli, demo simulyatsiya) · Guruhim xaritasi (muddatli ulashish, izoh, SOS) · QR orqali guruhga qo'shilish (`?join=ID`) · geozona · AI chat (orb, harakat tugmalari) · kamera tarjimon · ovozli arabcha iboralar (speechSynthesis) · namoz vaqtlari (Umm al-Qura, `prayTimes()`) · mehmonxona yaqinidagi joylar (Overpass/OSM) · oila va mahalla · kirill/lotin, katta shrift.

## Qoidalar
- Dizayn: zumrad `#0B5D4B`/`#06392E`, oltin `#C9A227`/`#E8D08A`, fon `#FBF7EC`; Lora (sarlavha) + Manrope; mobil — ilova ko'rinishi, ≥900px — veb-sayt.
- Navigatsiya: hash marshrutlar; pastki menyu 5 bo'lim (Bosh, Amallar, Ziyorat AI, Guruhim, Yana); `PARENT` xaritasi orqali.
- `localStorage` kalitlari `za_` prefiksi bilan, `store.get/set` orqali (try/catch).
- Tashqi ma'lumot (server, OSM) HTML'ga `esc()` bilan qo'shiladi.
- Diniy kontent namuna — fatvo bermaslik; yangi diniy matn qo'shilsa "tasdiqlanishi kerak" deb belgilash.
- Har o'zgarishdan keyin Playwright bilan 390px va 1366px da tekshirish, konsol xatolari 0.
- `sw.js` dagi `CACHE` versiyasini fayllar o'zgarganda oshirish.
- **Har o'zgarishdan keyin: commit → GitHub'ga push → `main` ga fast-forward → push** (doimiy ruxsat bor). Render (https://ziyorat-ai.onrender.com) `main` dan avtomatik deploy qiladi — yangi kod saytda chiqqanini tekshirib, xabar berish. Force-push qilinmaydi; `main` ajralib ketgan bo'lsa — to'xtab so'rash. Kalitlar faqat Render Environment / server `.env` da (foydalanuvchi o'zi kiritadi).
- Render bepul tarifida `data/` har deployda o'chadi; server IP sidan Overpass/Photon bloklangan — brauzerdagi `photonDirect` zaxirasi bor.

## Keyingi ishlar
GitHub'ga push · HTTPS deploy (Proxmox/nginx) · qibla va namoz eslatmasi · turfirma panelida yon menyu · CP2 uchun "CP1→CP2 o'zgarishlar" slaydi.
