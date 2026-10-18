import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { router } from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3333;

// CORS_ORIGIN aceita uma lista separada por vírgula (ex.: https://clube89.com.br). Vazio libera tudo (desenvolvimento).
const allowedOrigins = (process.env.CORS_ORIGIN || '').split(',').map((o) => o.trim()).filter(Boolean);
app.use(cors(allowedOrigins.length ? { origin: allowedOrigins } : undefined));
app.use(express.json());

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
