"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchVitrineCourses = fetchVitrineCourses;
exports.fetchUserCourses = fetchUserCourses;
exports.fetchCourseById = fetchCourseById;
const prisma_1 = require("../lib/prisma");
async function fetchVitrineCourses(userId) {
    const courses = await prisma_1.prisma.course.findMany({
        orderBy: { order: 'asc' },
        include: {
            modules: {
                include: {
                    lessons: true,
                },
            },
        },
    });
    let userAccessSet = new Set();
    if (userId) {
        const accesses = await prisma_1.prisma.courseAccess.findMany({
            where: { userId },
            select: { courseId: true },
        });
        userAccessSet = new Set(accesses.map((a) => a.courseId));
    }
    return courses.map((course) => {
        const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
        return {
            id: course.id,
            title: course.title,
            description: course.description,
            price: course.price,
            coverUrl: course.coverUrl,
            isFree: course.isFree,
            totalLessons,
            hasAccess: course.isFree || userAccessSet.has(course.id),
        };
    });
}
async function fetchUserCourses(userId) {
    if (!userId) {
        throw new Error('userId é obrigatório');
    }
    const accesses = await prisma_1.prisma.courseAccess.findMany({
        where: { userId },
        include: {
            course: {
                include: {
                    modules: {
                        include: {
                            lessons: true,
                        },
                    },
                },
            },
        },
    });
    const userProgresses = await prisma_1.prisma.progress.findMany({
        where: { userId, completed: true },
        select: { lessonId: true },
    });
    const completedLessonIds = new Set(userProgresses.map((p) => p.lessonId));
    return accesses.map((access) => {
        const course = access.course;
        const allLessons = course.modules.flatMap((m) => m.lessons);
        const totalLessons = allLessons.length;
        const completedCount = allLessons.filter((l) => completedLessonIds.has(l.id)).length;
        const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
        return {
            id: course.id,
            title: course.title,
            description: course.description,
            coverUrl: course.coverUrl,
            accessType: access.accessType,
            grantedAt: access.grantedAt,
            totalLessons,
            completedLessons: completedCount,
            progressPercent,
        };
    });
}
async function fetchCourseById(courseId, userId) {
    const course = await prisma_1.prisma.course.findUnique({
        where: { id: courseId },
        include: {
            modules: {
                orderBy: { order: 'asc' },
                include: {
                    lessons: {
                        orderBy: { order: 'asc' },
                    },
                },
            },
        },
    });
    if (!course) {
        throw new Error('Curso não encontrado');
    }
    let hasAccess = course.isFree;
    if (userId) {
        const access = await prisma_1.prisma.courseAccess.findUnique({
            where: {
                userId_courseId: { userId, courseId },
            },
        });
        if (access)
            hasAccess = true;
    }
    let completedLessonIds = new Set();
    if (userId) {
        const progresses = await prisma_1.prisma.progress.findMany({
            where: { userId, completed: true },
            select: { lessonId: true },
        });
        completedLessonIds = new Set(progresses.map((p) => p.lessonId));
    }
    const modulesWithProgress = course.modules.map((module) => ({
        id: module.id,
        title: module.title,
        order: module.order,
        lessons: module.lessons.map((lesson) => ({
            id: lesson.id,
            title: lesson.title,
            youtubeUrl: lesson.youtubeUrl,
            youtubeVideoId: lesson.youtubeVideoId,
            duration: lesson.duration,
            order: lesson.order,
            completed: completedLessonIds.has(lesson.id),
        })),
    }));
    return {
        id: course.id,
        title: course.title,
        description: course.description,
        price: course.price,
        coverUrl: course.coverUrl,
        isFree: course.isFree,
        hasAccess,
        modules: modulesWithProgress,
    };
}
