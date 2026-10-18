import 'dotenv/config';
import { Role } from '@prisma/client';

import { prisma } from '../lib/prisma';
import { hashPassword } from '../lib/password';

// Cria a conta do proprietário (SUPERADMIN) sem apagar nada do banco.
// Lê OWNER_EMAIL, OWNER_PASSWORD e OWNER_NAME. Roda a cada início do servidor e só age
// enquanto não existir nenhum SUPERADMIN, então pode ficar configurado sem risco.
async function main() {
  const email = process.env.OWNER_EMAIL?.trim().toLowerCase();
  const password = process.env.OWNER_PASSWORD;
  const name = process.env.OWNER_NAME?.trim() || 'Proprietário CLUBE 89';

  const existingOwner = await prisma.user.findFirst({ where: { role: Role.SUPERADMIN } });
  if (existingOwner) {
    console.log(`👑 Proprietário já existe (${existingOwner.email}).`);
    return;
  }

  if (!email || !password) {
    console.warn('⚠️  Nenhum proprietário cadastrado. Defina OWNER_EMAIL e OWNER_PASSWORD para criá-lo.');
    return;
  }
  if (password.length < 10) {
    console.error('❌ OWNER_PASSWORD precisa ter pelo menos 10 caracteres. Proprietário não criado.');
    return;
  }

  // Nunca promove uma conta já existente: alguém poderia ter se cadastrado com esse e-mail antes.
  if (await prisma.user.findUnique({ where: { email } })) {
    console.error(`❌ Já existe uma conta comum com ${email}. Use outro OWNER_EMAIL.`);
    return;
  }

  await prisma.user.create({
    data: { name, email, password: hashPassword(password), role: Role.SUPERADMIN },
  });
  console.log(`👑 Proprietário criado: ${email}. Agora você pode apagar OWNER_PASSWORD das variáveis.`);
}

main()
  .catch((err) => {
    console.error('❌ Falha ao criar o proprietário:', err);
  })
  .finally(() => prisma.$disconnect());
