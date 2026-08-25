import { Request, Response } from 'express';
import * as courseService from '../services/courseService';

export async function getCourses(req: Request, res: Response) {
  try {
    const userId = req.query.userId as string;
    const courses = await courseService.fetchVitrineCourses(userId);
    return res.json(courses);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao listar cursos' });
  }
}

export async function getMyCourses(req: Request, res: Response) {
  try {
    const userId = req.query.userId as string;
    const myCourses = await courseService.fetchUserCourses(userId);
    return res.json(myCourses);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao buscar Meus Cursos' });
  }
}

export async function getCourseDetails(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    const userId = req.query.userId as string;
    const details = await courseService.fetchCourseById(id, userId);
    return res.json(details);
  } catch (error: any) {
    return res.status(404).json({ error: error.message || 'Erro ao buscar detalhes do curso' });
  }
}
