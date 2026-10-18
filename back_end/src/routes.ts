import { Router } from 'express';
import { prisma } from './lib/prisma';
import * as authController from './controllers/authController';
import * as courseController from './controllers/courseController';
import * as playerController from './controllers/playerController';
import * as stoneCheckoutController from './controllers/stoneCheckoutController';
import * as adminController from './controllers/adminController';
import * as superadminController from './controllers/superadminController';
import { identifyUser, requireAuth, requireRole } from './middlewares/auth';

export const router = Router();

router.use(identifyUser);

const staffOnly = requireRole('ADMIN', 'SUPERADMIN');
const ownerOnly = requireRole('SUPERADMIN');

// Health Check
router.get('/health', async (_req, res) => {
  try {
    await prisma.user.count();
    res.json({
      status: 'healthy',
      system: 'CLUBE 89 LMS API',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'unhealthy' });
  }
});

// Autenticação & Sessões
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.get('/auth/me', authController.getMe);
router.post('/auth/logout', authController.logout);
router.post('/auth/forgot-password', authController.forgotPassword);
router.post('/auth/reset-password', authController.resetPassword);
router.post('/auth/change-password', requireAuth, authController.changePassword);
router.post('/auth/accept-terms', requireAuth, authController.acceptTerms);

// Cursos & Vitrine (Área do Aluno)
router.get('/courses', courseController.getCourses);
router.get('/my-courses', requireAuth, courseController.getMyCourses);
router.get('/courses/:id', courseController.getCourseDetails);

// Player & Progresso de Aulas
router.post('/lessons/progress', requireAuth, playerController.toggleLessonProgress);

// Checkout & Webhook Stone (Adquirente Oficial)
router.post('/checkout/pay', requireAuth, stoneCheckoutController.createCheckout);
router.post('/webhooks/stone', stoneCheckoutController.handleStoneWebhook);

// Área Administrativa (Gestão Admin)
router.post('/admin/courses', staffOnly, adminController.createCourse);
router.post('/admin/modules', staffOnly, adminController.createModule);
router.post('/admin/lessons', staffOnly, adminController.createLesson);
router.post('/admin/courtesy', staffOnly, adminController.grantCourtesy);
router.get('/admin/sales-report', staffOnly, adminController.getSalesReport);
router.post('/admin/students', staffOnly, adminController.createStudent);


// Painel Superadmin (Gestão Total de Usuários, Pagamentos e Cursos)
router.get('/superadmin/users', staffOnly, superadminController.getUsers);
router.patch('/superadmin/users/role', ownerOnly, superadminController.updateUserRole);
router.delete('/superadmin/users/:id', ownerOnly, superadminController.deleteUser);
router.post('/superadmin/users/:id/reset-link', ownerOnly, authController.generateResetLink);

router.get('/superadmin/payments', ownerOnly, superadminController.getPayments);
router.patch('/superadmin/payments/status', ownerOnly, superadminController.updatePaymentStatus);

router.delete('/superadmin/courses/:id', ownerOnly, superadminController.deleteCourse);
router.delete('/superadmin/modules/:id', ownerOnly, superadminController.deleteModule);
router.delete('/superadmin/lessons/:id', ownerOnly, superadminController.deleteLesson);

// Chamada de Presença pelo Personal / Admin
router.post('/admin/attendance', staffOnly, superadminController.markStudentAttendance);

// Métricas de Engajamento & Combate ao Churn (usadas também na tela "Meus Alunos" do personal)
router.get('/superadmin/engagement', staffOnly, superadminController.getEngagementMetrics);
router.get('/superadmin/at-risk-students', staffOnly, superadminController.getAtRiskStudents);
