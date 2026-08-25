import { Request, Response } from 'express';
import * as stoneCheckoutService from '../services/stoneCheckoutService';

export async function createCheckout(req: Request, res: Response) {
  try {
    const { userId, courseId, paymentMethod } = req.body;
    const result = await stoneCheckoutService.processCheckoutInitiation(userId, courseId, paymentMethod);
    return res.status(201).json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao gerar checkout Stone' });
  }
}

export async function handleStoneWebhook(req: Request, res: Response) {
  try {
    const { stoneTransactionId, event, status } = req.body;
    const result = await stoneCheckoutService.processStoneWebhook(stoneTransactionId, event, status);
    return res.json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao processar Webhook Stone' });
  }
}
