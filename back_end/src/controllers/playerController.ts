import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export async function toggleLessonProgress(req: Request, res: Response) {
  try {
    const { userId, lessonId } = req.body;
    if (!userId || !lessonId) {
      return res.status(400).json({ error: 'userId e lessonId são obrigatórios' });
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
