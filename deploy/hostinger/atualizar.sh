#!/usr/bin/env bash
# Coloca no ar a versão mais nova da main. Rode de dentro da pasta do projeto:
#   ./deploy/hostinger/atualizar.sh
set -euo pipefail
cd "$(dirname "$0")/../.."

if [ ! -f back_end/.env ]; then
  echo "❌ Falta o arquivo back_end/.env. Veja o passo 5 do DEPLOY.md."
  exit 1
fi

# Backup antes de trocar a versão (só se o banco já existir).
if docker volume inspect clube89_dados >/dev/null 2>&1; then
  ./deploy/hostinger/backup.sh
fi

git pull --ff-only origin main
docker compose -f deploy/hostinger/docker-compose.yml --env-file back_end/.env up -d --build
docker image prune -f >/dev/null

echo "✅ Atualizado. Para ver o log: docker compose -f deploy/hostinger/docker-compose.yml --env-file back_end/.env logs -f clube89"
