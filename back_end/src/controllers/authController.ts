import { Request, Response } from 'express';
import * as authService from '../services/authService';
import * as passwordService from '../services/passwordService';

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
    const { name, email, password, acceptedTerms } = req.body;
    const deviceInfo = req.headers['user-agent'] as string;
    const result = await authService.registerUser(name, email, password, acceptedTerms, deviceInfo);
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

export async function acceptTerms(req: Request, res: Response) {
  try {
    await authService.acceptTerms(req.user!.id);
    return res.json({ message: 'Termos aceitos' });
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao registrar o aceite' });
  }
}

export async function forgotPassword(req: Request, res: Response) {
  try {
    await passwordService.requestPasswordReset(req.body?.email);
    return res.json({ message: 'Se o e-mail estiver cadastrado, enviaremos um link para criar uma nova senha.' });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao solicitar nova senha' });
  }
}

export async function resetPassword(req: Request, res: Response) {
  try {
    const { token, password } = req.body;
    await passwordService.resetPassword(token, password);
    return res.json({ message: 'Senha alterada. Entre com a nova senha.' });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao redefinir senha' });
  }
}

export async function changePassword(req: Request, res: Response) {
  try {
    const { currentPassword, newPassword } = req.body;
    await passwordService.changePassword(req.user!.id, req.token!, currentPassword, newPassword);
    return res.json({ message: 'Senha alterada com sucesso' });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao trocar senha' });
  }
}

export async function generateResetLink(req: Request, res: Response) {
  try {
    const result = await passwordService.generateResetLinkForUser(req.params.id as string);
    return res.json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao gerar link' });
  }
}
