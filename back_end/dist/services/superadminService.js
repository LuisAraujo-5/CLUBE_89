"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsers = getAllUsers;
exports.updateUserRole = updateUserRole;
exports.deleteUserAccount = deleteUserAccount;
exports.getAllPayments = getAllPayments;
exports.updatePaymentStatus = updatePaymentStatus;
exports.deleteCourse = deleteCourse;
exports.deleteModule = deleteModule;
exports.deleteLesson = deleteLesson;
const prisma_1 = require("../lib/prisma");
// --- GESTÃO DE USUÁRIOS ---
async function getAllUsers() {
    const users = await prisma_1.prisma.user.findMany({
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
    return users.map((user) => ({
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
async function updateUserRole(userId, newRole) {
    if (!userId || !newRole) {
        throw new Error('userId e newRole são obrigatórios');
    }
    return prisma_1.prisma.user.update({
        where: { id: userId },
        data: { role: newRole },
        select: { id: true, name: true, email: true, role: true },
    });
}
async function deleteUserAccount(userId) {
    if (!userId) {
        throw new Error('userId é obrigatório');
    }
    return prisma_1.prisma.user.delete({
        where: { id: userId },
    });
}
// --- GESTÃO DE PAGAMENTOS STONE ---
async function getAllPayments() {
    const purchases = await prisma_1.prisma.purchase.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            user: { select: { id: true, name: true, email: true } },
            course: { select: { id: true, title: true } },
        },
    });
    const totalRevenue = purchases
        .filter((p) => p.status === 'APPROVED')
        .reduce((acc, p) => acc + p.amount, 0);
    return {
        totalRevenue,
        totalTransactions: purchases.length,
        approvedTransactions: purchases.filter((p) => p.status === 'APPROVED').length,
        pendingTransactions: purchases.filter((p) => p.status === 'PENDING').length,
        purchases,
    };
}
async function updatePaymentStatus(purchaseId, status) {
    if (!purchaseId || !status) {
        throw new Error('purchaseId e status são obrigatórios');
    }
    const purchase = await prisma_1.prisma.purchase.findUnique({ where: { id: purchaseId } });
    if (!purchase) {
        throw new Error('Transação de pagamento não encontrada');
    }
    const updatedPurchase = await prisma_1.prisma.purchase.update({
        where: { id: purchaseId },
        data: { status },
    });
    // Atualiza acesso ao curso no SQLite com base no novo status
    if (status === 'APPROVED') {
        await prisma_1.prisma.courseAccess.upsert({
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
    }
    else if (status === 'CANCELLED' || status === 'REFUNDED') {
        await prisma_1.prisma.courseAccess.deleteMany({
            where: {
                userId: purchase.userId,
                courseId: purchase.courseId,
            },
        });
    }
    return updatedPurchase;
}
// --- GESTÃO COMPLETA DE CURSOS (CRUD SUPERADMIN) ---
async function deleteCourse(courseId) {
    return prisma_1.prisma.course.delete({ where: { id: courseId } });
}
async function deleteModule(moduleId) {
    return prisma_1.prisma.module.delete({ where: { id: moduleId } });
}
async function deleteLesson(lessonId) {
    return prisma_1.prisma.lesson.delete({ where: { id: lessonId } });
}
