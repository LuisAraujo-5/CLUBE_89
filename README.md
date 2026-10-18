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

## Produção

- Defina `CORS_ORIGIN` com o domínio do site e `VITE_API_URL` (build do front) com o endereço da API.
- Não rode `db:seed` em produção: ele apaga o banco.
