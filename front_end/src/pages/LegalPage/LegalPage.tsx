import React from 'react';

// Dados de quem vende. Preencha o CNPJ/razão social quando tiver; a linha só aparece se estiver preenchida.
const EMPRESA = 'CLUBE 89';
const RAZAO_SOCIAL_CNPJ = '';
const CIDADE = 'Avenida Goiânia, S/N, Porteirão, Goiás';
const WHATSAPP = '+55 64 99213-4609';
const RESPONSAVEL = 'Vanessa, personal e proprietária';
const ATUALIZADO_EM = '18 de outubro de 2026';

const sectionStyle: React.CSSProperties = { marginTop: '1.5rem' };
const h2Style: React.CSSProperties = { fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' };
const pStyle: React.CSSProperties = { color: '#CBD5E1', lineHeight: 1.7, marginBottom: '0.5rem' };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={sectionStyle}>
      <h2 style={h2Style}>{title}</h2>
      {children}
    </section>
  );
}

function Contato() {
  return (
    <p style={pStyle}>
      {EMPRESA}, {CIDADE}. {RAZAO_SOCIAL_CNPJ && <>{RAZAO_SOCIAL_CNPJ}. </>}Responsável: {RESPONSAVEL}. WhatsApp: {WHATSAPP}.
    </p>
  );
}

function Termos() {
  return (
    <>
      <p style={pStyle}>
        Estes termos valem para quem cria conta ou compra cursos na plataforma {EMPRESA}. Ao criar a conta, você declara que
        leu e concorda com eles.
      </p>
      <Section title="1. O que oferecemos">
        <p style={pStyle}>
          Cursos em vídeo sobre treino, nutrição e saúde, assistidos dentro da plataforma. O conteúdo é informativo e não
          substitui avaliação médica ou nutricional individual. Consulte um profissional de saúde antes de iniciar treinos ou
          dietas.
        </p>
      </Section>
      <Section title="2. Sua conta">
        <p style={pStyle}>
          A conta é pessoal e intransferível. Por segurança, um novo login encerra a sessão aberta em outro aparelho. Não
          compartilhe sua senha. Contas usadas para compartilhar acesso podem ser suspensas.
        </p>
      </Section>
      <Section title="3. Compra e pagamento">
        <p style={pStyle}>
          O pagamento é feito por PIX, no valor mostrado no momento da compra. O acesso ao curso é liberado depois que o
          pagamento é confirmado. Guarde o comprovante e a referência mostrada na tela.
        </p>
      </Section>
      <Section title="4. Arrependimento e reembolso">
        <p style={pStyle}>
          Conforme o artigo 49 do Código de Defesa do Consumidor, você pode desistir da compra em até 7 dias corridos após a
          confirmação do pagamento e receber o valor integral de volta. Basta pedir pelo WhatsApp {WHATSAPP} informando o
          e-mail da conta e a referência do pagamento. O acesso ao curso é removido quando o reembolso é feito.
        </p>
      </Section>
      <Section title="5. Acesso e conteúdo">
        <p style={pStyle}>
          O acesso vale enquanto o curso estiver disponível na plataforma. Os vídeos e materiais são protegidos por direitos
          autorais: é proibido gravar, baixar, copiar, revender ou divulgar o conteúdo.
        </p>
      </Section>
      <Section title="6. Alterações">
        <p style={pStyle}>
          Podemos atualizar estes termos. A versão em vigor fica sempre nesta página, com a data da última atualização.
        </p>
      </Section>
      <Section title="7. Contato e foro">
        <Contato />
        <p style={pStyle}>Fica eleito o foro do domicílio do consumidor para resolver qualquer questão.</p>
      </Section>
    </>
  );
}

function Privacidade() {
  return (
    <>
      <p style={pStyle}>
        Esta política explica como o {EMPRESA} trata seus dados pessoais, de acordo com a Lei Geral de Proteção de Dados
        (Lei 13.709/2018).
      </p>
      <Section title="1. Quem é o responsável">
        <Contato />
      </Section>
      <Section title="2. Quais dados coletamos">
        <p style={pStyle}>
          Nome, e-mail e senha (guardada de forma criptografada); compras e status dos pagamentos; cursos liberados e aulas
          concluídas; data dos acessos e navegador usado; presença registrada pelo personal na academia.
        </p>
      </Section>
      <Section title="3. Para que usamos">
        <p style={pStyle}>
          Para criar e proteger sua conta, liberar os cursos comprados, mostrar seu progresso, confirmar pagamentos, enviar
          avisos sobre a conta (como recuperação de senha) e acompanhar sua frequência para ajudar no seu treino. As bases legais
          são a execução do contrato, o cumprimento de obrigações legais e o legítimo interesse em manter a plataforma segura.
        </p>
      </Section>
      <Section title="4. Com quem compartilhamos">
        <p style={pStyle}>
          Não vendemos seus dados. Eles ficam em servidores contratados para hospedar a plataforma e podem passar pelo serviço
          de e-mail usado para mensagens da conta. Os vídeos são exibidos pelo YouTube, que segue a política de privacidade do
          Google. Também podemos informar dados quando a lei ou uma autoridade exigir.
        </p>
      </Section>
      <Section title="5. Por quanto tempo guardamos">
        <p style={pStyle}>
          Enquanto sua conta existir. Registros de pagamento são mantidos pelo prazo exigido pela legislação fiscal, mesmo
          depois da exclusão da conta.
        </p>
      </Section>
      <Section title="6. Seus direitos">
        <p style={pStyle}>
          Você pode pedir a confirmação, o acesso, a correção, a cópia ou a exclusão dos seus dados, e tirar dúvidas sobre o
          tratamento, pelo WhatsApp {WHATSAPP}. Respondemos em até 15 dias.
        </p>
      </Section>
      <Section title="7. Segurança">
        <p style={pStyle}>
          Usamos conexão criptografada (HTTPS), senhas protegidas por hash e acesso restrito aos painéis administrativos.
        </p>
      </Section>
    </>
  );
}

export const LegalPage: React.FC<{ doc: 'termos' | 'privacidade' }> = ({ doc }) => (
  <article style={{ maxWidth: '760px', margin: '0 auto' }}>
    <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{doc === 'termos' ? 'Termos de Uso' : 'Política de Privacidade'}</h1>
    <p style={{ color: '#94A3B8', fontSize: '0.85rem' }}>Última atualização: {ATUALIZADO_EM}</p>
    {doc === 'termos' ? <Termos /> : <Privacidade />}
  </article>
);
