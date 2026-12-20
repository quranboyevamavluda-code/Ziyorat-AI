# Ziyorat AI

**Haj va Umra ziyoratchilari uchun o'zbek tilidagi AI yordamchi.** Veb-sayt sifatida ochiladi, telefonda esa ilova (PWA) sifatida o'rnatiladi va internetsiz ham ishlaydi.

Loyiha ikki ilovadan iborat:
- **Ziyoratchi ilovasi** — `/` (faqat ziyoratchilar uchun)
- **Turfirma paneli** — `/turfirma/` (faqat turfirma operatorlari uchun: guruh xaritasi, SOS qabul qilish, guruhga xabar)

![Ziyorat AI logotipi](public/logo.svg)

## Asosiy imkoniyatlar

| Imkoniyat | Tavsif |
|---|---|
| **Ziyorat AI yordamchi** | Claude API asosida o'zbek tilida savol-javob. Javoblar tasdiqlangan bilimlar bazasiga (`public/kb.json`) tayanadi va manba ko'rsatiladi. Internet yo'q bo'lsa — oflayn baza. |
| **GPS hisoblagich** | Tavof aylanalarini Ka'ba atrofidagi burchak harakati bo'yicha, sa'y qatnovlarini Safo–Marva o'qi bo'yicha avtomatik sanaydi. Demo simulyatsiya rejimi bor. |
| **Guruhlarim** | Guruh a'zolarining joylashuvi xaritada (Leaflet + OpenStreetMap), masofa, oxirgi ko'rilgan vaqt, SOS. |
| **QR orqali qo'shilish** | Turfirma QR kod ko'rsatadi → ziyoratchi skanerlaydi → ismini yozadi → guruhga qo'shiladi va xaritada paydo bo'ladi. |
| **Kamera tarjimon** | Arabcha yozuv, belgi, menyu yoki dori qutisini suratga olish → Claude (vision) o'qib, o'zbekchaga tarjima qiladi va ma'nosini tushuntiradi. |
| **Geozona** | Turfirma radiusni belgilaydi; ziyoratchi undan chiqsa, uning telefonida va turfirma panelida ogohlantirish. |
| **Umra va Haj yo'riqnomasi** | Bosqichma-bosqich, progress qurilmada saqlanadi. |
| **Duolar, arabcha iboralar** | Arabcha matn, o'qilishi, ma'nosi. 18 ta ibora (salomlashish, taksi, savdo, yordam) ▶ tugmasi bilan arabcha ovozda o'qiladi, sekin rejim bor. |
| **Mehmonxona yaqinida** | Bozorlar, savdo markazlari, tilla bozori, avtomobil bozori, dorixona, oshxona, valyuta ayirboshlash, shifoxona — OpenStreetMap (Overpass) dan masofa bilan; piyoda yo'l. |
| **Joylar va ziyoratlar** | Mehmonxonam, uchrashuv nuqtasi, Makka va Madina ziyorat joylari, Nusuk havolasi. |
| **Namoz vaqtlari** | Makka/Madina uchun Umm al-Qura usulida hisoblanadi, keyingi namozgacha vaqt. |
| **Tezkor yordam** | So'm / riyol / dollar kalkulyatori, Saudiyadagi favqulodda raqamlar. |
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

## Arxitektura

```
public/            Ziyoratchi ilovasi (PWA): index.html, app.js, kb.json, sw.js, manifest, ikonkalar
  turfirma/        Turfirma paneli (alohida ilova)
  vendor/leaflet/  Xarita kutubxonasi (oflayn ishlash uchun ichida)
server/server.js   Node.js server: statik fayllar + API
```

API:

| Yo'l | Vazifasi |
|---|---|
| `GET /api/health` | Server va AI holati |
| `POST /api/chat` | `{messages:[{role,content}]}` → Claude javobi `{reply}` |
| `POST /api/vision` | `{image: base64, mime}` → rasmdagi yozuv tarjimasi `{reply}` |
| `POST /api/groups/:id/settings` | `{radius}` — geozona radiusi (metr) |
| `GET /api/groups/:id` | Guruh a'zolarining joylashuvlari |
| `POST /api/groups/:id/location` | `{id,name,lat,lon,sos}` — o'z joylashuvini yuborish |
| `GET/POST /api/groups/:id/messages` | Guruh xabarlari (turfirma yuboradi, ziyoratchi ko'radi) |
| `POST /api/groups/:id/sos-clear` | Turfirma SOS ni qabul qilganini belgilaydi |

API kaliti brauzerga hech qachon berilmaydi. AI so'rovlari IP bo'yicha cheklangan (daqiqasiga 20 ta).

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
