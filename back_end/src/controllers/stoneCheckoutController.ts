import { Request, Response } from 'express';
import crypto from 'crypto';
import * as stoneCheckoutService from '../services/stoneCheckoutService';

export async function createCheckout(req: Request, res: Response) {
  try {
    const { courseId, paymentMethod } = req.body;
    const result = await stoneCheckoutService.processCheckoutInitiation(req.user!.id, courseId, paymentMethod);
    return res.status(201).json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao gerar pagamento' });
  }
}

function isValidWebhookSecret(received: string | undefined): boolean {
  const expected = process.env.STONE_WEBHOOK_SECRET;
  if (!expected || !received) return false;
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function handleStoneWebhook(req: Request, res: Response) {
  // Sem o segredo qualquer pessoa poderia "confirmar" um pagamento e liberar o curso
  if (!isValidWebhookSecret(req.headers['x-webhook-secret'] as string | undefined)) {
    return res.status(401).json({ error: 'Webhook não autorizado' });
  }
  try {
    const { stoneTransactionId, event, status } = req.body;
    const result = await stoneCheckoutService.processStoneWebhook(stoneTransactionId, event, status);
    return res.json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao processar Webhook Stone' });
  }
}
