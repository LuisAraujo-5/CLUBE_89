import { prisma } from '../lib/prisma';

// --- GESTÃO DE USUÁRIOS ---
export async function getAllUsers() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      _count: {
        select: {
          courseAccesses: true,
          purchases: true,
          sessions: true,
        },
      },
    },
  });

  return users.map((user: any) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    coursesOwned: user._count.courseAccesses,
    totalPurchases: user._count.purchases,
    activeSessions: user._count.sessions,
  }));
}

export async function updateUserRole(userId: string, newRole: 'ALUNO' | 'ADMIN' | 'SUPERADMIN') {
  if (!userId || !newRole) {
    throw new Error('userId e newRole são obrigatórios');
  }

  return prisma.user.update({
    where: { id: userId },
    data: { role: newRole },
    select: { id: true, name: true, email: true, role: true },
  });
}

export async function deleteUserAccount(userId: string) {
  if (!userId) {
    throw new Error('userId é obrigatório');
  }

  return prisma.user.delete({
    where: { id: userId },
  });
}

// --- GESTÃO DE PAGAMENTOS STONE ---
export async function getAllPayments() {
  const purchases = await prisma.purchase.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { id: true, name: true, email: true } },
      course: { select: { id: true, title: true } },
    },
  });

  const totalRevenue = purchases
    .filter((p: any) => p.status === 'APPROVED')
    .reduce((acc: number, p: any) => acc + p.amount, 0);

  return {
    totalRevenue,
    totalTransactions: purchases.length,
    approvedTransactions: purchases.filter((p: any) => p.status === 'APPROVED').length,
    pendingTransactions: purchases.filter((p: any) => p.status === 'PENDING').length,
    purchases,
  };
}

export async function updatePaymentStatus(purchaseId: string, status: 'APPROVED' | 'PENDING' | 'CANCELLED' | 'REFUNDED') {
  if (!purchaseId || !status) {
    throw new Error('purchaseId e status são obrigatórios');
  }

  const purchase = await prisma.purchase.findUnique({ where: { id: purchaseId } });
  if (!purchase) {
    throw new Error('Transação de pagamento não encontrada');
  }

  const updatedPurchase = await prisma.purchase.update({
    where: { id: purchaseId },
    data: { status },
  });

  // Atualiza acesso ao curso no SQLite com base no novo status
  if (status === 'APPROVED') {
    // Outras tentativas pendentes do mesmo curso (ex.: gerou PIX e depois pagou no cartão) saem da fila
    await prisma.purchase.updateMany({
      where: { userId: purchase.userId, courseId: purchase.courseId, status: 'PENDING', id: { not: purchase.id } },
      data: { status: 'CANCELLED' },
    });
    await prisma.courseAccess.upsert({
      where: {
        userId_courseId: {
          userId: purchase.userId,
          courseId: purchase.courseId,
        },
      },
      create: {
        userId: purchase.userId,
        courseId: purchase.courseId,
        accessType: 'PURCHASE',
      },
      update: {
        accessType: 'PURCHASE',
      },
    });
  } else if (status === 'CANCELLED' || status === 'REFUNDED') {
    await prisma.courseAccess.deleteMany({
      where: {
        userId: purchase.userId,
        courseId: purchase.courseId,
      },
    });
  }

  return updatedPurchase;
}

// --- GESTÃO COMPLETA DE CURSOS (CRUD SUPERADMIN) ---
export async function deleteCourse(courseId: string) {
  return prisma.course.delete({ where: { id: courseId } });
}

export async function deleteModule(moduleId: string) {
  return prisma.module.delete({ where: { id: moduleId } });
}

export async function deleteLesson(lessonId: string) {
  return prisma.lesson.delete({ where: { id: lessonId } });
}

