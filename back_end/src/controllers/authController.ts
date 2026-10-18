import { Request, Response } from 'express';
import * as authService from '../services/authService';

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const deviceInfo = req.headers['user-agent'] as string;
    const result = await authService.loginUser(email, password, deviceInfo);
    return res.json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao realizar login' });
  }
}

export async function register(req: Request, res: Response) {
  try {
    const { name, email, password } = req.body;
    const deviceInfo = req.headers['user-agent'] as string;
    const result = await authService.registerUser(name, email, password, deviceInfo);
    return res.status(201).json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao cadastrar usuário' });
  }
}

export async function getMe(req: Request, res: Response) {
  if (!req.user) {
    return res.status(401).json({ error: 'Sessão inválida ou expirada por novo login em outro dispositivo' });
  }
  return res.json({ user: req.user });
}

export async function logout(req: Request, res: Response) {
  try {
    if (req.token) {
      await authService.logoutSession(req.token);
    }
    return res.json({ message: 'Sessão encerrada' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao sair' });
  }
}
