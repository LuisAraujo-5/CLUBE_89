"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNewCourse = createNewCourse;
exports.createNewModule = createNewModule;
exports.createNewLesson = createNewLesson;
exports.grantCourtesyAccess = grantCourtesyAccess;
exports.generateSalesReport = generateSalesReport;
const prisma_1 = require("../lib/prisma");
function extractYouTubeVideoId(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : url;
}
async function createNewCourse(data) {
    if (!data.title) {
        throw new Error('Título do curso é obrigatório');
    }
    return prisma_1.prisma.course.create({
        data: {
            title: data.title,
            description: data.description || '',
            price: Number(data.price) || 0,
            coverUrl: data.coverUrl || 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
            isFree: Boolean(data.isFree),
        },
    });
}
async function createNewModule(courseId, title) {
    if (!courseId || !title) {
        throw new Error('courseId e title são obrigatórios');
    }
    return prisma_1.prisma.module.create({
        data: { courseId, title },
    });
}
async function createNewLesson(moduleId, title, youtubeUrl, duration) {
    if (!moduleId || !title || !youtubeUrl) {
        throw new Error('moduleId, title e youtubeUrl são obrigatórios');
    }
    const youtubeVideoId = extractYouTubeVideoId(youtubeUrl);
    return prisma_1.prisma.lesson.create({
        data: {
            moduleId,
            title,
            youtubeUrl,
            youtubeVideoId,
            duration: duration || '15 min',
        },
    });
}
async function grantCourtesyAccess(userEmail, courseId) {
    if (!userEmail || !courseId) {
        throw new Error('E-mail do aluno e courseId são obrigatórios');
    }
    const user = await prisma_1.prisma.user.findUnique({ where: { email: userEmail } });
    if (!user) {
        throw new Error('Usuário não encontrado');
    }
    const access = await prisma_1.prisma.courseAccess.upsert({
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
async function generateSalesReport() {
    const purchases = await prisma_1.prisma.purchase.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            user: { select: { name: true, email: true } },
            course: { select: { title: true } },
        },
    });
    const totalSales = purchases.filter((p) => p.status === 'APPROVED').length;
    const totalRevenue = purchases
        .filter((p) => p.status === 'APPROVED')
        .reduce((acc, p) => acc + p.amount, 0);
    const courtesyCount = await prisma_1.prisma.courseAccess.count({
        where: { accessType: 'COURTESY' },
    });
    return {
        totalSales,
        totalRevenue,
        courtesyCount,
        transactions: purchases,
    };
}
