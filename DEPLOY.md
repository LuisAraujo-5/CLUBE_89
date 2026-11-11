# Colocar o CLUBE 89 no ar

O site e a API rodam juntos num único container (o `Dockerfile` da raiz). O banco SQLite fica num disco persistente em `/data`, então nada se perde quando o servidor reinicia ou recebe uma atualização.

Hospedagem escolhida: **VPS da Hostinger** (plano KVM 1 já sobra para a academia). Domínio `.com.br`: **Registro.br**, cerca de R$ 40 por ano. Na VPS, o **Caddy** emite o HTTPS (cadeado) sozinho e o site abre com e sem `www`.

## 1. Domínio (Registro.br)

1. Entre em https://registro.br com seu CPF ou o CNPJ da academia.
2. Pesquise e compre o domínio (ex.: `clube89.com.br`).

## 2. Contratar a VPS

1. Em https://www.hostinger.com.br escolha **VPS → KVM 1** (ou maior) e pague.
2. Na configuração inicial, em **Sistema operacional**, escolha **Ubuntu 24.04 com Docker** (aparece em "Aplicativos" ou "SO com painel"). Se não aparecer, escolha **Ubuntu 24.04** puro: o passo 4 instala o Docker.
3. Defina a senha de root e anote o **IP da VPS** que aparece no painel (algo como `123.45.67.89`).
4. Se a VPS tiver **Firewall** ativo no painel, libere as portas **22**, **80** e **443**.

## 3. Apontar o domínio para a VPS

No Registro.br: **Domínio → Editar zona (DNS)** e crie dois registros:

| Tipo | Nome | Valor |
|---|---|---|
| A | (vazio, o próprio domínio) | IP da VPS |
| A | `www` | IP da VPS |

Pode levar de alguns minutos a algumas horas para valer. Faça antes do passo 6, porque o HTTPS só é emitido quando o domínio já aponta para a VPS.

## 4. Baixar o projeto na VPS

No painel da Hostinger, abra a VPS e clique em **Terminal do navegador** (ou use `ssh root@IP_DA_VPS`). Cole um bloco por vez:

```bash
# Só se escolheu Ubuntu puro (sem Docker):
curl -fsSL https://get.docker.com | sh
```

O repositório é privado, então o servidor precisa de uma chave de leitura do GitHub:

1. No GitHub: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Nome `vps-clube89`, validade a mais longa, **Only select repositories → CLUBE_89**, e em **Repository permissions → Contents** escolha **Read-only**. Gere e copie o token.

```bash
git clone https://LuisAraujo-5:COLE_O_TOKEN_AQUI@github.com/LuisAraujo-5/CLUBE_89.git /root/CLUBE_89
cd /root/CLUBE_89
cp back_end/.env.example back_end/.env
nano back_end/.env
```

## 5. Preencher o `back_end/.env`

No `nano`, preencha e salve com **Ctrl+O, Enter, Ctrl+X**:

| Variável | O que colocar |
|---|---|
| `DOMAIN` | `clube89.com.br` (sem www e sem https) |
| `APP_URL` | `https://www.clube89.com.br` |
| `CORS_ORIGIN` | `https://www.clube89.com.br` |
| `OWNER_EMAIL` | seu e-mail de proprietário |
| `OWNER_NAME` | seu nome |
| `OWNER_PASSWORD` | uma senha forte (mínimo 10 caracteres) |
| `PIX_KEY` | a chave PIX que recebe as vendas |
| `PIX_MERCHANT_NAME` | nome que aparece no PIX (ex.: `CLUBE 89`) |
| `PIX_MERCHANT_CITY` | `PORTEIRAO` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | opcional: e-mail de "esqueci minha senha". Sem isso, gere o link no painel e mande pelo WhatsApp |

Não mexa em `DATABASE_URL` nem `PORT`: o Docker já define os valores certos.

## 6. Colocar no ar

```bash
cd /root/CLUBE_89
./deploy/hostinger/atualizar.sh
```

A primeira vez demora alguns minutos. Para acompanhar o log:

```bash
docker compose -f deploy/hostinger/docker-compose.yml --env-file back_end/.env logs -f clube89
```

Deve aparecer `👑 Proprietário criado` e `🚀 CLUBE 89 LMS API Server running`. Saia do log com **Ctrl+C** (o site continua no ar). Abra `https://www.clube89.com.br`.

## 7. Backup diário do banco

```bash
(crontab -l 2>/dev/null; echo "0 4 * * * /root/CLUBE_89/deploy/hostinger/backup.sh >> /root/backup-clube89.log 2>&1") | crontab -
/root/CLUBE_89/deploy/hostinger/backup.sh
```

Todo dia às 4h fica uma cópia do banco em `/root/backups-clube89` (guarda as últimas 14). O `atualizar.sh` também tira uma cópia antes de cada atualização. Além disso, ative no painel da Hostinger os **backups automáticos da VPS**, para ter uma cópia fora desse disco.

**Restaurar um backup** (troque a data pelo arquivo que quer):

```bash
cd /root/CLUBE_89
docker compose -f deploy/hostinger/docker-compose.yml --env-file back_end/.env stop clube89
docker run --rm -v clube89_dados:/data -v /root/backups-clube89:/backup alpine:3.20 cp /backup/clube89-2026-11-20-0400.db /data/clube89.db
docker compose -f deploy/hostinger/docker-compose.yml --env-file back_end/.env start clube89
```

## 8. Primeiro acesso

1. Entre no site com `OWNER_EMAIL` e `OWNER_PASSWORD`.
2. Apague o valor de `OWNER_PASSWORD` no `back_end/.env` (`nano back_end/.env`). A conta continua, a variável só servia para criá-la. Ela também nunca transforma uma conta já cadastrada em proprietário.

## Atualizações e cuidados

- Depois que uma mudança entra na branch `main` do GitHub, rode `./deploy/hostinger/atualizar.sh` na pasta `/root/CLUBE_89` para ela ir para o ar.
- **Nunca** rode `npm run db:seed` em produção: ele apaga o banco (em produção ele se recusa a rodar).
- **Nunca** rode `docker compose down -v` nem `docker volume rm clube89_dados`: isso apaga o banco.

## Alternativa: Railway

O projeto também roda no Railway sem mudanças (`railway.json`). Lá é obrigatório criar um **Volume** com Mount path `/data` e ativar os backups do volume. Sem o volume o site se recusa a subir e o log mostra `❌ Nenhum volume ligado a este serviço`, para nenhum deploy apagar o banco.
