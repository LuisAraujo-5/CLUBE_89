"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsers = getUsers;
exports.updateUserRole = updateUserRole;
exports.deleteUser = deleteUser;
exports.getPayments = getPayments;
exports.updatePaymentStatus = updatePaymentStatus;
exports.deleteCourse = deleteCourse;
exports.deleteModule = deleteModule;
exports.deleteLesson = deleteLesson;
const superadminService = __importStar(require("../services/superadminService"));
async function getUsers(_req, res) {
    try {
        const users = await superadminService.getAllUsers();
        return res.json(users);
    }
    catch (error) {
        return res.status(500).json({ error: error.message || 'Erro ao listar usuários' });
    }
}
async function updateUserRole(req, res) {
    try {
        const { userId, role } = req.body;
        const result = await superadminService.updateUserRole(userId, role);
        return res.json(result);
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao atualizar nível de acesso' });
    }
}
async function deleteUser(req, res) {
    try {
        const { id } = req.params;
        await superadminService.deleteUserAccount(id);
        return res.json({ message: 'Usuário removido com sucesso' });
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao remover usuário' });
    }
}
async function getPayments(_req, res) {
    try {
        const data = await superadminService.getAllPayments();
        return res.json(data);
    }
    catch (error) {
        return res.status(500).json({ error: error.message || 'Erro ao buscar pagamentos' });
    }
}
async function updatePaymentStatus(req, res) {
    try {
        const { purchaseId, status } = req.body;
        const result = await superadminService.updatePaymentStatus(purchaseId, status);
        return res.json(result);
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao atualizar transação' });
    }
}
async function deleteCourse(req, res) {
    try {
        const { id } = req.params;
        await superadminService.deleteCourse(id);
        return res.json({ message: 'Curso excluído com sucesso' });
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao excluir curso' });
    }
}
async function deleteModule(req, res) {
    try {
        const { id } = req.params;
        await superadminService.deleteModule(id);
        return res.json({ message: 'Módulo excluído com sucesso' });
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao excluir módulo' });
    }
}
async function deleteLesson(req, res) {
    try {
        const { id } = req.params;
        await superadminService.deleteLesson(id);
        return res.json({ message: 'Aula excluída com sucesso' });
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao excluir aula' });
    }
}
