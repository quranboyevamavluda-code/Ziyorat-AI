// Oddiy JSON fayl ombori (tashqi paketsiz). Node 20 da node:sqlite yo'q, shuning uchun
// data/db.json ishlatiladi. Ishlab chiqarishda PostgreSQL ga ko'chiriladi.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const FILE = path.join(DIR, 'db.json');
const EMPTY = () => ({ users: {}, sessions: {}, invites: {}, stages: {}, tgOffset: 0, lastDaily: '' });

let db;
try { db = Object.assign(EMPTY(), JSON.parse(fs.readFileSync(FILE, 'utf8'))); }
catch { db = EMPTY(); }

let timer = null;
function save() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    try {
      fs.mkdirSync(DIR, { recursive: true });
      const tmp = FILE + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(db));
      fs.renameSync(tmp, FILE);
    } catch (e) { console.error('Ma\'lumotni saqlab bo\'lmadi:', e.message); }
  }, 200);
}

const newId = (n = 16) => crypto.randomBytes(n).toString('base64url');

module.exports = { db, save, newId, DIR };
