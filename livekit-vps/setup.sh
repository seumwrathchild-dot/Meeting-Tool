#!/usr/bin/env bash
set -e

echo "========================================="
echo "  WALMEET LiveKit SFU Installer (100-200 Users)"
echo "========================================="

if [ -z "$1" ]; then
  echo "Usage: bash setup.sh yourdomain.com"
  exit 1
fi

DOMAIN="$1"
API_KEY="WALMEET_$(openssl rand -hex 6)"
API_SECRET="$(openssl rand -hex 24)"

echo "1) Installing Docker..."
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com | sh
fi

echo "2) Configuring LiveKit & Caddy for $DOMAIN..."
sed -i "s/YOUR_DOMAIN.com/${DOMAIN}/g" livekit.yaml Caddyfile
sed -i "s/WALMEET_KEY/${API_KEY}/g" livekit.yaml
sed -i "s/REPLACE_WITH_YOUR_32_CHAR_SECRET/${API_SECRET}/g" livekit.yaml

echo "3) Opening required firewall ports..."
if command -v ufw >/dev/null 2>&1; then
  ufw allow 80/tcp
  ufw allow 443/tcp
  ufw allow 7881/tcp
  ufw allow 3478/udp
  ufw allow 5349/tcp
  ufw allow 50000:60000/udp
fi

echo "4) Starting LiveKit SFU + Redis + Caddy..."
docker compose up -d

echo ""
echo "========================================="
echo "  DONE! Save these 3 values for WALMEET:"
echo "  LIVEKIT_URL=wss://livekit.${DOMAIN}"
echo "  LIVEKIT_API_KEY=${API_KEY}"
echo "  LIVEKIT_API_SECRET=${API_SECRET}"
echo "========================================="
