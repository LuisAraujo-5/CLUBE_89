import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import './ClubSections.css';
import { INSTAGRAM_URL, MODALITIES, PAST_EVENTS } from './clubContent';

export const ModalitiesSection: React.FC = () => (
  <section className="c89-modalities-section" aria-labelledby="c89-modalidades-title">
    <div className="c89-section-header">
      <span className="c89-section-subtitle">Na academia</span>
      <h2 id="c89-modalidades-title" className="c89-section-title">Modalidades</h2>
      <p className="c89-section-lead">
        Além do conteúdo online, estas são as atividades que os alunos fazem no CLUBE 89, em Porteirão-GO.
      </p>
    </div>

    <ul className="c89-modalities-grid">
      {MODALITIES.map((m) => (
        <li key={m.name} className="c89-modality">
          <div className="c89-modality-head">
            <h3>{m.name}</h3>
            {m.detail && <span className="c89-modality-detail">{m.detail}</span>}
          </div>
          <p>{m.text}</p>
        </li>
      ))}
    </ul>
  </section>
);

export const PastEventsSection: React.FC = () => (
  <section className="c89-events-section" aria-labelledby="c89-eventos-title">
    <div className="c89-events-head">
      <div className="c89-section-header">
        <span className="c89-section-subtitle">Já rolou por aqui</span>
        <h2 id="c89-eventos-title" className="c89-section-title">Eventos e desafios</h2>
      </div>
      <a className="c89-events-insta" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
        Ver tudo no Instagram <ArrowUpRight size={16} />
      </a>
    </div>

    <ol className="c89-events-list">
      {PAST_EVENTS.map((e) => (
        <li key={e.title}>
          <a className="c89-event" href={e.url} target="_blank" rel="noopener noreferrer">
            <div className="c89-event-body">
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </div>
            {e.highlight && <span className="c89-event-highlight">{e.highlight}</span>}
            <ArrowUpRight className="c89-event-arrow" size={20} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ol>
  </section>
);
