"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggleLessonProgress = toggleLessonProgress;
const prisma_1 = require("../lib/prisma");
async function toggleLessonProgress(req, res) {
    try {
        const { userId, lessonId } = req.body;
        if (!userId || !lessonId) {
            return res.status(400).json({ error: 'userId e lessonId são obrigatórios' });
        }
        const existing = await prisma_1.prisma.progress.findUnique({
            where: {
                userId_lessonId: { userId, lessonId },
            },
        });
        if (existing) {
            const updated = await prisma_1.prisma.progress.update({
                where: { id: existing.id },
                data: { completed: !existing.completed },
            });
            return res.json(updated);
        }
        else {
            const created = await prisma_1.prisma.progress.create({
                data: {
                    userId,
                    lessonId,
                    completed: true,
                },
            });
            return res.status(201).json(created);
        }
    }
    catch (error) {
        return res.status(500).json({ error: error.message || 'Erro ao atualizar progresso da aula' });
    }
}
