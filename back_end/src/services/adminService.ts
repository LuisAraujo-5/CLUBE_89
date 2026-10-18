import { prisma } from '../lib/prisma';
import { hashPassword } from '../lib/password';

function extractYouTubeVideoId(url: string): string {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : url;
}

export async function createNewCourse(data: { title: string; description?: string; price?: number; coverUrl?: string; isFree?: boolean }) {
  if (!data.title) {
    throw new Error('Título do curso é obrigatório');
  }

  return prisma.course.create({
    data: {
      title: data.title,
      description: data.description || '',
      price: Number(data.price) || 0,
      coverUrl: data.coverUrl || 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      isFree: Boolean(data.isFree),
    },
  });
}

export async function createNewModule(courseId: string, title: string) {
  if (!courseId || !title) {
    throw new Error('courseId e title são obrigatórios');
  }

  return prisma.module.create({
    data: { courseId, title },
  });
}

export async function createNewLesson(moduleId: string, title: string, youtubeUrl: string, duration?: string) {
  if (!moduleId || !title || !youtubeUrl) {
    throw new Error('moduleId, title e youtubeUrl são obrigatórios');
  }

  const youtubeVideoId = extractYouTubeVideoId(youtubeUrl);

  return prisma.lesson.create({
    data: {
      moduleId,
      title,
      youtubeUrl,
      youtubeVideoId,
      duration: duration || '15 min',
    },
  });
}

export async function grantCourtesyAccess(userEmail: string, courseId: string) {
  if (!userEmail || !courseId) {
    throw new Error('E-mail do aluno e courseId são obrigatórios');
  }

  const user = await prisma.user.findUnique({ where: { email: userEmail.trim().toLowerCase() } });
  if (!user) {
    throw new Error('Usuário não encontrado');
  }

  const access = await prisma.courseAccess.upsert({
    where: {
      userId_courseId: {
        userId: user.id,
        courseId,
      },
    },
    create: {
      userId: user.id,
      courseId,
      accessType: 'COURTESY',
    },
    update: {
      accessType: 'COURTESY',
    },
  });

  return { message: 'Cortesia concedida com sucesso', access };
}

export async function generateSalesReport() {
  const purchases = await prisma.purchase.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { name: true, email: true } },
      course: { select: { title: true } },
    },
  });

  const totalSales = purchases.filter((p: any) => p.status === 'APPROVED').length;
  const totalRevenue = purchases
    .filter((p: any) => p.status === 'APPROVED')
    .reduce((acc: number, p: any) => acc + p.amount, 0);

  const courtesyCount = await prisma.courseAccess.count({
    where: { accessType: 'COURTESY' },
  });

  return {
    totalSales,
    totalRevenue,
    courtesyCount,
    transactions: purchases,
  };
}

export async function createStudentByAdmin(name: string, email: string, password?: string) {
  if (!name || !email) {
    throw new Error('Nome e e-mail são obrigatórios');
  }
  if (!password || password.length < 6) {
    throw new Error('Defina uma senha inicial com pelo menos 6 caracteres');
  }

  email = email.trim().toLowerCase();
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error('Já existe um usuário cadastrado com este e-mail');
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashPassword(password),
      role: 'ALUNO',
    },
  });

  await prisma.userActivity.create({
    data: {
      userId: user.id,
      lastLoginAt: new Date(),
      currentStreak: 0,
      longestStreak: 0,
      totalLogins: 0,
    },
  });

  const { password: _password, ...safeUser } = user;
  return safeUser;
}

