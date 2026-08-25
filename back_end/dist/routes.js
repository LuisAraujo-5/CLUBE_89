"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const prisma_1 = require("./lib/prisma");
const authController = __importStar(require("./controllers/authController"));
const courseController = __importStar(require("./controllers/courseController"));
const playerController = __importStar(require("./controllers/playerController"));
const stoneCheckoutController = __importStar(require("./controllers/stoneCheckoutController"));
const adminController = __importStar(require("./controllers/adminController"));
const superadminController = __importStar(require("./controllers/superadminController"));
exports.router = (0, express_1.Router)();
// Health Check
exports.router.get('/health', async (_req, res) => {
    try {
        const userCount = await prisma_1.prisma.user.count();
        const courseCount = await prisma_1.prisma.course.count();
        res.json({
            status: 'healthy',
            system: 'CLUBE 89 LMS API',
            database: 'SQLite (Prisma)',
            totalUsers: userCount,
            totalCourses: courseCount,
            timestamp: new Date().toISOString(),
        });
    }
    catch (error) {
        res.status(500).json({ status: 'unhealthy', error: String(error) });
    }
});
// Autenticação & Sessões
exports.router.post('/auth/register', authController.register);
exports.router.post('/auth/login', authController.login);
exports.router.get('/auth/me', authController.getMe);
// Cursos & Vitrine (Área do Aluno)
exports.router.get('/courses', courseController.getCourses);
exports.router.get('/my-courses', courseController.getMyCourses);
exports.router.get('/courses/:id', courseController.getCourseDetails);
// Player & Progresso de Aulas
exports.router.post('/lessons/progress', playerController.toggleLessonProgress);
// Checkout & Webhook Stone (Adquirente Oficial)
exports.router.post('/checkout/pay', stoneCheckoutController.createCheckout);
exports.router.post('/webhooks/stone', stoneCheckoutController.handleStoneWebhook);
// Área Administrativa (Gestão Admin)
exports.router.post('/admin/courses', adminController.createCourse);
exports.router.post('/admin/modules', adminController.createModule);
exports.router.post('/admin/lessons', adminController.createLesson);
exports.router.post('/admin/courtesy', adminController.grantCourtesy);
exports.router.get('/admin/sales-report', adminController.getSalesReport);
// Painel Superadmin (Gestão Total de Usuários, Pagamentos e Cursos)
exports.router.get('/superadmin/users', superadminController.getUsers);
exports.router.patch('/superadmin/users/role', superadminController.updateUserRole);
exports.router.delete('/superadmin/users/:id', superadminController.deleteUser);
exports.router.get('/superadmin/payments', superadminController.getPayments);
exports.router.patch('/superadmin/payments/status', superadminController.updatePaymentStatus);
exports.router.delete('/superadmin/courses/:id', superadminController.deleteCourse);
exports.router.delete('/superadmin/modules/:id', superadminController.deleteModule);
exports.router.delete('/superadmin/lessons/:id', superadminController.deleteLesson);
