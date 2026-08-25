"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.processCheckoutInitiation = processCheckoutInitiation;
exports.processStoneWebhook = processStoneWebhook;
const prisma_1 = require("../lib/prisma");
const crypto_1 = __importDefault(require("crypto"));
async function processCheckoutInitiation(userId, courseId, paymentMethod) {
    if (!userId || !courseId) {
        throw new Error('userId e courseId são obrigatórios');
    }
    // REGRA DE SEGURANÇA (#18): Valor oficial buscado do banco de dados
    const course = await prisma_1.prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
        throw new Error('Curso não encontrado');
    }
    const stoneTransactionId = `stone_tx_${crypto_1.default.randomBytes(8).toString('hex')}`;
    const purchase = await prisma_1.prisma.purchase.create({
        data: {
            userId,
            courseId: course.id,
            amount: course.price,
            paymentMethod: paymentMethod || 'PIX',
            status: 'PENDING',
            stoneTransactionId,
        },
    });
    const pixCode = `00020126580014BR.GOV.BCB.PIX0136clube89-${stoneTransactionId}5204000053039865405${course.price.toFixed(2)}5802BR5915CLUBE 89 EAD6009SAO PAULO62070503***63041D2B`;
    return {
        purchaseId: purchase.id,
        stoneTransactionId,
        amount: course.price,
        paymentMethod: purchase.paymentMethod,
        status: purchase.status,
        pixCode,
        message: 'Checkout gerado com sucesso via Stone API',
    };
}
async function processStoneWebhook(stoneTransactionId, event, status) {
    console.log(`📡 WEBHOOK STONE RECEBIDO: Evento '${event}' | TX: '${stoneTransactionId}'`);
    if (!stoneTransactionId) {
        throw new Error('stoneTransactionId é obrigatório');
    }
    const purchase = await prisma_1.prisma.purchase.findUnique({
        where: { stoneTransactionId },
    });
    if (!purchase) {
        throw new Error('Transação não encontrada');
    }
    // REGRA DE IDEMPOTÊNCIA (#17):
    if (purchase.status === 'APPROVED' && status === 'PAID') {
        console.log(`ℹ️ Webhook duplicado ignorado para transação ${stoneTransactionId}`);
        return { status: 'ignored', message: 'Webhook duplicado já processado' };
    }
    if (status === 'PAID' || event === 'transaction.paid') {
        await prisma_1.prisma.purchase.update({
            where: { id: purchase.id },
            data: { status: 'APPROVED' },
        });
        await prisma_1.prisma.courseAccess.upsert({
            where: {
                userId_courseId: {
                    userId: purchase.userId,
                    courseId: purchase.courseId,
                },
            },
            create: {
                userId: purchase.userId,
                courseId: purchase.courseId,
                accessType: 'PURCHASE',
            },
            update: {},
        });
        console.log(`✅ CURSO LIBERADO COM SUCESSO via Stone para o usuário ${purchase.userId}`);
        return { status: 'success', message: 'Pagamento confirmado e curso liberado' };
    }
    return { status: 'received' };
}
