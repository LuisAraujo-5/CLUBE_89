import React from 'react';
import './VitrinePage.css';
import { CourseCard } from '../../components/CourseCard/CourseCard';
import { ShieldCheck, Video, Flame, ArrowRight, CheckCircle2 } from 'lucide-react';
import heroGymImg from '../../assets/hero_gym.jpg';

interface VitrinePageProps {
  courses: any[];
  currentUser: any;
  onOpenLogin: () => void;
  onOpenPlayer: (courseId: string) => void;
  onBuyCourse: (course: any) => void;
}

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
      {/* HERO SECTION - PRIMEIRA DOBRA DE ALTA CONVERSÃO */}
      <section className="c89-hero-landing">
        <div className="c89-hero-bg-overlay" style={{ backgroundImage: `linear-gradient(180deg, rgba(14, 20, 33, 0.75) 0%, rgba(11, 15, 25, 0.95) 100%), url(${heroGymImg})` }} />

        <div className="c89-hero-content">
          <div className="c89-hero-badge">
            <Flame size={14} color="#38BDF8" />
            <span>EXCLUSIVO CLUBE 89 — MANUAL DE TREINO & NUTRIÇÃO</span>
          </div>

          <h1 className="c89-hero-headline">
            Transforme Seu Corpo com a <span className="c89-highlight-cyan">Ciência Prática</span> da Hipertrofia Bruta
          </h1>

          <p className="c89-hero-subheadline">
            Acesso imediato ao <strong>eBook Animado com vídeos de execução biomecânica</strong> e minicursos de periodização de cargas e nutrição avançada. Chega de treinar fofo.
          </p>

          <div className="c89-hero-cta-group">
            <button className="c89-btn-cta-cyan" onClick={scrollToGrid}>
              <span>GARANTIR MEU ACESSO VITALÍCIO</span>
              <ArrowRight size={18} />
            </button>

            {!currentUser && (
              <button className="c89-btn-secondary-dark" onClick={onOpenLogin}>
                Já é aluno? Fazer Login
              </button>
            )}
          </div>

          <div className="c89-hero-trust-bar">
            <div className="c89-trust-item">
              <CheckCircle2 size={16} color="#10B981" />
              <span>Acesso Vitalício Sem Mensalidade</span>
            </div>
            <div className="c89-trust-item">
              <CheckCircle2 size={16} color="#10B981" />
              <span>Vídeos HD no YouTube Privado</span>
            </div>
            <div className="c89-trust-item">
              <CheckCircle2 size={16} color="#10B981" />
              <span>Pagamento Seguro via Stone</span>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE BENEFÍCIOS & DIFERENCIAIS FORTE */}
      <section className="c89-benefits-section">
        <div className="c89-section-header">
          <span className="c89-section-subtitle">POR QUE O CLUBE 89 É DIFERENTE</span>
          <h2 className="c89-section-title">Engenharia de Resultados Sem Atalhos</h2>
        </div>

        <div className="c89-benefits-grid">
          <div className="c89-benefit-card">
            <div className="c89-benefit-icon-box">
              <ShieldCheck size={28} color="#38BDF8" />
            </div>
            <h3>1. Acesso Vitalício Garantido</h3>
            <p>
              Você paga uma única vez e garante o material para sempre. Sem assinaturas surpresa nem mensalidades recorrentes. O conteúdo e todas as futuras atualizações são seus.
            </p>
          </div>

          <div className="c89-benefit-card">
            <div className="c89-benefit-icon-box">
              <Video size={28} color="#6366F1" />
            </div>
            <h3>2. eBook Animado & Guia em Vídeo</h3>
            <p>
              Não leia apenas teoria. Visualize cada ângulo dos exercícios em vídeo HD com guia de execução biomecânica exata para proteger suas articulações e isolar o músculo alvo.
            </p>
          </div>

          <div className="c89-benefit-card">
            <div className="c89-benefit-icon-box">
              <Flame size={28} color="#10B981" />
            </div>
            <h3>3. Periodização de Cargas de Elite</h3>
            <p>
              Método direto ao ponto para quebrar platôs de força. Estrutura profissional de volume, descanso e manipulação de cargas para quem busca densidade muscular de verdade.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO VITRINE DE MINICURSOS & INFOPRODUTOS */}
      <section id="c89-vitrine-grid-section" className="c89-courses-section">
        <div className="c89-section-header">
          <span className="c89-section-subtitle">CATÁLOGO DE CONTEÚDOS</span>
          <h2 className="c89-section-title">Minicursos & Infoprodutos Disponíveis</h2>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
            Escolha o módulo ideal para o seu momento atual e libere seu acesso imediatamente após o checkout.
          </p>
        </div>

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
      </section>
    </div>
  );
};

