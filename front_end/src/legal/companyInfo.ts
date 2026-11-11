// Dados da empresa usados nos Termos de Uso, na Política de Privacidade e no rodapé.
// Troque cada valor entre colchetes pelo dado real antes de publicar o site.
// Enquanto um campo estiver entre colchetes, ele aparece destacado em laranja nas páginas.
export const company = {
  legalName: 'CLUBE 89', // troque pela razão social quando chegar (ex.: Clube 89 Academia Ltda)
  document: 'CNPJ 09.520.905/0001-67',
  address: 'Avenida Goiânia, S/N, Porteirão-GO', // ex.: Rua X, nº Y, Centro, Porteirão-GO
  email: '[E-MAIL DE CONTATO]', // opcional: enquanto vazio, os textos indicam só o WhatsApp
  whatsapp: '(64) 99213-4609', // ex.: (64) 99999-9999
  dpoName: 'Vanessa, personal e proprietária', // quem responde pelos dados pessoais (pode ser o dono)
  siteUrl: 'nosso site', // ex.: clube89.com.br
  hostingProvider: 'Railway',
  // Registros no Conselho Regional de Educação Física
  cref: 'GO 016809',
  crefPj: 'GO 003407',
  pixConfirmationTime: '1 dia útil',
  refundTime: '7 dias úteis',
  // Data em que esta versão dos textos foi publicada. Ao mudar os textos, troque também
  // CURRENT_TERMS_VERSION em back_end/src/lib/terms.ts para pedir o aceite de novo.
  lastUpdated: '08/11/2026', // ex.: 01/11/2026
};

export const isPlaceholder = (value: string) => value.startsWith('[');
