import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { router } from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3333;

// No Railway a API fica atrás de um proxy: sem isso todo mundo teria o mesmo IP para o limite de tentativas.
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Cabeçalhos básicos de proteção (o Referrer-Policy mantém a origem para o player do YouTube funcionar).
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (process.env.NODE_ENV === 'production') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
});

// CORS_ORIGIN aceita uma lista separada por vírgula (ex.: https://clube89.com.br). Vazio libera tudo (desenvolvimento).
const allowedOrigins = (process.env.CORS_ORIGIN || '').split(',').map((o) => o.trim()).filter(Boolean);
app.use(cors(allowedOrigins.length ? { origin: allowedOrigins } : undefined));
app.use(express.json());

// Limita tentativas de login, cadastro e senha por IP para dificultar adivinhar senhas.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  // Só conta tentativas que deram erro: alunos usando o mesmo Wi-Fi da academia não se bloqueiam.
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Muitas tentativas. Aguarde alguns minutos e tente de novo.' },
});
// "Esqueci a senha" sempre responde com sucesso (para não revelar quem tem conta), então o limite acima
// nunca contaria esses pedidos. Este conta todos, para ninguém usar o site para disparar e-mails em massa.
const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Muitos pedidos de nova senha. Aguarde alguns minutos e tente de novo.' },
});
app.use('/api/auth/forgot-password', forgotPasswordLimiter);
app.use(
  ['/api/auth/login', '/api/auth/register', '/api/auth/forgot-password', '/api/auth/reset-password', '/api/auth/change-password'],
  authLimiter
);

app.use('/api', router);
app.use('/api', (_req, res) => res.status(404).json({ error: 'Rota não encontrada' }));

// Em produção a API também entrega o site (build do front_end), tudo no mesmo domínio.
const staticDir = path.resolve(process.env.STATIC_DIR || path.join(__dirname, '..', 'public'));
if (fs.existsSync(path.join(staticDir, 'index.html'))) {
  app.use(express.static(staticDir));
  app.get('/{*splat}', (_req, res) => res.sendFile(path.join(staticDir, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`🚀 CLUBE 89 LMS API Server running on port ${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
});
