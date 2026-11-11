#!/usr/bin/env bash
# Copia o banco para /root/backups-clube89 (uma cópia por dia, guarda as últimas 14).
# O cron do passo 7 do DEPLOY.md roda isto todo dia de madrugada.
set -euo pipefail
DESTINO=/root/backups-clube89
mkdir -p "$DESTINO"
ARQUIVO="clube89-$(date +%F-%H%M).db"

# Usa o comando .backup do SQLite, que tira uma cópia consistente mesmo com o site no ar.
docker run --rm -v clube89_dados:/data:ro -v "$DESTINO":/backup alpine:3.20 \
  sh -c "apk add --no-cache -q sqlite >/dev/null && sqlite3 /data/clube89.db \".backup /backup/$ARQUIVO\""

ls -1t "$DESTINO"/clube89-*.db | tail -n +15 | xargs -r rm --
echo "💾 Backup salvo em $DESTINO/$ARQUIVO"
