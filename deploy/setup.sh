#!/usr/bin/env bash
# Ziyorat AI — Ubuntu/Debian serverga o'rnatish (Node 20, nginx + Let's Encrypt HTTPS, coturn TURN).
# Ishlatish (serverda, root yoki sudo bilan):
#   sudo DOMAIN=ziyorat.example.uz EMAIL=admin@example.uz bash deploy/setup.sh
# Qayta ishga tushirish xavfsiz: mavjud .env va data/ o'chirilmaydi.
set -euo pipefail

DOMAIN="${DOMAIN:?DOMAIN kerak, masalan DOMAIN=ziyorat.example.uz}"
EMAIL="${EMAIL:?EMAIL kerak (Let's Encrypt xabarlari uchun)}"
APP_DIR="${APP_DIR:-/opt/ziyorat-ai}"
APP_USER="${APP_USER:-ziyorat}"
SRC_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "==> Paketlar"
apt-get update -y
apt-get install -y ca-certificates curl gnupg nginx certbot python3-certbot-nginx coturn rsync ufw
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

echo "==> Foydalanuvchi va fayllar"
id -u "$APP_USER" >/dev/null 2>&1 || useradd --system --home "$APP_DIR" --shell /usr/sbin/nologin "$APP_USER"
mkdir -p "$APP_DIR"
rsync -a --delete --exclude .git --exclude data --exclude .env "$SRC_DIR/" "$APP_DIR/"
mkdir -p "$APP_DIR/data"
if [ ! -f "$APP_DIR/.env" ]; then cp "$APP_DIR/.env.example" "$APP_DIR/.env"; fi

echo "==> TURN (coturn)"
TURN_SECRET_FILE=/etc/ziyorat-turn.pass
[ -f "$TURN_SECRET_FILE" ] || (umask 077; openssl rand -hex 16 > "$TURN_SECRET_FILE")
TURN_PASS="$(cat "$TURN_SECRET_FILE")"
PUBLIC_IP="$(curl -fsS https://api.ipify.org || hostname -I | awk '{print $1}')"
sed -e "s/__DOMAIN__/$DOMAIN/g" -e "s/__PASS__/$TURN_PASS/g" -e "s/__IP__/$PUBLIC_IP/g" "$SRC_DIR/deploy/turnserver.conf" > /etc/turnserver.conf
sed -i 's/^#\?TURNSERVER_ENABLED=.*/TURNSERVER_ENABLED=1/' /etc/default/coturn 2>/dev/null || true
# .env ga TURN sozlamalari (faqat yo'q bo'lsa)
grep -q '^TURN_URLS=' "$APP_DIR/.env" || cat >> "$APP_DIR/.env" <<EOF
TURN_URLS=turn:$DOMAIN:3478?transport=udp,turn:$DOMAIN:3478?transport=tcp
TURN_USER=ziyorat
TURN_PASS=$TURN_PASS
EOF
chown -R "$APP_USER":"$APP_USER" "$APP_DIR"
chmod 600 "$APP_DIR/.env"

echo "==> systemd"
sed -e "s#__DIR__#$APP_DIR#g" -e "s#__USER__#$APP_USER#g" "$SRC_DIR/deploy/ziyorat.service" > /etc/systemd/system/ziyorat.service
systemctl daemon-reload
systemctl enable --now ziyorat
systemctl restart ziyorat

echo "==> nginx"
sed "s/__DOMAIN__/$DOMAIN/g" "$SRC_DIR/deploy/nginx.conf" > /etc/nginx/sites-available/ziyorat
ln -sf /etc/nginx/sites-available/ziyorat /etc/nginx/sites-enabled/ziyorat
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx

echo "==> HTTPS (Let's Encrypt)"
certbot --nginx -d "$DOMAIN" -m "$EMAIL" --agree-tos --non-interactive --redirect
systemctl reload nginx

echo "==> Firewall"
ufw allow OpenSSH >/dev/null; ufw allow 'Nginx Full' >/dev/null
ufw allow 3478/tcp >/dev/null; ufw allow 3478/udp >/dev/null; ufw allow 49160:49200/udp >/dev/null
ufw --force enable >/dev/null
systemctl enable --now coturn; systemctl restart coturn

echo
echo "Tayyor: https://$DOMAIN  (panel: https://$DOMAIN/turfirma/)"
echo "Kalitlarni $APP_DIR/.env ga yozing (ANTHROPIC_API_KEY, TELEGRAM_BOT_TOKEN, AGENCY_CODE) va: sudo systemctl restart ziyorat"
