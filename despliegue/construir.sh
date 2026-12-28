#!/usr/bin/env bash
# Compila el sitio en /out con la dirección pública y comprime los textos. Usuario agent:
#   bash despliegue/construir.sh [https://dominio]
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
[ -z "$(git status --porcelain)" ] || { echo "Hay cambios sin commit."; exit 1; }
if [ -z "${1:-}" ]; then
  DOMINIO=$(tailscale status --json | python3 -I -c 'import json,sys; print(json.load(sys.stdin)["Self"]["DNSName"].rstrip("."))')
  set -- "https://$DOMINIO:10000"
fi
NEXT_PUBLIC_SITE_URL="$1" npm run -s build
find out -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.svg' -o -name '*.txt' -o -name '*.xml' -o -name '*.json' \) -exec gzip -9 -k -f -n {} +
git rev-parse --short HEAD > out/VERSION  # el panel comprueba que es el último commit
echo "✅ Compilado para $1"
