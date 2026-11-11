import React from 'react';
import { company, isPlaceholder } from '../../legal/companyInfo';
import './LegalPage.css';

// Mostra um dado da empresa; se ainda estiver entre colchetes, destaca para lembrar de preencher.
const Info: React.FC<{ value: string }> = ({ value }) =>
  isPlaceholder(value) ? <span className="c89-placeholder">{value}</span> : <>{value}</>;

// Canais de atendimento: o e-mail só aparece depois de preenchido; o WhatsApp sempre aparece.
const Contact = () =>
  isPlaceholder(company.email) ? (
    <>WhatsApp {company.whatsapp}</>
  ) : (
    <>
      e-mail {company.email} ou WhatsApp {company.whatsapp}
    </>
  );

const Updated = () => (
  <p className="c89-legal-updated">
    Última atualização: <Info value={company.lastUpdated} />
  </p>
);

export const TermsPage: React.FC = () => (
  <article className="c89-legal">
    <h1>Termos de Uso</h1>
    <Updated />

    <h2>1. Quem somos e o que é o CLUBE 89</h2>
    <p>
      O CLUBE 89 é uma plataforma de cursos em vídeo sobre treino e atividade física, mantida por <Info value={company.legalName} />,
      inscrita no <Info value={company.document} />, com sede em <Info value={company.address} /> ("nós"). Ao criar uma conta, fazer
      login ou comprar um curso em <Info value={company.siteUrl} />, você ("aluno") declara que leu e aceita estes Termos e a{' '}
      <a href="/privacidade">Política de Privacidade</a>. Se não concordar, não use a plataforma.
    </p>

    <h2>2. Quem pode usar</h2>
    <p>
      A plataforma é destinada a maiores de 18 anos. Menores de 18 anos só podem usar com uma conta criada e acompanhada pelo pai, mãe ou
      responsável legal, que responde pelo uso.
    </p>

    <h2>3. Sua conta</h2>
    <ol>
      <li>A conta é pessoal e intransferível. Você pode criá-la sozinho ou recebê-la do seu personal ou da academia.</li>
      <li>
        Você é responsável por manter seu e-mail atualizado e sua senha em sigilo. Se receber uma senha inicial da academia, troque-a no
        primeiro acesso.
      </li>
      <li>
        Não é permitido compartilhar o login com outras pessoas. Podemos encerrar sessões abertas e suspender contas com sinais de
        compartilhamento, como acessos simultâneos de lugares diferentes.
      </li>
      <li>
        Avise-nos pelo <Contact /> se suspeitar que alguém acessou sua conta.
      </li>
    </ol>

    <h2>4. Compra e pagamento</h2>
    <ol>
      <li>
        O preço de cada curso aparece na vitrine antes da compra, em reais, com os impostos incluídos. O preço é o mesmo no PIX e no
        cartão.
      </li>
      <li>
        <strong>PIX:</strong> o pagamento é feito pelo código Copia e Cola gerado no momento da compra, no app do seu banco.
      </li>
      <li>
        <strong>Cartão de crédito:</strong> ao escolher cartão, você pede pelo nosso WhatsApp um link de pagamento da Stone, nossa
        operadora de cartões, e paga nesse link. O parcelamento disponível é o que aparece no link.
      </li>
      <li>
        Os dados do seu cartão são digitados apenas no ambiente da Stone. Não recebemos nem guardamos dados bancários ou de cartão.
      </li>
      <li>
        A compra fica "pendente" até confirmarmos o pagamento. A confirmação é feita pela nossa equipe e costuma acontecer em até{' '}
        <Info value={company.pixConfirmationTime} />. Depois de confirmada, o curso aparece em "Meus Cursos".
      </li>
      <li>
        Se o valor pago for diferente do preço, ou o pagamento não for identificado, entraremos em contato pelo seu e-mail ou WhatsApp
        antes de liberar ou cancelar a compra.
      </li>
    </ol>

    <h2>5. Acesso aos cursos</h2>
    <ol>
      <li>
        Ao comprar um curso, você recebe uma licença pessoal, não exclusiva e intransferível para assistir às aulas enquanto a plataforma
        estiver no ar, sem mensalidade.
      </li>
      <li>
        Os vídeos são exibidos pelo YouTube dentro da plataforma. Para assistir, você precisa de internet, e o YouTube pode ficar
        indisponível por motivos fora do nosso controle.
      </li>
      <li>
        Podemos atualizar, reorganizar ou substituir aulas para melhorar o conteúdo. Se um curso comprado for retirado do ar, você poderá
        escolher outro curso de valor equivalente ou receber o reembolso proporcional.
      </li>
      <li>Se a plataforma for encerrada, avisaremos com pelo menos 30 dias de antecedência.</li>
      <li>Cursos gratuitos ou liberados como cortesia pela academia podem ser retirados a qualquer momento.</li>
    </ol>

    <h2>6. Direito de arrependimento e reembolso</h2>
    <p>
      Você pode desistir da compra em até 7 dias contados da liberação do acesso, sem precisar explicar o motivo, como garante o art. 49
      do Código de Defesa do Consumidor. Basta pedir pelo <Contact />. Devolvemos o
      valor integral pelo mesmo meio de pagamento em até <Info value={company.refundTime} />: no PIX, para a conta de origem; no
      cartão, por estorno na fatura, cujo prazo para aparecer depende do banco emissor. O acesso ao curso é removido.
    </p>

    <h2>7. Saúde e responsabilidade nos treinos</h2>
    <ol>
      <li>
        Os cursos têm caráter educativo e não substituem avaliação médica, nutricional ou o acompanhamento presencial de um profissional de
        Educação Física.
      </li>
      <li>
        Antes de começar qualquer programa de exercícios, consulte um médico, principalmente se tiver doença crônica, lesão, gestação ou
        mais de 40 anos.
      </li>
      <li>Respeite seus limites. Pare o exercício se sentir dor, tontura, falta de ar ou mal-estar.</li>
      <li>
        Não respondemos por lesões causadas por execução inadequada, por ignorar essas orientações ou por condições de saúde não informadas
        ao profissional.
      </li>
    </ol>

    <h2>8. Propriedade intelectual</h2>
    <p>
      As aulas, textos, marcas, logotipos e imagens do CLUBE 89 são protegidos pela Lei de Direitos Autorais (Lei 9.610/1998). É proibido
      baixar, gravar a tela, copiar, revender, compartilhar links das aulas ou exibir o conteúdo publicamente sem nossa autorização por
      escrito.
    </p>

    <h2>9. Condutas proibidas</h2>
    <ul>
      <li>Compartilhar sua conta ou os links dos vídeos.</li>
      <li>Tentar acessar cursos não comprados, contas de outros alunos ou áreas restritas do sistema.</li>
      <li>Usar robôs, scripts ou qualquer meio para copiar conteúdo ou sobrecarregar a plataforma.</li>
      <li>Usar a plataforma para fins ilegais.</li>
    </ul>
    <p>
      Quem descumprir pode ter a conta suspensa ou encerrada. Em caso de encerramento por descumprimento, não há reembolso dos cursos já
      usados fora do prazo do item 6.
    </p>

    <h2>10. Disponibilidade e limitação de responsabilidade</h2>
    <p>
      Fazemos o possível para manter a plataforma no ar, mas podem ocorrer interrupções para manutenção ou por falhas de terceiros
      (hospedagem, internet, YouTube). Nesses casos não há indenização, salvo o que o Código de Defesa do Consumidor garantir.
    </p>

    <h2>11. Alterações destes Termos</h2>
    <p>
      Podemos atualizar estes Termos. Avisaremos por e-mail ou na própria plataforma pelo menos 15 dias antes de mudanças importantes. As
      mudanças não tiram direitos sobre cursos já comprados.
    </p>

    <h2>12. Contato e foro</h2>
    <p>
      Dúvidas e reclamações pelo <Contact />. Estes Termos seguem a lei brasileira.
      Fica eleito o foro do domicílio do aluno para resolver qualquer disputa, como garante o Código de Defesa do Consumidor.
    </p>
  </article>
);