// --- RELATÓRIOS & METRICAS ANTI-CHURN ---
export async function getStudentEngagementMetrics() {
  const users = await prisma.user.findMany({
    where: { role: 'ALUNO' },
    include: {
      userActivity: true,
      progresses: true,
    },
  });

  const now = new Date();

  let activeCount = 0; // Login nos últimos 3 dias
  let moderateCount = 0; // Login nos últimos 7 dias
  let atRiskCount = 0; // Sem login há 7-14 dias (Risco de Churn)
  let abandonedCount = 0; // Sem login há +14 dias

  users.forEach((user) => {
    const lastLogin = user.userActivity?.lastLoginAt;
    if (!lastLogin) {
      abandonedCount++;
      return;
    }

    const diffDays = Math.floor((now.getTime() - new Date(lastLogin).getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays <= 3) {
      activeCount++;
    } else if (diffDays <= 7) {
      moderateCount++;
    } else if (diffDays <= 14) {
      atRiskCount++;
    } else {
      abandonedCount++;
    }
  });

  return {
    totalStudents: users.length,
    activeCount,
    moderateCount,
    atRiskCount,
    abandonedCount,
  };
}

export async function getAtRiskStudents() {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const atRiskUsers = await prisma.user.findMany({
    where: {
      role: 'ALUNO',
      OR: [
        { userActivity: { lastLoginAt: { lte: sevenDaysAgo } } },
        { userActivity: null },
      ],
    },
    include: {
      userActivity: true,
      _count: {
        select: { progresses: true, courseAccesses: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return atRiskUsers.map((user) => {
    const lastLogin = user.userActivity?.lastLoginAt;
    const daysInactive = lastLogin
      ? Math.floor((now.getTime() - new Date(lastLogin).getTime()) / (1000 * 60 * 60 * 24))
      : 999;

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      lastLoginAt: lastLogin || null,
      daysInactive,
      streak: user.userActivity?.currentStreak || 0,
      coursesEnrolled: user._count.courseAccesses,
      lessonsCompleted: user._count.progresses,
      status: daysInactive > 14 ? 'ABANDONED' : 'AT_RISK',
    };
  });
}

// --- CHAMADA DE PRESENÇA PELO PERSONAL / ADMIN ---
export async function markStudentAttendance(userId: string, status: 'PRESENT' | 'ABSENT', createdById?: string) {
  if (!userId || !status) {
    throw new Error('userId e status são obrigatórios');
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new Error('Aluno não encontrado');
  }

  const now = new Date();

  // 1. Log de Presença do Personal
  const log = await prisma.teacherAttendanceLog.create({
    data: {
      userId,
      status,
      createdById: createdById || null,
      date: now,
    },
  });

  // 2. Atualização Automática no UserActivity do Aluno
  const existingActivity = await prisma.userActivity.findUnique({ where: { userId } });

  if (status === 'PRESENT') {
    if (!existingActivity) {
      await prisma.userActivity.create({
        data: {
          userId,
          lastLoginAt: now,
          currentStreak: 1,
          longestStreak: 1,
          totalLogins: 1,
        },
      });
    } else {
      const lastLogin = new Date(existingActivity.lastLoginAt);
      const diffDays = Math.floor((now.getTime() - lastLogin.getTime()) / (1000 * 60 * 60 * 24));

      let newStreak = existingActivity.currentStreak;
      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }

      const newLongest = Math.max(newStreak, existingActivity.longestStreak);

      await prisma.userActivity.update({
        where: { userId },
        data: {
          lastLoginAt: now,
          currentStreak: newStreak,
          longestStreak: newLongest,
          totalLogins: { increment: 1 },
        },
      });
    }
  } else if (status === 'ABSENT') {
    if (existingActivity) {
      await prisma.userActivity.update({
        where: { userId },
        data: {
          currentStreak: 0,
        },
      });
    }
  }

  return {
    success: true,
    message: status === 'PRESENT' ? 'Presença confirmada pelo Personal!' : 'Falta registrada',
    log,
  };
}


