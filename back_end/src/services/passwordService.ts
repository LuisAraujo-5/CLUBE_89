import crypto from 'crypto';
import { prisma } from '../lib/prisma';
import { sendMail } from '../lib/mailer';
import { hashPassword, verifyPassword } from '../lib/password';

const RESET_TTL_MS = 60 * 60 * 1000; // 1 hora
const RESEND_COOLDOWN_MS = 60 * 1000; // evita disparar vários e-mails seguidos

function hashToken(token: string) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function validateNewPassword(password: string) {
  if (!password || password.length < 6) {
    throw new Error('A nova senha deve ter pelo menos 6 caracteres');
  }
}

function buildResetLink(token: string) {
  const appUrl = (process.env.APP_URL || 'http://localhost:5173').replace(/\/+$/, '');
  return `${appUrl}/?reset=${token}`;
}

async function createResetLink(userId: string) {
  const token = crypto.randomBytes(32).toString('hex');
  await prisma.passwordReset.create({
    data: {
      userId,
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + RESET_TTL_MS),
    },
  });
  return buildResetLink(token);
}

// Sempre termina sem erro para não revelar quais e-mails têm conta.
export async function requestPasswordReset(email: string) {
  if (!email) throw new Error('Informe o e-mail');

  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user) return;

  const recent = await prisma.passwordReset.findFirst({
    where: { userId: user.id, createdAt: { gt: new Date(Date.now() - RESEND_COOLDOWN_MS) } },
  });
  if (recent) return;

  const link = await createResetLink(user.id);
  await sendMail(
    user.email,
    'CLUBE 89 - Redefinir sua senha',
    `Olá, ${user.name}!\n\n` +
      `Recebemos um pedido para redefinir a senha da sua conta no CLUBE 89.\n` +
      `Clique no link abaixo para criar uma nova senha (válido por 1 hora):\n\n${link}\n\n` +
      `Se não foi você, ignore este e-mail. Sua senha continua a mesma.`
  );
}

// Usado pelo proprietário para enviar o link ao aluno (ex.: pelo WhatsApp).
export async function generateResetLinkForUser(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error('Usuário não encontrado');
  return { link: await createResetLink(user.id), expiresInMinutes: RESET_TTL_MS / 60000 };
}

export async function resetPassword(token: string, newPassword: string) {
  validateNewPassword(newPassword);
  if (!token) throw new Error('Link inválido');

  const reset = await prisma.passwordReset.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!reset || reset.usedAt || reset.expiresAt < new Date()) {
    throw new Error('Link inválido ou expirado. Peça um novo link.');
  }

  await prisma.$transaction([
    prisma.user.update({ where: { id: reset.userId }, data: { password: hashPassword(newPassword) } }),
    // Invalida este e qualquer outro link pendente do usuário
    prisma.passwordReset.updateMany({ where: { userId: reset.userId, usedAt: null }, data: { usedAt: new Date() } }),
    // Derruba todas as sessões: quem estava logado com a senha antiga precisa entrar de novo
    prisma.session.updateMany({ where: { userId: reset.userId, isActive: true }, data: { isActive: false } }),
  ]);
}

export async function changePassword(userId: string, currentToken: string, currentPassword: string, newPassword: string) {
  validateNewPassword(newPassword);

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !currentPassword || !verifyPassword(currentPassword, user.password)) {
    throw new Error('Senha atual incorreta');
  }

  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { password: hashPassword(newPassword) } }),
    prisma.passwordReset.updateMany({ where: { userId, usedAt: null }, data: { usedAt: new Date() } }),
    // Mantém só a sessão atual
    prisma.session.updateMany({
      where: { userId, isActive: true, token: { not: currentToken } },
      data: { isActive: false },
    }),
  ]);
}
