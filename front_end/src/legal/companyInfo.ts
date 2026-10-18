// Dados da empresa usados nos Termos de Uso, na Política de Privacidade e no rodapé.
// Troque cada valor entre colchetes pelo dado real antes de publicar o site.
// Enquanto um campo estiver entre colchetes, ele aparece destacado em laranja nas páginas.
export const company = {
  legalName: '[NOME EMPRESARIAL]', // ex.: Clube 89 Academia Ltda
  document: '[CNPJ/CPF]', // ex.: 00.000.000/0001-00
  address: '[ENDEREÇO]', // ex.: Rua X, nº Y, Centro, Porteirão-GO
  email: '[E-MAIL DE CONTATO]', // ex.: contato@clube89.com.br
  whatsapp: '[WHATSAPP]', // ex.: (64) 99999-9999
  dpoName: '[NOME DO ENCARREGADO]', // quem responde pelos dados pessoais (pode ser o dono)
  siteUrl: '[ENDEREÇO DO SITE]', // ex.: clube89.com.br
  hostingProvider: 'Railway',
  pixConfirmationTime: '[PRAZO, ex.: 24 horas úteis]',
  refundTime: '[PRAZO, ex.: 5 dias úteis]',
  // Data em que esta versão dos textos foi publicada. Ao mudar os textos, troque também
  // CURRENT_TERMS_VERSION em back_end/src/lib/terms.ts para pedir o aceite de novo.
  lastUpdated: '[DATA]', // ex.: 01/11/2026
};

export const isPlaceholder = (value: string) => value.startsWith('[');
