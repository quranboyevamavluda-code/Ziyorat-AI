// Telegram Bot API — long polling, tashqi paketsiz.
const TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
let username = (process.env.TELEGRAM_BOT_USERNAME || '').replace(/^@/, '');
let running = false;

async function call(method, params) {
  const r = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(params || {})
  });
  const j = await r.json();
  if (!j.ok) throw new Error(`${method}: ${j.description}`);
  return j.result;
}

async function send(chatId, text, extra) {
  if (!TOKEN || !chatId) { console.log(`[bot → ${chatId || '?'}] ${text.replace(/<[^>]+>/g, '')}`); return; }
  try { await call('sendMessage', Object.assign({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }, extra || {})); }
  catch (e) { console.error('Telegram xabar yuborilmadi:', e.message); }
}

// onUpdate(update) har bir yangilanish uchun chaqiriladi; getOffset/setOffset — qayta ishga tushganda takrorlanmaslik uchun
async function start(onUpdate, getOffset, setOffset) {
  if (!TOKEN || running) return false;
  running = true;
  try {
    const me = await call('getMe');
    username = me.username;
    await call('deleteWebhook', { drop_pending_updates: false });
    await call('setMyCommands', { commands: [
      { command: 'maslahat', description: 'Foydali maslahat' },
      { command: 'holat', description: 'Profil va kuzatuv holati' },
      { command: 'obuna', description: 'Kundalik xabarlarni yoqish/o\'chirish' },
      { command: 'yordam', description: 'Favqulodda raqamlar' }
    ] });
    console.log(`Telegram bot: @${username}`);
  } catch (e) { console.error('Telegram bot ishga tushmadi:', e.message); running = false; return false; }
  (async function loop() {
    let wait = 1000;
    while (running) {
      try {
        const ups = await call('getUpdates', { offset: getOffset(), timeout: 30, allowed_updates: ['message'] });
        for (const u of ups) {
          setOffset(u.update_id + 1);
          try { await onUpdate(u); } catch (e) { console.error('Bot xatosi:', e); }
        }
        wait = 1000;
      } catch (e) {
        console.error('getUpdates:', e.message);
        await new Promise(r => setTimeout(r, wait));
        wait = Math.min(wait * 2, 30000);
      }
    }
  })();
  return true;
}

module.exports = { send, start, enabled: () => !!TOKEN, username: () => username };
