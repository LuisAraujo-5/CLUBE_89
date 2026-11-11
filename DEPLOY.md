# Colocar o CLUBE 89 no ar

O site e a API rodam juntos num único serviço (o `Dockerfile` da raiz). O banco SQLite fica num disco persistente em `/data`, então nada se perde quando o servidor reinicia ou recebe uma atualização.

Hospedagem escolhida: **Railway** (plano Hobby, US$ 5 por mês com uso incluído, pago no cartão). Faz deploy direto do GitHub, tem disco persistente e HTTPS grátis no seu domínio. Domínio `.com.br`: **Registro.br**, cerca de R$ 40 por ano.

## 1. Domínio (Registro.br)

1. Entre em https://registro.br com seu CPF ou o CNPJ da academia.
2. Pesquise e compre o domínio (ex.: `clube89.com.br`).

## 2. Conta no Railway

1. Entre em https://railway.com e clique em **Login → GitHub** com a conta `LuisAraujo-5`.
2. Em **Account → Plans**, escolha **Hobby** e cadastre o cartão.

## 3. Criar o serviço

1. **New Project → Deploy from GitHub repo → CLUBE_89**. Autorize o acesso ao repositório se ele pedir.
2. O Railway lê o `railway.json` e usa o `Dockerfile` sozinho. O primeiro deploy vai falhar ou ficar sem banco até os passos abaixo; é normal.
3. **Volume (obrigatório).** No canvas do projeto, clique com o botão direito no serviço (ou em **+ Create**) → **Volume**, ligue ao serviço CLUBE_89 e em **Mount path** escreva exatamente `/data`. É ali que fica o banco (`/data/clube89.db`).
   - Sem o volume, o site **não sobe**: o log mostra `❌ Nenhum volume ligado a este serviço` e o Railway mantém a versão anterior no ar. Isso é proposital, para nenhum deploy apagar alunos e vendas.
   - Com o volume certo, o log mostra `💾 Volume persistente em /data encontrado.`
4. **Backups do volume.** Clique no volume → aba **Backups** → ative os backups automáticos (diário e semanal). Antes de qualquer mudança grande, clique em **Backup now**.

## 5. Variáveis (aba Variables do serviço)

| Variável | O que colocar |
|---|---|
| `OWNER_EMAIL` | seu e-mail de proprietário |
| `OWNER_NAME` | seu nome |
| `OWNER_PASSWORD` | uma senha forte (mínimo 10 caracteres) |
| `PIX_KEY` | a chave PIX que recebe as vendas |
| `PIX_MERCHANT_NAME` | nome que aparece no PIX (ex.: `CLUBE 89`) |
| `PIX_MERCHANT_CITY` | `PORTEIRAO` |
| `APP_URL` | `https://www.clube89.com.br` (o seu domínio) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | opcional: e-mail de "esqueci minha senha". Sem isso, gere o link no painel e mande pelo WhatsApp |

Não precisa definir `DATABASE_URL` nem `PORT`: já vêm prontos.

Clique em **Deploy** para aplicar. No log deve aparecer `👑 Proprietário criado`.

## 6. Ligar o domínio

1. No serviço: **Settings → Networking → Custom Domain** e digite `www.clube89.com.br`. O Railway mostra um registro **CNAME**.
2. No Registro.br: **Domínio → Editar zona (DNS)** → novo registro tipo **CNAME**, nome `www`, valor = o endereço que o Railway mostrou.
3. Em alguns minutos (até algumas horas) o site abre com cadeado em `https://www.clube89.com.br`.

O Registro.br não aceita CNAME no domínio sem `www`. Para `clube89.com.br` também abrir, a forma mais simples é passar o DNS para o Cloudflare (grátis) e cadastrar o domínio sem `www` no Railway também.

## 7. Primeiro acesso

1. Entre no site com `OWNER_EMAIL` e `OWNER_PASSWORD`.
2. Apague a variável `OWNER_PASSWORD` no Railway. A conta continua, a variável só servia para criá-la. Ela também nunca transforma uma conta já cadastrada em proprietário.

## Atualizações e cuidados

- Cada mudança que entra na branch `main` do GitHub vai para o ar sozinha.
- Para restaurar um backup: volume → **Backups** → escolha a data → **Restore**. O serviço reinicia com o banco daquele dia.
- **Nunca** rode `npm run db:seed` em produção: ele apaga o banco (em produção ele se recusa a rodar).

## Sem Railway (qualquer servidor com Docker)

```bash
cp back_end/.env.example back_end/.env   # preencha as variáveis acima
docker compose up -d --build             # site e API em http://servidor:3333
```
