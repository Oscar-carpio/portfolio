#!/usr/bin/env bash
# Publica el portfolio en el VPS. Uso (en el servidor): ./deploy/publicar.sh
#
# 1. Baja lo último de GitHub.
# 2. Compila Angular dentro de un contenedor de Node (así el servidor no necesita Node instalado).
# 3. Copia el resultado a ~/web/portfolio, la carpeta que Caddy sirve en https://oscarsoria.dev
#    (se copia a una carpeta fija porque "ng build" borra y recrea dist/, y Caddy perdería la carpeta montada).
set -euo pipefail
cd "$(dirname "$0")/.."

DESTINO="${PORTFOLIO_DIR:-$HOME/web/portfolio}"

git pull --ff-only

docker run --rm \
  --user "$(id -u):$(id -g)" \
  -e HOME=/tmp \
  -v "$PWD":/app -w /app \
  node:22-alpine \
  sh -c "npm ci --no-audit --no-fund && npx ng build"

mkdir -p "$DESTINO"
# Vacía la carpeta (sin borrarla) y copia la web nueva
find "$DESTINO" -mindepth 1 -delete
cp -r dist/portfolio/browser/. "$DESTINO"/

echo "Portfolio publicado en $DESTINO -> https://oscarsoria.dev"
