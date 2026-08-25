"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = loginUser;
exports.registerUser = registerUser;
exports.getUserProfileByToken = getUserProfileByToken;
const prisma_1 = require("../lib/prisma");
const crypto_1 = __importDefault(require("crypto"));
async function loginUser(email, password, deviceInfo) {
    if (!email || !password) {
        throw new Error('E-mail e senha são obrigatórios');
    }
    const user = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!user || user.password !== password) {
        throw new Error('Credenciais inválidas');
    }
    // REGRA ANTI-COMPARTILHAMENTO (#19): Invalida sessões ativas anteriores
    await prisma_1.prisma.session.updateMany({
        where: { userId: user.id, isActive: true },
        data: { isActive: false },
    });
    const token = crypto_1.default.randomBytes(32).toString('hex');
    await prisma_1.prisma.session.create({
        data: {
            userId: user.id,
            token,
            isActive: true,
            deviceInfo: deviceInfo || 'Desconhecido',
        },
    });
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
}
async function registerUser(name, email, password, deviceInfo) {
    if (!name || !email || !password) {
        throw new Error('Preencha todos os campos obrigatórios');
    }
    const existingUser = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        throw new Error('E-mail já cadastrado');
    }
    const user = await prisma_1.prisma.user.create({
        data: {
            name,
            email,
            password,
            role: 'ALUNO',
        },
    });
    const token = crypto_1.default.randomBytes(32).toString('hex');
    await prisma_1.prisma.session.create({
        data: {
            userId: user.id,
            token,
            isActive: true,
            deviceInfo: deviceInfo || 'Desconhecido',
        },
    });
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
}
async function getUserProfileByToken(token) {
    const session = await prisma_1.prisma.session.findUnique({
        where: { token },
        include: { user: true },
    });
    if (!session || !session.isActive) {
        throw new Error('Sessão inválida ou expirada por novo login em outro dispositivo');
    }
    return {
        user: {
            id: session.user.id,
            name: session.user.name,
            email: session.user.email,
            role: session.user.role,
        },
    };
}
