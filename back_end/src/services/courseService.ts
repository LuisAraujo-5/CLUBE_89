import { prisma } from '../lib/prisma';

export async function fetchVitrineCourses(userId?: string) {
  const courses = await prisma.course.findMany({
    orderBy: { order: 'asc' },
    include: {
      modules: {
        include: {
          lessons: true,
        },
      },
    },
  });

  let userAccessSet = new Set<string>();
  if (userId) {
    const accesses = await prisma.courseAccess.findMany({
      where: { userId },
      select: { courseId: true },
    });
    userAccessSet = new Set(accesses.map((a: any) => a.courseId));
  }

  return courses.map((course: any) => {
    const totalLessons = course.modules.reduce((acc: number, m: any) => acc + m.lessons.length, 0);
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

export async function fetchUserCourses(userId: string) {
  if (!userId) {
    throw new Error('userId é obrigatório');
  }

  const accesses = await prisma.courseAccess.findMany({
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

  const userProgresses = await prisma.progress.findMany({
    where: { userId, completed: true },
    select: { lessonId: true },
  });
  const completedLessonIds = new Set(userProgresses.map((p: any) => p.lessonId));

  return accesses.map((access: any) => {
    const course = access.course;
    const allLessons = course.modules.flatMap((m: any) => m.lessons);
    const totalLessons = allLessons.length;
    const completedCount = allLessons.filter((l: any) => completedLessonIds.has(l.id)).length;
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

export async function fetchCourseById(courseId: string, userId?: string) {
  const course: any = await prisma.course.findUnique({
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
    const access = await prisma.courseAccess.findUnique({
      where: {
        userId_courseId: { userId, courseId },
      },
    });
    if (access) hasAccess = true;
  }

  let completedLessonIds = new Set<string>();
  if (userId) {
    const progresses = await prisma.progress.findMany({
      where: { userId, completed: true },
      select: { lessonId: true },
    });
    completedLessonIds = new Set(progresses.map((p: any) => p.lessonId));
  }

  const modulesWithProgress = course.modules.map((module: any) => ({
    id: module.id,
    title: module.title,
    order: module.order,
    lessons: module.lessons.map((lesson: any) => ({
      id: lesson.id,
      title: lesson.title,
      // Vídeos só são enviados para quem tem acesso ao curso
      youtubeUrl: hasAccess ? lesson.youtubeUrl : null,
      youtubeVideoId: hasAccess ? lesson.youtubeVideoId : null,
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
