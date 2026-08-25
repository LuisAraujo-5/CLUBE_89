import { Request, Response } from 'express';
import * as adminService from '../services/adminService';

export async function createCourse(req: Request, res: Response) {
  try {
    const course = await adminService.createNewCourse(req.body);
    return res.status(201).json(course);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao criar curso' });
  }
}

export async function createModule(req: Request, res: Response) {
  try {
    const { courseId, title } = req.body;
    const module = await adminService.createNewModule(courseId, title);
    return res.status(201).json(module);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao criar módulo' });
  }
}

export async function createLesson(req: Request, res: Response) {
  try {
    const { moduleId, title, youtubeUrl, duration } = req.body;
    const lesson = await adminService.createNewLesson(moduleId, title, youtubeUrl, duration);
    return res.status(201).json(lesson);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao cadastrar aula' });
  }
}

export async function grantCourtesy(req: Request, res: Response) {
  try {
    const { userEmail, courseId } = req.body;
    const result = await adminService.grantCourtesyAccess(userEmail, courseId);
    return res.status(201).json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao conceder cortesia' });
  }
}

export async function getSalesReport(_req: Request, res: Response) {
  try {
    const report = await adminService.generateSalesReport();
    return res.json(report);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao gerar relatório de vendas' });
  }
}

export async function createStudent(req: Request, res: Response) {
  try {
    const { name, email, password } = req.body;
    const student = await adminService.createStudentByAdmin(name, email, password);
    return res.status(201).json(student);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao cadastrar novo aluno' });
  }
}