export const PrivacyPage: React.FC = () => (
  <article className="c89-legal">
    <h1>Política de Privacidade</h1>
    <Updated />

    <p>
      Esta Política explica quais dados pessoais o CLUBE 89 coleta, para quê, com quem compartilha e como você exerce seus direitos,
      conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018, "LGPD").
    </p>

    <h2>1. Quem cuida dos seus dados</h2>
    <p>
      O controlador dos dados é <Info value={company.legalName} />, <Info value={company.document} />, <Info value={company.address} />. O
      encarregado pelo tratamento de dados pessoais é <Info value={company.dpoName} />, que atende pelo <Contact />.
    </p>

    <h2>2. Quais dados coletamos e por quê</h2>
    <table className="c89-legal-table">
      <thead>
        <tr>
          <th>Dado</th>
          <th>Para que usamos</th>
          <th>Base legal (LGPD, art. 7º)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Nome e e-mail</td>
          <td>Criar sua conta, fazer login, falar com você sobre compras e suporte</td>
          <td>Execução de contrato</td>
        </tr>
        <tr>
          <td>Senha</td>
          <td>Proteger o acesso à conta. Guardamos só uma versão criptografada (hash); ninguém da equipe consegue ver sua senha</td>
          <td>Execução de contrato</td>
        </tr>
        <tr>
          <td>Compras: curso, valor, data, forma e situação do pagamento</td>
          <td>Liberar o curso, conferir o pagamento, emitir comprovantes, cumprir obrigações fiscais</td>
          <td>Execução de contrato e obrigação legal</td>
        </tr>
        <tr>
          <td>Nome e CPF/CNPJ de quem pagou o PIX, que aparecem no extrato do nosso banco</td>
          <td>Confirmar que o pagamento é seu</td>
          <td>Execução de contrato</td>
        </tr>
        <tr>
          <td>
            No cartão: seu número de WhatsApp e a confirmação da Stone (nome do titular, valor, parcelas e os últimos dígitos do cartão)
          </td>
          <td>Enviar o link de pagamento e confirmar que o pagamento é seu</td>
          <td>Execução de contrato</td>
        </tr>
        <tr>
          <td>Aulas concluídas, sequência de dias de acesso, total de logins</td>
          <td>Mostrar seu progresso e ajudar seu personal a acompanhar quem está parado</td>
          <td>Execução de contrato e legítimo interesse</td>
        </tr>
        <tr>
          <td>Presença nas aulas da academia</td>
          <td>Controle de frequência pelo personal</td>
          <td>Execução de contrato</td>
        </tr>
        <tr>
          <td>Endereço IP, navegador/dispositivo e data e hora de cada acesso</td>
          <td>Segurança da conta, evitar compartilhamento de login e guarda obrigatória de registros de acesso</td>
          <td>Obrigação legal (Marco Civil da Internet, art. 15) e legítimo interesse</td>
        </tr>
        <tr>
          <td>Data e versão dos Termos e desta Política que você aceitou</td>
          <td>Comprovar o seu aceite</td>
          <td>Execução de contrato e obrigação legal</td>
        </tr>
      </tbody>
    </table>
    <p>
      Não coletamos dados de cartão, dados bancários, endereço, documentos, fotos nem dados de saúde. Não vendemos seus dados e não os
      usamos para publicidade de terceiros.
    </p>

    <h2>3. Com quem compartilhamos</h2>
    <ul>
      <li>
        <strong>Seu personal e a equipe da academia</strong>, que veem seu nome, e-mail, cursos, progresso e frequência para acompanhar seu
        treino.
      </li>
      <li>
        <strong>Provedor de hospedagem</strong> do site e do banco de dados (<Info value={company.hostingProvider} />), que guarda os dados em
        nosso nome.
      </li>
      <li>
        <strong>YouTube (Google)</strong>, que exibe os vídeos das aulas. Quando você assiste a uma aula, o YouTube recebe seu IP e dados do
        navegador, conforme a{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
          política de privacidade do Google
        </a>
        .
      </li>
      <li>
        <strong>Nosso banco</strong>, que processa o PIX recebido, e a <strong>Stone</strong>, que processa os pagamentos com cartão
        pelo link de pagamento, conforme a política de privacidade dela.
      </li>
      <li>
        <strong>Autoridades</strong>, quando houver ordem judicial ou obrigação legal.
      </li>
    </ul>
    <p>
      Alguns desses serviços, como o YouTube e provedores de hospedagem, podem guardar dados fora do Brasil. Nesses casos exigimos
      garantias de proteção compatíveis com a LGPD (art. 33).
    </p>

    <h2>4. Por quanto tempo guardamos</h2>
    <table className="c89-legal-table">
      <thead>
        <tr>
          <th>Dado</th>
          <th>Tempo</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Conta, progresso e frequência</td>
          <td>Enquanto a conta existir; apagados em até 30 dias após o pedido de exclusão</td>
        </tr>
        <tr>
          <td>Registros de acesso (IP, data, hora)</td>
          <td>6 meses, como exige o Marco Civil da Internet</td>
        </tr>
        <tr>
          <td>Registro das compras</td>
          <td>5 anos, por obrigação fiscal e para defesa em eventual reclamação</td>
        </tr>
      </tbody>
    </table>

    <h2>5. Como protegemos</h2>
    <p>
      Senhas são guardadas apenas como hash, a comunicação com o site é criptografada (HTTPS), cada pessoa da equipe só acessa o que sua
      função exige, e as sessões de login podem ser encerradas a qualquer momento. Se acontecer um incidente de segurança que possa causar
      risco a você, avisaremos você e a ANPD.
    </p>

    <h2>6. Seus direitos</h2>
    <p>Pela LGPD (art. 18), você pode a qualquer momento:</p>
    <ul>
      <li>confirmar se tratamos seus dados e pedir uma cópia deles;</li>
      <li>corrigir dados incompletos ou errados;</li>
      <li>pedir a exclusão da conta e dos dados, salvo os que a lei manda guardar;</li>
      <li>pedir a portabilidade dos dados;</li>
      <li>saber com quem compartilhamos;</li>
      <li>se opor a um uso baseado em legítimo interesse.</li>
    </ul>
    <p>
      Peça pelo <Contact />. Respondemos em até 15 dias. Se não ficar satisfeito, você pode reclamar à Autoridade
      Nacional de Proteção de Dados em{' '}
      <a href="https://www.gov.br/anpd" target="_blank" rel="noreferrer">
        gov.br/anpd
      </a>
      .
    </p>

    <h2>7. Cookies e armazenamento no navegador</h2>
    <p>
      O CLUBE 89 não usa cookies de publicidade nem de rastreamento. Guardamos no seu navegador apenas um código de sessão que mantém você
      conectado, apagado quando você sai da conta. O player do YouTube pode gravar seus próprios cookies quando você assiste a uma aula.
    </p>

    <h2>8. Menores de idade</h2>
    <p>
      Não permitimos contas de menores de 18 anos sem o consentimento e acompanhamento do responsável legal, que poderá exercer todos os
      direitos desta Política em nome do menor.
    </p>

    <h2>9. Alterações</h2>
    <p>
      Se esta Política mudar, avisaremos por e-mail ou na plataforma antes de a mudança valer. A data no topo indica a versão atual.
    </p>
  </article>
);
