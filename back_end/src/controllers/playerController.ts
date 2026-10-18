import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export async function toggleLessonProgress(req: Request, res: Response) {
  try {
    const userId = req.user!.id;
    const { lessonId } = req.body;
    if (!lessonId) {
      return res.status(400).json({ error: 'lessonId é obrigatório' });
    }

    // Só pode marcar progresso em aulas de cursos que o aluno pode assistir
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { module: { include: { course: true } } },
    });
    if (!lesson) {
      return res.status(404).json({ error: 'Aula não encontrada' });
    }
    if (!lesson.module.course.isFree) {
      const access = await prisma.courseAccess.findUnique({
        where: { userId_courseId: { userId, courseId: lesson.module.courseId } },
      });
      if (!access) {
        return res.status(403).json({ error: 'Você não possui acesso a este curso' });
      }
    }

    const existing = await prisma.progress.findUnique({
      where: {
        userId_lessonId: { userId, lessonId },
      },
    });

    if (existing) {
      const updated = await prisma.progress.update({
        where: { id: existing.id },
        data: { completed: !existing.completed },
      });
      return res.json(updated);
    } else {
      const created = await prisma.progress.create({
        data: {
          userId,
          lessonId,
          completed: true,
        },
      });
      return res.status(201).json(created);
    }
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao atualizar progresso da aula' });
  }
}
