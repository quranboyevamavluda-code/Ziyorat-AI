# Ziyorat AI

**Haj va Umra ziyoratchilari uchun o'zbek tilidagi AI yordamchi.** Veb-sayt sifatida ochiladi, telefonda esa ilova (PWA) sifatida o'rnatiladi va internetsiz ham ishlaydi.

Loyiha uch profil va uch sahifadan iborat:
- **Ziyoratchi ilovasi** — `/` (profil: `#profil`)
- **Oila sahifasi** — `/oila/` (ziyoratchi taklif qilgan yaqinlar: safar bosqichlari, SOS, joylashuv)
- **Turfirma paneli** — `/turfirma/` (faqat turfirma operatorlari uchun: guruh xaritasi, SOS qabul qilish, guruhga xabar)

Hamma profillarga kirish **Telegram bot orqali** tasdiqlanadi (parolsiz, telefon raqami bilan). Bot guruh xabarlari, SOS, safar bosqichlari va kundalik foydali maslahatlarni ham yuboradi.

![Ziyorat AI logotipi](public/logo.svg)

## Asosiy imkoniyatlar

| Imkoniyat | Tavsif |
|---|---|
| **Ziyorat AI yordamchi** | Claude API asosida o'zbek tilida savol-javob. Javoblar tasdiqlangan bilimlar bazasiga (`public/kb.json`) tayanadi va manba ko'rsatiladi. Internet yo'q bo'lsa — oflayn baza. Pastki menyuda markazda jonli, porlab turadigan tugma. |
| **Ovoz bilan** | «Bosing va gapiring» — savolni o'zbekcha gapirib berish (brauzer nutqni tanish, `uz-UZ`). Har javobda «Eshitish» tugmasi; «Javoblarni ovozda o'qib berish» yoqilsa, avtomatik o'qiladi (o'zbek ovozi bo'lmasa — turkcha ovoz). |
| **Rasmga olib so'rash** | Keksalar uchun sodda oyna: 3 qadam izoh → «Suratga olish» yoki «Galereyadan» → tayyor savollar (Bu nima? · Arabchani tarjima · Dori qutisi · Ovqat/menyu) yoki o'z savoli → Claude vision javob beradi. |
| **GPS hisoblagich** | Tavof aylanalarini Ka'ba atrofidagi burchak harakati bo'yicha, sa'y qatnovlarini Safo–Marva o'qi bo'yicha avtomatik sanaydi. Sxemada ehromdagi yurayotgan odam: tavofda Ka'ba atrofida (soat miliga teskari, joriy aylana oltin yoy bilan), sa'yda gorizontal Safo ↔ Marva yo'lagida (yashil chiroqlar, 1–7 qatnov belgilari). Demo simulyatsiya rejimi bor. |
| **Qibla** | Kompas: GPS (yoki mehmonxona) dan Ka'baga yo'nalish, telefon kompasi bilan «O'ngga/Chapga buriling», to'g'ri kelganda yashil bo'ladi va titraydi. Kompas bo'lmasa — shimoldan burchak. |
| **Guruhlarim** | Guruh a'zolarining joylashuvi xaritada (Leaflet + OpenStreetMap), masofa, oxirgi ko'rilgan vaqt, SOS. |
| **QR orqali qo'shilish** | Turfirma QR kod ko'rsatadi → ziyoratchi skanerlaydi → ismini yozadi → guruhga qo'shiladi va xaritada paydo bo'ladi. |
| **Kamera tarjimon** | Arabcha yozuv, belgi, menyu yoki dori qutisini suratga olish → Claude (vision) o'qib, o'zbekchaga tarjima qiladi va ma'nosini tushuntiradi. |
| **Geozona** | Turfirma radiusni belgilaydi; ziyoratchi undan chiqsa, uning telefonida va turfirma panelida ogohlantirish. |
| **Umra va Haj yo'riqnomasi** | Bosqichma-bosqich, progress qurilmada saqlanadi. |
| **Duolar, arabcha iboralar** | Arabcha matn, o'qilishi, ma'nosi. 18 ta ibora (salomlashish, taksi, savdo, yordam) ▶ tugmasi bilan arabcha ovozda o'qiladi, sekin rejim bor. |
| **Joylar va yo'l (ilova ichidagi xarita)** | Google'ga chiqmasdan: katta ikonkali toifalar (Muhim, Masjidlar, Bozorlar, Do'konlar, Tarixiy joy va muzey, Tilla bozori, Dorixona, Oshxona, Pul almashtirish, Shifoxona), xaritada piyoda yo'l chizig'i va burilishlar ro'yxati, 4 ta tezkor tugma (Mehmonxonaga yo'l, Haram/Nabaviyga yo'l, Taksiga ko'rsatish, Uchrashuv nuqtasi). |
| **Mehmonxonam va taksi kartasi** | Mehmonxonani GPS bilan yoki xaritadan bir marta biriktirish, lotincha va arabcha nomi. Taksi kartasi: arabcha katta yozuv, «Haydovchiga eshittirish» (arabcha ovoz), haydovchi skanerlaydigan QR. |
| **Ravza vaqtim** | Ravzai sharifga kirish vaqtini saqlash va qolgan vaqtni ko'rsatish. |
| **Namoz vaqtlari** | Makka/Madina uchun Umm al-Qura usulida hisoblanadi, keyingi namozgacha vaqt. |
| **Tezkor yordam** | So'm / riyol / dollar kalkulyatori, Saudiyadagi favqulodda raqamlar. |
| **Profillar** | Ziyoratchi, oila a'zosi, turfirma operatori. Kirish Telegram bot orqali: ilova kod beradi → botda «Raqamni ulashish» → ilova avtomatik kiradi. |
| **Oila kuzatuvi** | Ziyoratchi taklif kodi/QR beradi (7 kun, bir martalik). Oila a'zosi `/oila/` da bosqichlar, SOS va ulashilgan joylashuvni ko'radi; ziyoratchi ruxsatni istalgan vaqtda olib tashlaydi. |
| **Telegram bot** | Kirishni tasdiqlash; guruh xabarlari ziyoratchilarga; SOS — oila va operatorlarga; yangi bosqich — oilaga; har kuni 08:00 (Toshkent) maslahat. Buyruqlar: `/maslahat`, `/holat`, `/obuna`, `/yordam`. |
| **Qo'ng'iroqlar (SIM kartasiz)** | Ilova ichida ovozli va video qo'ng'iroq (WebRTC): ziyoratchi ↔ oila, guruh a'zolari, turfirma. «Oilam bilan birga» — bir vaqtda 4 kishigacha; qo'ng'iroq paytida «Qo'shish». Kiruvchi qo'ng'iroq ekrani katta «Qabul qilish / Rad etish» tugmalari bilan; oflayn odamga Telegramga xabar boradi. |
| **SOS ovozli ogohlantirish** | SOS bosilganda guruhdoshlar, oila va turfirma telefonida sirena, titrash va «Qo'ng'iroq qilish / Xaritada» ekrani. |
| **Oila va mahalla** | Oilam kuzatuvi, duo omonati, turfirmani tekshirish, safar jamg'armasi. |
| **Qulaylik** | Kirill/lotin yozuvi, keksalar uchun katta shrift, qorong'i rejim. |

## Ishga tushirish

Talab: **Node.js 18+**. Tashqi paket kerak emas.

```bash
git clone <repo-url> ziyorat-ai && cd ziyorat-ai
cp .env.example .env        # ANTHROPIC_API_KEY ni yozing
npm start                   # http://localhost:3000
```

Kalit bo'lmasa ham ilova ishlaydi: AI oflayn bazadan javob beradi, guruh xaritasi demo rejimda ko'rsatiladi.

### Muhit o'zgaruvchilari

| O'zgaruvchi | Ma'nosi | Standart |
|---|---|---|
| `ANTHROPIC_API_KEY` | Claude API kaliti (faqat serverda saqlanadi) | — |
| `ANTHROPIC_MODEL` | Model | `claude-sonnet-5-5` |
| `PORT` | Server porti | `3000` |
| `TELEGRAM_BOT_TOKEN` | @BotFather dan olingan bot tokeni. Bo'lmasa — demo tasdiqlash tugmasi chiqadi | — |
| `AGENCY_CODE` | Turfirma operatorlari panelga kirish kodi | `NUR-SAFAR-2026` |
| `AGENCY_NAME` | Turfirma nomi (xabarlarda ko'rinadi) | `Nur Safar` |
| `DATA_DIR` | Profillar saqlanadigan papka (`db.json`) | `data/` |
| `TURN_URLS`, `TURN_USER`, `TURN_PASS` | Qo'ng'iroqlar uchun TURN server (mobil tarmoqlarda shart). `STUN_URLS` — ixtiyoriy | Google STUN |

> Qo'ng'iroqlar faqat **HTTPS** (yoki localhost) da ishlaydi — mikrofon va kamera brauzer talabi. nginx orqasida SSE uchun `proxy_buffering off;` qo'shing.

### Telegram botni ulash

1. Telegramda **@BotFather** → `/newbot` → nom va username bering → tokenni oling.
2. Tokenni `.env` ga yozing: `TELEGRAM_BOT_TOKEN=...` va serverni qayta ishga tushiring.
3. Konsolda `Telegram bot: @username` chiqadi. Bot long polling bilan ishlaydi — webhook yoki HTTPS kerak emas.

## Arxitektura

```
public/            Ziyoratchi ilovasi (PWA): index.html, app.js, auth.js, kb.json, sw.js, manifest, ikonkalar
  auth.js          Umumiy kirish moduli (3 sahifada ishlatiladi): Telegram tasdiqlash oynasi, token
  oila/            Oila a'zosi sahifasi
  turfirma/        Turfirma paneli (alohida ilova, kirish talab qilinadi)
  vendor/leaflet/  Xarita kutubxonasi (oflayn ishlash uchun ichida)
server/server.js   Node.js server: statik fayllar + API
server/accounts.js Profillar, sessiyalar, ruxsatlar, bot buyruqlari, bildirishnomalar
server/telegram.js Telegram Bot API (long polling, paketsiz)
server/store.js    JSON fayl ombori (data/db.json)
```

Kirish oqimi: `POST /api/auth/start` → bir martalik kod va `t.me/<bot>?start=<kod>` havolasi → foydalanuvchi botda o'z raqamini ulashadi (bot faqat egasining kontaktini qabul qiladi) → ilova `GET /api/auth/status` orqali 30 kunlik token oladi.

API:

| Yo'l | Vazifasi |
|---|---|
| `GET /api/health` | Server va AI holati |
| `POST /api/chat` | `{messages:[{role,content}]}` → Claude javobi `{reply}` |
| `POST /api/vision` | `{image: base64, mime}` → rasmdagi yozuv tarjimasi `{reply}` |
| `POST /api/groups/:id/settings` | `{radius}` — geozona radiusi (metr). **Turfirma** |
| `GET /api/groups/:id` | Guruh a'zolarining joylashuvlari |
| `POST /api/groups/:id/location` | `{id,name,lat,lon,sos}` — o'z joylashuvini yuborish (kirgan ziyoratchining tasdiqlangan ismi ishlatiladi) |
| `GET/POST /api/groups/:id/messages` | Guruh chati. POST — **turfirma** yoki shu guruhdagi kirgan **ziyoratchi** (daqiqasiga 10 ta). Xabarda ism, rol, profil rasmi va (ulashilgan bo'lsa) joylashuv; Telegramga ham yuboriladi |
| `GET /api/rtc/events?t=` | SSE: kiruvchi qo'ng'iroq, signal (SDP/ICE), SOS |
| `GET /api/rtc/contacts` · `POST /api/rtc/call\|join\|decline\|signal\|invite\|leave` | Qo'ng'iroq signalizatsiyasi (`server/rtc.js`). Kim kimga qo'ng'iroq qila olishi serverda tekshiriladi |
| `POST /api/me/photo` · `GET /api/avatar/:id` | Profil rasmi (JPEG, 400 KB gacha; `data/avatars/`) |
| `POST /api/groups/:id/sos-clear` | SOS qabul qilindi. **Turfirma** |
| `POST /api/auth/start` | `{role, name, invite?, agencyCode?}` → `{code, bot}` |
| `GET /api/auth/status?code=` | `pending` yoki `{token, user}` |
| `POST /api/auth/demo-confirm` | Faqat bot sozlanmaganda: tasdiqlashni taqlid qiladi |
| `POST /api/auth/logout` · `GET /api/me` | Chiqish · joriy profil |
| `POST /api/me/group` · `POST /api/me/stage` | Ziyoratchi: guruhni bog'lash · safar bosqichini belgilash |
| `POST /api/family/invite` · `POST /api/family/remove` | Ziyoratchi: oila taklif kodi · ruxsatni olib tashlash |
| `GET /api/family` | Oila a'zosi: ziyoratchi bosqichlari, SOS, joylashuv |
| `GET /api/near?cat=&lat=&lon=` | Yaqin joylar (toifa: `masjid`, `bozor`, `dokon`, `tarix`, `tilla`, `dori`, `taom`, `valyuta`, `shifo`). Overpass → Photon zaxirasi, 24 soat kesh |

Token `Authorization: Bearer <token>` sarlavhasida yuboriladi. API kaliti brauzerga hech qachon berilmaydi. AI so'rovlari IP bo'yicha cheklangan (daqiqasiga 20 ta), kirish so'rovlari — daqiqasiga 10 ta.

## Hakaton demo ssenariysi (3 daqiqa)

1. **Bosh sahifa** — kompyuterda veb-sayt, telefonda ilova ko'rinishi.
2. **Ziyorat AI** → «Tavof necha aylana?» — Claude o'zbekcha, manba bilan javob beradi.
3. **Kamera tarjimon** — arabcha belgini suratga olish → o'zbekcha tarjima.
4. **Amallar → GPS hisoblagich** → «Demo: simulyatsiya» — aylanalar avtomatik sanaladi, sxemada harakat izi.
5. **Turfirma paneli → «Ziyoratchini qo'shish (QR)»** — mentor telefoni bilan skanerlaydi va guruhga qo'shiladi, xaritada paydo bo'ladi. **Guruhim** — a'zolar xaritada; «Joylashuvimni ulashish» → SOS — a'zo ro'yxatida va xaritada qizil belgi.
6. Ikkinchi oynada **/turfirma/** — SOS darhol ko'rinadi → «Ko'rdim, yordam yuborildi» → ziyoratchi telefonida «yordam yo'lda» xabari; turfirma guruhga xabar yuboradi.
7. Telefonda «Bosh ekranga qo'shish» → internetni o'chirib, ilova ishlashini ko'rsatish.

Ikki telefonda bir vaqtda ochib, ikkalasida joylashuvni ulashsangiz, bir-birini xaritada jonli ko'radi (server orqali).

## Serverga joylash (HTTPS)

GPS va PWA o'rnatish faqat **HTTPS** da ishlaydi. Misol (nginx + Let's Encrypt):

```nginx
server {
  server_name ziyorat.example.uz;
  location / { proxy_pass http://127.0.0.1:3000; proxy_set_header Host $host; }
}
```

`npm start` ni systemd yoki pm2 bilan doimiy ishga tushiring.

## Cheklovlar va keyingi qadamlar

- **GPS aniqligi:** Masjidul Harom ichida (ko'p qavatli, tirband) GPS xato berishi mumkin. Aniqligi 35 m dan yomon nuqtalar hisobga olinmaydi; qo'lda sanash doim mavjud. Safo va Marva koordinatalari taxminiy — joyida kalibrlash kerak.
- **Diniy kontent** namuna sifatida yozilgan; ishlab chiqarishdan oldin vakolatli mutaxassis tasdiqlashi shart.
- Guruh joylashuvlari hozir server xotirasida saqlanadi → keyin PostgreSQL + WebSocket.
- Telefon raqami orqali kirish (OTP), turfirma kabinetlari, push bildirishnomalar.
- Capacitor orqali Android/iOS ilova.
- Shaxsiy ma'lumotlar O'zbekiston hududidagi serverda saqlanadi.

## Litsenziya

Leaflet — BSD-2-Clause (`public/vendor/leaflet/LICENSE`). qrcode-generator — MIT (Kazuhiko Arase). Xarita ma'lumotlari © OpenStreetMap hissadorlari.
