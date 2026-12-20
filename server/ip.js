// Mijoz IP manzili. nginx orqasida (TRUST_PROXY=1) — X-Forwarded-For dagi oxirgi manzil (nginx qo'shgan).
const TRUST = process.env.TRUST_PROXY === '1';
module.exports = function clientIp(req) {
  if (TRUST) {
    const xf = String(req.headers['x-forwarded-for'] || '').split(',').map(s => s.trim()).filter(Boolean);
    if (xf.length) return xf[xf.length - 1];
  }
  return req.socket.remoteAddress;
};
