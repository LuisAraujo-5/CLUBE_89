import { prisma } from '../lib/prisma';
import crypto from 'crypto';
import { hashPassword, isHashed, verifyPassword } from '../lib/password';
import { CURRENT_TERMS_VERSION, hasAcceptedCurrentTerms } from '../lib/terms';

async function updateActivityAndLog(userId: string, deviceInfo?: string, ipAddress?: string) {
  await prisma.accessLog.create({
    data: {
      userId,
      ipAddress: ipAddress || '127.0.0.1',
      userAgent: deviceInfo || 'Navegador Web',
    },
  });

  const existingActivity = await prisma.userActivity.findUnique({
    where: { userId },
  });

  const now = new Date();

  if (!existingActivity) {
    return prisma.userActivity.create({
      data: {
        userId,
        lastLoginAt: now,
        currentStreak: 1,
        longestStreak: 1,
        totalLogins: 1,
      },
    });
  }

  const lastLogin = new Date(existingActivity.lastLoginAt);
  const diffTime = Math.abs(now.getTime() - lastLogin.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  let newStreak = existingActivity.currentStreak;

  if (diffDays === 1) {
    newStreak += 1;
  } else if (diffDays > 1) {
    newStreak = 1;
  }

  const newLongest = Math.max(newStreak, existingActivity.longestStreak);

  return prisma.userActivity.update({
    where: { userId },
    data: {
      lastLoginAt: now,
      currentStreak: newStreak,
      longestStreak: newLongest,
      totalLogins: { increment: 1 },
    },
  });
}

export async function loginUser(email: string, password: string, deviceInfo?: string, ipAddress?: string) {
  if (!email || !password) {
    throw new Error('E-mail e senha são obrigatórios');
  }

  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user || !verifyPassword(password, user.password)) {
    throw new Error('Credenciais inválidas');
  }

  // Converte senhas antigas em texto puro para hash no primeiro login
  if (!isHashed(user.password)) {
    await prisma.user.update({ where: { id: user.id }, data: { password: hashPassword(password) } });
  }

  // REGRA ANTI-COMPARTILHAMENTO (#19): Invalida sessões ativas anteriores
  await prisma.session.updateMany({
    where: { userId: user.id, isActive: true },
    data: { isActive: false },
  });

  const token = crypto.randomBytes(32).toString('hex');
  await prisma.session.create({
    data: {
      userId: user.id,
      token,
      isActive: true,
      deviceInfo: deviceInfo || 'Desconhecido',
    },
  });

  const activity = await updateActivityAndLog(user.id, deviceInfo, ipAddress);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      termsAccepted: hasAcceptedCurrentTerms(user),
      activity: {
        currentStreak: activity.currentStreak,
        longestStreak: activity.longestStreak,
        totalLogins: activity.totalLogins,
      },
    },
  };
}

export async function registerUser(name: string, email: string, password: string, acceptedTerms: boolean, deviceInfo?: string) {
  if (!name || !email || !password) {
    throw new Error('Preencha todos os campos obrigatórios');
  }
  if (acceptedTerms !== true) {
    throw new Error('É preciso aceitar os Termos de Uso e a Política de Privacidade');
  }
  if (password.length < 6) {
    throw new Error('A senha deve ter pelo menos 6 caracteres');
  }
  email = email.trim().toLowerCase();

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error('E-mail já cadastrado');
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashPassword(password),
      role: 'ALUNO',
      termsAcceptedAt: new Date(),
      termsVersion: CURRENT_TERMS_VERSION,
    },
  });

  const token = crypto.randomBytes(32).toString('hex');
  await prisma.session.create({
    data: {
      userId: user.id,
      token,
      isActive: true,
      deviceInfo: deviceInfo || 'Desconhecido',
    },
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      termsAccepted: true,
    },
  };
}

// Aceite feito depois do cadastro: alunos criados pela academia e termos que mudaram de versão
export async function acceptTerms(userId: string) {
  await prisma.user.update({
    where: { id: userId },
    data: { termsAcceptedAt: new Date(), termsVersion: CURRENT_TERMS_VERSION },
  });
}

export async function getUserProfileByToken(token: string) {
  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!session || !session.isActive) {
    throw new Error('Sessão inválida ou expirada por novo login em outro dispositivo');
  }

  return {
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      role: session.user.role,
    },
  };
}

export async function logoutSession(token: string) {
  await prisma.session.updateMany({ where: { token }, data: { isActive: false } });
}
