import express from 'express';
import cors from 'cors';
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

app.listen(PORT, () => {
  console.log(`🚀 CLUBE 89 LMS API Server running on port ${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
});
