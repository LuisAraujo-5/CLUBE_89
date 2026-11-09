import React from 'react';
import './VitrinePage.css';
import { CourseCard } from '../../components/CourseCard/CourseCard';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { AboutSection, AcademyStats, PlansSection } from '../../components/About/About';
import { ContactSection, whatsappLink } from '../../components/Contact/Contact';
import { ModalitiesSection, PastEventsSection } from '../../components/ClubSections/ClubSections';
import heroGymImg from '../../assets/hero_gym.jpg';

interface VitrinePageProps {
  courses: any[];
  currentUser: any;
  onOpenLogin: () => void;
  onOpenPlayer: (courseId: string) => void;
  onBuyCourse: (course: any) => void;
}

const BENEFITS = [
  {
    title: 'Acesso vitalício',
    text: 'Você paga uma única vez e o material é seu para sempre, com todas as atualizações. Sem assinatura e sem mensalidade.',
  },
  {
    title: 'eBook animado com vídeos de execução',
    text: 'Cada exercício em vídeo, com o ângulo certo e a execução explicada, para proteger as articulações e trabalhar o músculo que você quer.',
  },
  {
    title: 'Periodização de cargas',
    text: 'Volume, descanso e progressão de carga organizados semana a semana para sair do platô e ganhar força de verdade.',
  },
];

export const VitrinePage: React.FC<VitrinePageProps> = ({
  courses,
  currentUser,
  onOpenLogin,
  onOpenPlayer,
  onBuyCourse,
}) => {
  const scrollToGrid = () => {
    const el = document.getElementById('c89-vitrine-grid-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="c89-vitrine-container">
      {/* Primeira dobra */}
      <section className="c89-hero-landing">
        <div className="c89-hero-bg-overlay" style={{ backgroundImage: `url(${heroGymImg})` }} />
        <div className="c89-hero-shade" />

        <div className="c89-hero-content">
          <span className="c89-hero-badge">Manual de treino e nutrição do CLUBE 89</span>

          <h1 className="c89-hero-headline">
            Treine com método.<br />
            <span className="c89-highlight-cyan">Cresça de verdade.</span>
          </h1>

          <p className="c89-hero-subheadline">
            Acesso imediato ao <strong>eBook animado com vídeos de execução</strong> e aos minicursos de periodização de cargas e nutrição. Chega de treinar no escuro.
          </p>

          <div className="c89-hero-cta-group">
            <button className="c89-btn-cta-cyan" onClick={scrollToGrid}>
              <span>Garantir meu acesso</span>
              <ArrowRight size={18} />
            </button>

            {!currentUser && (
              <button className="c89-btn-secondary-dark" onClick={onOpenLogin}>
                Já sou aluno, entrar
              </button>
            )}
          </div>

          <ul className="c89-hero-trust-bar">
            <li className="c89-trust-item"><Check size={15} /> Pagamento único, sem mensalidade</li>
            <li className="c89-trust-item"><Check size={15} /> Vídeos em HD</li>
            <li className="c89-trust-item"><Check size={15} /> Pagamento via PIX</li>
          </ul>
        </div>
      </section>

      <AcademyStats />

      <AboutSection />

      {/* Diferenciais */}
      <section className="c89-benefits-section">
        <div className="c89-benefits-intro">
          <span className="c89-section-subtitle">Por que o CLUBE 89</span>
          <h2 className="c89-section-title">Resultado sem atalho, com método.</h2>
          <p className="c89-section-lead">
            Conteúdo direto ao ponto, organizado para você aplicar no seu treino desde a primeira semana.
          </p>
        </div>

        <ol className="c89-benefits-list">
          {BENEFITS.map((b, i) => (
            <li key={b.title} className="c89-benefit-row">
              <span className="c89-benefit-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ModalitiesSection />

      <PlansSection />

      {/* Vitrine de minicursos e infoprodutos */}
      <section id="c89-vitrine-grid-section" className="c89-courses-section">
        <div className="c89-section-header">
          <span className="c89-section-subtitle">Catálogo</span>
          <h2 className="c89-section-title">Minicursos e infoprodutos</h2>
          <p className="c89-section-lead">
            Escolha o conteúdo certo para o seu momento. O acesso é liberado logo depois da confirmação do pagamento.
          </p>
        </div>

        {courses.length === 0 ? (
          <div className="c89-empty-state">
            <span className="c89-empty-kicker">Em produção</span>
            <h3>Os primeiros minicursos estão chegando</h3>
            <p>
              O material de treino, periodização e nutrição está sendo preparado.
              Chame a gente no WhatsApp para ser avisado assim que abrir.
            </p>
            <a
              className="c89-btn-cta-cyan"
              href={whatsappLink('Olá! Quero ser avisado quando os minicursos do CLUBE 89 abrirem.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Quero ser avisado</span>
            </a>
          </div>
        ) : (
          <div className="c89-vitrine-grid">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onAccess={(id) => onOpenPlayer(id)}
                onBuy={() => onBuyCourse(course)}
              />
            ))}
          </div>
        )}
      </section>

      <PastEventsSection />

      <ContactSection />
    </div>
  );
};
