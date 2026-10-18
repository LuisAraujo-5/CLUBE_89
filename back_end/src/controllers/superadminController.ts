import { Request, Response } from 'express';
import * as superadminService from '../services/superadminService';

export async function getUsers(_req: Request, res: Response) {
  try {
    const users = await superadminService.getAllUsers();
    return res.json(users);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao listar usuários' });
  }
}

export async function updateUserRole(req: Request, res: Response) {
  try {
    const { userId, role } = req.body;
    if (userId === req.user!.id) {
      return res.status(400).json({ error: 'Você não pode alterar o próprio nível de acesso' });
    }
    const result = await superadminService.updateUserRole(userId, role);
    return res.json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao atualizar nível de acesso' });
  }
}

export async function deleteUser(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (id === req.user!.id) {
      return res.status(400).json({ error: 'Você não pode remover a própria conta' });
    }
    await superadminService.deleteUserAccount(id as string);
    return res.json({ message: 'Usuário removido com sucesso' });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao remover usuário' });
  }
}

export async function getPayments(_req: Request, res: Response) {
  try {
    const data = await superadminService.getAllPayments();
    return res.json(data);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao buscar pagamentos' });
  }
}

export async function updatePaymentStatus(req: Request, res: Response) {
  try {
    const { purchaseId, status } = req.body;
    const result = await superadminService.updatePaymentStatus(purchaseId, status);
    return res.json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao atualizar transação' });
  }
}

export async function deleteCourse(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await superadminService.deleteCourse(id as string);
    return res.json({ message: 'Curso excluído com sucesso' });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao excluir curso' });
  }
}

export async function deleteModule(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await superadminService.deleteModule(id as string);
    return res.json({ message: 'Módulo excluído com sucesso' });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao excluir módulo' });
  }
}

export async function deleteLesson(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await superadminService.deleteLesson(id as string);
    return res.json({ message: 'Aula excluída com sucesso' });
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao excluir aula' });
  }
}

export async function getEngagementMetrics(_req: Request, res: Response) {
  try {
    const metrics = await superadminService.getStudentEngagementMetrics();
    return res.json(metrics);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao buscar métricas de engajamento' });
  }
}

export async function getAtRiskStudents(_req: Request, res: Response) {
  try {
    const students = await superadminService.getAtRiskStudents();
    return res.json(students);
  } catch (error: any) {
    return res.status(500).json({ error: error.message || 'Erro ao buscar alunos em risco de churn' });
  }
}

export async function markStudentAttendance(req: Request, res: Response) {
  try {
    const { userId, status } = req.body;
    const result = await superadminService.markStudentAttendance(userId, status, req.user!.id);
    return res.json(result);
  } catch (error: any) {
    return res.status(400).json({ error: error.message || 'Erro ao marcar presença' });
  }
}


