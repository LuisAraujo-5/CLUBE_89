// Versão vigente dos Termos de Uso e da Política de Privacidade.
// Ao mudar os textos, troque esta data e a "Última atualização" em front_end/src/legal/companyInfo.ts:
// quem aceitou a versão anterior verá a caixa de aceite de novo no próximo acesso.
export const CURRENT_TERMS_VERSION = '2026-11-01';

export function hasAcceptedCurrentTerms(user: { termsVersion: string | null }) {
  return user.termsVersion === CURRENT_TERMS_VERSION;
}
