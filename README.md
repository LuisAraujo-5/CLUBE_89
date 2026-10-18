# CLUBE 89

Plataforma de cursos em vídeo da academia CLUBE 89: vitrine de cursos, área do aluno com player do YouTube, venda via PIX, painel do personal e painel do proprietário.

## Rodar localmente

```bash
# API
cd back_end
cp .env.example .env        # preencha PIX_KEY para testar a venda
npm install
npx prisma db push
npm run db:seed             # cria contas de teste (APAGA todos os dados)
npm run dev                 # http://localhost:3333/api/health

# Site
cd ../front_end
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```

## Como a venda funciona hoje

1. O aluno cria a conta no site e clica em comprar.
2. O site gera um PIX Copia e Cola com o valor do curso para a chave `PIX_KEY`, com uma referência (ex.: `C89A1B2C3D4E5F6`).
3. O proprietário confere o pagamento no banco e aprova a transação em **Painel do proprietário → Pagamentos**. O curso é liberado na hora.

A confirmação automática (webhook) só é aceita com o cabeçalho `x-webhook-secret` igual a `STONE_WEBHOOK_SECRET`.

## Senha esquecida

- Na tela de login, **Esqueci minha senha** envia um link (válido por 1 hora, uso único) para o e-mail do aluno. Configure `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` e `SMTP_FROM`; sem SMTP o link aparece só no log da API.
- O proprietário também pode gerar o link em **Painel do proprietário → Usuários → Nova senha** e mandar pelo WhatsApp.
- Logado, o aluno troca a senha pelo ícone de chave no topo do site.

## Produção

- Defina `APP_URL` e `CORS_ORIGIN` com o domínio do site e `VITE_API_URL` (build do front) com o endereço da API.
- Não rode `db:seed` em produção: ele apaga o banco.
