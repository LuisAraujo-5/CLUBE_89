import { Router } from 'express';
import { prisma } from './lib/prisma';
import * as authController from './controllers/authController';
import * as courseController from './controllers/courseController';
import * as playerController from './controllers/playerController';
import * as stoneCheckoutController from './controllers/stoneCheckoutController';
import * as adminController from './controllers/adminController';
import * as superadminController from './controllers/superadminController';

export const router = Router();

// Health Check
router.get('/health', async (_req, res) => {
  try {
    const userCount = await prisma.user.count();
    const courseCount = await prisma.course.count();
    res.json({
      status: 'healthy',
      system: 'CLUBE 89 LMS API',
      database: 'SQLite (Prisma)',
      totalUsers: userCount,
      totalCourses: courseCount,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ status: 'unhealthy', error: String(error) });
  }
});

// Autenticação & Sessões
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/auth/me', authController.getMe);

// Cursos & Vitrine (Área do Aluno)
router.get('/courses', courseController.getCourses);
router.get('/my-courses', courseController.getMyCourses);
router.get('/courses/:id', courseController.getCourseDetails);

// Player & Progresso de Aulas
router.post('/lessons/progress', playerController.toggleLessonProgress);

// Checkout & Webhook Stone (Adquirente Oficial)
router.post('/checkout/pay', stoneCheckoutController.createCheckout);
router.post('/webhooks/stone', stoneCheckoutController.handleStoneWebhook);

// Área Administrativa (Gestão Admin)
router.post('/admin/courses', adminController.createCourse);
router.post('/admin/modules', adminController.createModule);
router.post('/admin/lessons', adminController.createLesson);
router.post('/admin/courtesy', adminController.grantCourtesy);
router.get('/admin/sales-report', adminController.getSalesReport);
router.post('/admin/students', adminController.createStudent);


// Painel Superadmin (Gestão Total de Usuários, Pagamentos e Cursos)
router.get('/superadmin/users', superadminController.getUsers);
router.patch('/superadmin/users/role', superadminController.updateUserRole);
router.delete('/superadmin/users/:id', superadminController.deleteUser);

router.get('/superadmin/payments', superadminController.getPayments);
router.patch('/superadmin/payments/status', superadminController.updatePaymentStatus);

router.delete('/superadmin/courses/:id', superadminController.deleteCourse);
router.delete('/superadmin/modules/:id', superadminController.deleteModule);
router.delete('/superadmin/lessons/:id', superadminController.deleteLesson);

// Chamada de Presença pelo Personal / Admin
router.post('/admin/attendance', superadminController.markStudentAttendance);

// Métricas de Engajamento & Combate ao Churn
router.get('/superadmin/engagement', superadminController.getEngagementMetrics);
router.get('/superadmin/at-risk-students', superadminController.getAtRiskStudents);



