import 'dotenv/config';
import { PrismaClient, Role, AccessType, PaymentStatus } from '@prisma/client';

import { hashPassword } from '../src/lib/password';

const prisma = new PrismaClient();
const seedPassword = hashPassword(process.env.SEED_PASSWORD || 'password123');

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('O seed APAGA o banco e não roda em produção. Para criar o proprietário use OWNER_EMAIL/OWNER_PASSWORD.');
  }
  console.log('🌱 Starting database seeding for CLUBE 89 LMS...');

  // Clear existing tables in correct order
  await prisma.progress.deleteMany();
  await prisma.purchase.deleteMany();
  await prisma.courseAccess.deleteMany();
  await prisma.session.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.course.deleteMany();
  await prisma.user.deleteMany();

  // Create Users
  const superAdminUser = await prisma.user.create({
    data: {
      name: 'Super Admin Clube 89',
      email: 'superadmin@clube89.com',
      password: seedPassword,
      role: Role.SUPERADMIN,
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      name: 'Administrador Clube 89',
      email: 'admin@clube89.com',
      password: seedPassword,
      role: Role.ADMIN,
    },
  });

  const alunoUser = await prisma.user.create({
    data: {
      name: 'Carlos Aluno',
      email: 'aluno@clube89.com',
      password: seedPassword,
      role: Role.ALUNO,
    },
  });

  // Create Course 1
  const course1 = await prisma.course.create({
    data: {
      title: 'Masterclass: Alta Performance & Nutrição 89',
      description: 'Aprenda os segredos da nutrição de alta performance, hipertrofia e mentalidade para alcançar resultados extraordinários.',
      price: 197.0,
      coverUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      isFree: false,
      order: 1,
    },
  });

  // Course 1 Modules & Lessons
  const module1_1 = await prisma.module.create({
    data: {
      courseId: course1.id,
      title: 'Módulo 1: Fundamentos da Nutrição Esportiva',
      order: 1,
    },
  });

  await prisma.lesson.createMany({
    data: [
      {
        moduleId: module1_1.id,
        title: 'Aula 1: Introdução aos Macronutrientes',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        youtubeVideoId: 'dQw4w9WgXcQ',
        duration: '15 min',
        order: 1,
      },
      {
        moduleId: module1_1.id,
        title: 'Aula 2: Cálculo de Balanço Calórico e Metabolismo',
        youtubeUrl: 'https://www.youtube.com/watch?v=L_LUpnjgPso',
        youtubeVideoId: 'L_LUpnjgPso',
        duration: '22 min',
        order: 2,
      },
    ],
  });

  const module1_2 = await prisma.module.create({
    data: {
      courseId: course1.id,
      title: 'Módulo 2: Suplementação e Recuperação',
      order: 2,
    },
  });

  await prisma.lesson.createMany({
    data: [
      {
        moduleId: module1_2.id,
        title: 'Aula 1: O Guia Definitivo da Creatina e Whey',
        youtubeUrl: 'https://www.youtube.com/watch?v=3JZ_D3ELwOQ',
        youtubeVideoId: '3JZ_D3ELwOQ',
        duration: '18 min',
        order: 1,
      },
    ],
  });

  // Create Course 2
  const course2 = await prisma.course.create({
    data: {
      title: 'Manual do Atleta: Protocolos Avançados de Treino',
      description: 'Técnicas avançadas de periodização, biomecânica e prevenção de lesões para treinamentos intensos.',
      price: 97.0,
      coverUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
      isFree: false,
      order: 2,
    },
  });

  const module2_1 = await prisma.module.create({
    data: {
      courseId: course2.id,
      title: 'Módulo 1: Biomecânica Aplicada',
      order: 1,
    },
  });

  await prisma.lesson.create({
    data: {
      moduleId: module2_1.id,
      title: 'Aula 1: Execução Perfeita nos Exercícios Compostos',
      youtubeUrl: 'https://www.youtube.com/watch?v=eBGIQ7ZuuiU',
      youtubeVideoId: 'eBGIQ7ZuuiU',
      duration: '25 min',
      order: 1,
    },
  });

  // Create Course 3 (Free)
  const course3 = await prisma.course.create({
    data: {
      title: 'Guia Gratuito: Primeiros Passos no CLUBE 89',
      description: 'Conteúdo 100% gratuito de introdução à plataforma e hábitos saudáveis para transformar sua rotina.',
      price: 0.0,
      coverUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
      isFree: true,
      order: 3,
    },
  });

  const module3_1 = await prisma.module.create({
    data: {
      courseId: course3.id,
      title: 'Módulo Único: Boas-Vindas',
      order: 1,
    },
  });

  await prisma.lesson.create({
    data: {
      moduleId: module3_1.id,
      title: 'Aula 1: Como aproveitar o CLUBE 89 ao máximo',
      youtubeUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      youtubeVideoId: 'ScMzIvxBSi4',
      duration: '10 min',
      order: 1,
    },
  });

  // Give Aluno access to Course 1 (Purchase) and Course 3 (Free Courtesy)
  await prisma.courseAccess.createMany({
    data: [
      {
        userId: alunoUser.id,
        courseId: course1.id,
        accessType: AccessType.PURCHASE,
      },
      {
        userId: alunoUser.id,
        courseId: course3.id,
        accessType: AccessType.COURTESY,
      },
    ],
  });

  // Create sample Purchase record for Course 1
  await prisma.purchase.create({
    data: {
      userId: alunoUser.id,
      courseId: course1.id,
      amount: 197.0,
      paymentMethod: 'PIX',
      status: PaymentStatus.APPROVED,
      stoneTransactionId: 'stone_tx_8901_test',
    },
  });

  console.log('✅ CLUBE 89 database seeding completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
