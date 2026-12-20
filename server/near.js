// Yaqin joylar: OpenStreetMap Overpass proksisi — bir nechta oyna (mirror), navbat bilan, 24 soat kesh.
// Mijoz faqat toifa kalitini yuboradi; ixtiyoriy Overpass so'rovi qabul qilinmaydi.
const CATS = {
  masjid: [['["amenity"="place_of_worship"]["religion"="muslim"]'], 1500],
  bozor: [['["amenity"="marketplace"]', '["shop"="mall"]'], 6000],
  dokon: [['["shop"~"^(supermarket|convenience|clothes|gift|department_store)$"]'], 1200],
  tarix: [['["tourism"="museum"]', '["historic"]', '["tourism"="attraction"]'], 10000],
  tilla: [['["shop"="jewelry"]'], 4000],
  dori: [['["amenity"="pharmacy"]'], 2500],
  taom: [['["amenity"~"^(restaurant|fast_food)$"]'], 1000],
  valyuta: [['["amenity"~"^(bureau_de_change|atm)$"]'], 2500],
  shifo: [['["amenity"~"^(hospital|clinic)$"]'], 6000]
};
// Zaxira: Photon (komoot) — toifa bo'yicha qidiruv so'zi va OSM teglari
const PHOTON = {
  masjid: ['mosque', ['amenity:place_of_worship']], bozor: ['market', ['amenity:marketplace', 'shop:mall']],
  dokon: ['shop', ['shop:supermarket', 'shop:convenience', 'shop:clothes', 'shop:gift', 'shop:department_store']],
  tarix: ['museum', ['tourism:museum', 'historic', 'tourism:attraction']], tilla: ['jewelry', ['shop:jewelry']],
  dori: ['pharmacy', ['amenity:pharmacy']], taom: ['restaurant', ['amenity:restaurant', 'amenity:fast_food']],
  valyuta: ['exchange', ['amenity:bureau_de_change', 'amenity:atm']], shifo: ['hospital', ['amenity:hospital', 'amenity:clinic']]
};
async function photon(cat, lat, lon, radius) {
  const [q, tags] = PHOTON[cat], dLat = radius / 110574, dLon = radius / (111320 * Math.cos(lat * Math.PI / 180));
  const u = new URL('https://photon.komoot.io/api/');
  u.searchParams.set('q', q); u.searchParams.set('limit', '50');
  u.searchParams.set('bbox', [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map(v => v.toFixed(5)).join(','));
  tags.forEach(t => u.searchParams.append('osm_tag', t));
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(u, { headers: { 'user-agent': 'ZiyoratAI/0.3' }, signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    return (j.features || []).map(f => ({ name: f.properties.name || '', en: '', uz: '', lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0] })).filter(x => x.name);
  } finally { clearTimeout(t); }
}

const MIRRORS = (process.env.OVERPASS_URLS || 'https://overpass-api.de/api/interpreter,https://overpass.private.coffee/api/interpreter,https://overpass.kumi.systems/api/interpreter,https://maps.mail.ru/osm/tools/overpass/api/interpreter').split(',');
const cache = new Map(); // kalit -> {ts, rows}
const TTL = 24 * 3600 * 1000;

async function ask(url, q) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 9000);
  try {
    const r = await fetch(url, { method: 'POST', body: 'data=' + encodeURIComponent(q), headers: { 'content-type': 'application/x-www-form-urlencoded', 'user-agent': 'ZiyoratAI/0.3' }, signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const txt = await r.text();
    if (txt[0] !== '{') throw new Error('JSON emas'); // oyna xato sahifasi qaytargan
    return JSON.parse(txt);
  } finally { clearTimeout(t); }
}

async function near(cat, lat, lon) {
  const c = CATS[cat];
  if (!c) throw Object.assign(new Error('Toifa noto\'g\'ri'), { code: 400 });
  const key = `${cat}:${lat.toFixed(3)}:${lon.toFixed(3)}`, hit = cache.get(key);
  if (hit && Date.now() - hit.ts < TTL) return hit.rows;
  const q = `[out:json][timeout:20];(${c[0].map(f => `nwr${f}(around:${c[1]},${lat},${lon});`).join('')});out center 80;`;
  const overpass = url => async () => (await ask(url, q)).elements.map(e => {
    const tg = e.tags || {};
    return { name: tg.name || '', en: tg['name:en'] || '', uz: tg['name:uz'] || '', lat: e.lat ?? e.center?.lat, lon: e.lon ?? e.center?.lon };
  }).filter(x => (x.name || x.en) && x.lat);
  // Tartib: asosiy Overpass → Photon (tez zaxira) → qolgan Overpass oynalari
  const sources = [[MIRRORS[0], overpass(MIRRORS[0])], ['photon', () => photon(cat, lat, lon, c[1])]].concat(MIRRORS.slice(1).map(u => [u, overpass(u)]));
  let last;
  for (const [name, run] of sources) {
    try {
      const rows = await run();
      cache.set(key, { ts: Date.now(), rows });
      if (cache.size > 2000) cache.delete(cache.keys().next().value);
      return rows;
    } catch (e) { last = e; console.error(`Yaqin joylar manbasi (${name}): ${e.message}`); }
  }
  throw Object.assign(new Error('Xarita ma\'lumoti vaqtincha mavjud emas'), { code: 502, cause: last });
}

module.exports = { near, CATS };
