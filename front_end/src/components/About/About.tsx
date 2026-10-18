import React from 'react';
import { ArrowRight, CircleCheck, Trophy } from 'lucide-react';
import './About.css';
import wallImg from '../../assets/academia-parede.jpg';
import { company } from '../../legal/companyInfo';
import { ABOUT_HIGHLIGHTS, ACADEMY_STATS, PLANS, PLANS_CONFIRMED, YEARS_LABEL } from './academyInfo';

const whatsappNumber = '55' + company.whatsapp.replace(/\D/g, '');

export const AcademyStats: React.FC = () => (
  <dl className="c89-stats" aria-label="A academia em números">
    {ACADEMY_STATS.map((s) => (
      <div key={s.label} className="c89-stat">
        <dt>
          {s.value}
          {s.unit && <span className="c89-stat-unit">{s.unit}</span>}
        </dt>
        <dd>{s.label}</dd>
      </div>
    ))}
  </dl>
);

export const AboutSection: React.FC = () => (
  <section className="c89-about" aria-labelledby="c89-sobre-title">
    <div className="c89-about-media">
      <div className="c89-about-frame">
        <img src={wallImg} alt="Parede da academia com o logo do CLUBE 89" loading="lazy" />
      </div>
      <div className="c89-about-badge">
        <span className="c89-about-badge-icon"><Trophy size={22} /></span>
        <div>
          <strong>{YEARS_LABEL}</strong>
          <span>transformando vidas</span>
        </div>
      </div>
    </div>

    <div className="c89-about-text">
      <span className="c89-section-subtitle">Sobre nós</span>
      <h2 id="c89-sobre-title" className="c89-section-title">
        Treino de verdade.<br />
        <span className="c89-highlight-cyan">Resultados reais.</span>
      </h2>
      <p className="c89-section-lead">
        No CLUBE 89 você encontra uma estrutura acolhedora e completa, com aproximadamente 380 m² de espaço, mais de 50 equipamentos e um time de 3 treinadores prontos para te ajudar a chegar no seu objetivo.
      </p>
      <p className="c89-section-lead">
        Aulas coletivas de segunda a sábado, método de treino eficiente e um ambiente que inspira disciplina e superação.
      </p>

      <ul className="c89-about-list">
        {ABOUT_HIGHLIGHTS.map((h) => (
          <li key={h}>
            <CircleCheck size={18} aria-hidden="true" /> {h}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const PlansSection: React.FC = () => {
  if (!PLANS_CONFIRMED) return null;

  const link = (plan: string) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Olá! Tenho interesse no plano ${plan} do CLUBE 89.`)}`;

  return (
    <section className="c89-plans" aria-labelledby="c89-planos-title">
      <div className="c89-section-header c89-plans-header">
        <span className="c89-section-subtitle">Planos</span>
        <h2 id="c89-planos-title" className="c89-section-title">
          Escolha seu <span className="c89-highlight-cyan">plano</span>
        </h2>
        <p className="c89-section-lead">Planos para todos os objetivos. Fale com a gente e comece hoje.</p>
      </div>

      <div className="c89-plans-grid">
        {PLANS.map((p) => (
          <article key={p.name} className={`c89-plan${p.featured ? ' is-featured' : ''}`}>
            {p.featured && <span className="c89-plan-flag">Mais popular</span>}
            <h3>{p.name}</h3>
            <p className="c89-plan-desc">{p.description}</p>
            <p className="c89-plan-price">
              <span className="c89-plan-currency">R$</span>
              {p.price}
              <span className="c89-plan-period">/mês</span>
            </p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <CircleCheck size={17} aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>
            <a className="c89-plan-cta" href={link(p.name)} target="_blank" rel="noopener noreferrer">
              Escolher plano <ArrowRight size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};
