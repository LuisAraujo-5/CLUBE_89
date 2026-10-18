import nodemailer from 'nodemailer';

// Envia e-mail pelo SMTP configurado no .env. Sem SMTP_HOST, o conteúdo vai para o log do servidor
// (útil em desenvolvimento; em produção configure o SMTP).
export async function sendMail(to: string, subject: string, text: string) {
  const host = process.env.SMTP_HOST;
  if (!host) {
    console.log(`📧 [SMTP não configurado] Para: ${to} | ${subject}\n${text}`);
    return;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject,
    text,
  });
}
