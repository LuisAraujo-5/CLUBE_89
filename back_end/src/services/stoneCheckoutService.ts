import { prisma } from '../lib/prisma';
import crypto from 'crypto';
import { buildPixCode } from '../lib/pix';

export async function processCheckoutInitiation(userId: string, courseId: string, paymentMethod?: string) {
  if (!userId || !courseId) {
    throw new Error('userId e courseId são obrigatórios');
  }

  // Cartão é pago por um Link de Pagamento da Stone que a academia envia pelo WhatsApp.
  // O site só registra a compra; a academia aprova no painel quando a Stone confirmar.
  const method = paymentMethod === 'CREDIT_CARD' ? 'CREDIT_CARD' : paymentMethod === undefined || paymentMethod === 'PIX' ? 'PIX' : null;
  if (!method) {
    throw new Error('Forma de pagamento inválida. Use PIX ou cartão de crédito.');
  }

  const pixKey = process.env.PIX_KEY;
  if (method === 'PIX' && !pixKey) {
    throw new Error('Pagamento via PIX ainda não configurado. Fale com a academia.');
  }

  // REGRA DE SEGURANÇA (#18): Valor oficial buscado do banco de dados
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) {
    throw new Error('Curso não encontrado');
  }
  if (course.isFree || course.price <= 0) {
    throw new Error('Este curso é gratuito');
  }

  const existingAccess = await prisma.courseAccess.findUnique({
    where: { userId_courseId: { userId, courseId } },
  });
  if (existingAccess) {
    throw new Error('Você já possui acesso a este curso');
  }

  // Se o aluno clicar de novo, reaproveita a compra pendente em vez de criar outra no painel
  const purchase =
    (await prisma.purchase.findFirst({
      where: { userId, courseId: course.id, paymentMethod: method, status: 'PENDING', amount: course.price },
      orderBy: { createdAt: 'desc' },
    })) ??
    (await prisma.purchase.create({
      data: {
        userId,
        courseId: course.id,
        amount: course.price,
        paymentMethod: method,
        status: 'PENDING',
        // Referência curta que vai no PIX (ou na mensagem do cartão) e identifica o pagamento
        stoneTransactionId: `C89${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
      },
    }));
  const stoneTransactionId = purchase.stoneTransactionId!;

  if (method === 'CREDIT_CARD') {
    return {
      purchaseId: purchase.id,
      stoneTransactionId,
      amount: course.price,
      paymentMethod: purchase.paymentMethod,
      status: purchase.status,
      message: 'Compra registrada. Peça o link de pagamento da Stone pelo WhatsApp da academia.',
    };
  }

  const pixCode = buildPixCode({
    key: pixKey!,
    merchantName: process.env.PIX_MERCHANT_NAME || 'CLUBE 89',
    merchantCity: process.env.PIX_MERCHANT_CITY || 'PORTEIRAO',
    amount: course.price,
    txid: stoneTransactionId,
  });

  return {
    purchaseId: purchase.id,
    stoneTransactionId,
    amount: course.price,
    paymentMethod: purchase.paymentMethod,
    status: purchase.status,
    pixCode,
    message: 'PIX gerado. O curso é liberado assim que o pagamento for confirmado.',
  };
}

export async function processStoneWebhook(stoneTransactionId: string, event: string, status: string) {
  console.log(`📡 WEBHOOK STONE RECEBIDO: Evento '${event}' | TX: '${stoneTransactionId}'`);

  if (!stoneTransactionId) {
    throw new Error('stoneTransactionId é obrigatório');
  }

  const purchase = await prisma.purchase.findUnique({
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
    await prisma.purchase.update({
      where: { id: purchase.id },
      data: { status: 'APPROVED' },
    });

    await prisma.courseAccess.upsert({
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
