#!/usr/bin/env bash
# Instala o actualiza la landing y la registra en Telegram. Lo ejecutas TÚ (ssm-user):
#   sudo bash /home/agent/aws-ug-la-paz/despliegue/instalar.sh           # instala y abre a internet
#   sudo bash /home/agent/aws-ug-la-paz/despliegue/instalar.sh cerrar    # la quita de internet
# Solo toca el puerto 10000 de Tailscale. El panel (443) y MiroFish (8443) quedan igual.
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Ejecútalo con sudo."; exit 1; }
ORIGEN="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DESTINO=http://127.0.0.1:5003
abiertos() {
  tailscale serve status --json | python3 -I -c '
import json, sys
print(" ".join(sorted(k.rsplit(":", 1)[1] for k, v in (json.load(sys.stdin).get("AllowFunnel") or {}).items() if v)))'
}

case "${1:-abrir}" in
  abrir) ;;
  cerrar) tailscale funnel --https=10000 off; echo "🔒 La landing ya no está en internet. Puertos abiertos: $(abiertos)"; exit 0 ;;
  *) echo "Uso: $0 [abrir|cerrar]"; exit 1 ;;
esac
[ -f "$ORIGEN/out/index.html" ] || { echo "Falta: bash despliegue/construir.sh (usuario agent)"; exit 1; }
ANTES=$(abiertos)
case " $ANTES " in *" 443 "*) echo "❌ El panel (443) está abierto a internet. No sigo."; exit 1 ;; esac

# Copia de root sin enlaces simbólicos: el agente no puede cambiar lo que ya está publicado
[ -z "$(find "$ORIGEN/out" ! -type f ! -type d -print -quit)" ] || { echo "❌ /out contiene enlaces."; exit 1; }
install -d -m 0755 /opt/landing
rm -rf /opt/landing/nueva
cp -r --no-preserve=all "$ORIGEN/out" /opt/landing/nueva
chmod -R u=rwX,go=rX /opt/landing/nueva
install -m 0644 "$ORIGEN/despliegue/servidor.py" /opt/landing/servidor.py
rm -rf /opt/landing/web
mv /opt/landing/nueva /opt/landing/web
install -m 0644 "$ORIGEN/despliegue/landing.service" /etc/systemd/system/landing.service
systemctl daemon-reload
systemctl restart landing.service  # no arranca con el servidor: se enciende desde Telegram
install -d -m 0755 /etc/lab/proyectos.d
install -m 0644 "$ORIGEN/despliegue/proyecto.json" /etc/lab/proyectos.d/landing.json

for _ in $(seq 20); do curl -sf -m 3 -o /dev/null "$DESTINO/" && break; sleep 0.5; done
curl -sf -m 3 -o /dev/null "$DESTINO/" || { journalctl -u landing -n 10 --no-pager -o cat; echo "❌ La landing no responde. No se abre nada."; exit 1; }
echo "✅ La landing responde"
tailscale funnel --bg --https=10000 "$DESTINO" >/dev/null
AHORA=" $(abiertos) "
case "$AHORA" in *" 443 "*) echo "❌ El panel quedó abierto a internet. Ejecuta: sudo tailscale funnel --https=443 off"; exit 1 ;; esac
case "$AHORA" in *" 10000 "*) ;; *) echo "❌ Funnel no abrió el puerto 10000."; exit 1 ;; esac
DOMINIO=$(tailscale status --json | python3 -I -c 'import json,sys; print(json.load(sys.stdin)["Self"]["DNSName"].rstrip("."))')
echo "🌍 Abierta a internet: https://$DOMINIO:10000 (la primera vez puede tardar unos minutos)"
echo "📱 Desde Telegram: /encender_landing · /apagar_landing · /proyectos"
