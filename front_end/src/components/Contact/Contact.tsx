import React, { useEffect, useState } from 'react';
import { Clock, MapPin, MessageCircle, Phone, Send, X } from 'lucide-react';
import './Contact.css';
import { company } from '../../legal/companyInfo';
import { INSTAGRAM_URL } from '../ClubSections/clubContent';

// Horário de funcionamento (DADOS ACADEMIA.txt)
const OPENING_HOURS = ['6h às 10h', '15h às 20h30'];

const whatsappNumber = '55' + company.whatsapp.replace(/\D/g, '');
export const whatsappLink = (text: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

const InstagramIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Preencha seu nome e a mensagem.');
      return;
    }
    setError('');
    const text = `Olá, CLUBE 89! Sou ${name.trim()}.\n\n${message.trim()}`;
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="c89-contact" aria-labelledby="c89-contato-title">
      <div className="c89-contact-info">
        <span className="c89-section-subtitle">Contato</span>
        <h2 id="c89-contato-title" className="c89-section-title">Vem treinar com a gente</h2>
        <p className="c89-section-lead">
          Treinamento personalizado com atendimento em horário fixo, em Porteirão-GO. Mande uma mensagem e a equipe responde pelo WhatsApp.
        </p>

        <ul className="c89-contact-list">
          <li>
            <MapPin size={18} aria-hidden="true" />
            <span>{company.address}</span>
          </li>
          <li>
            <Clock size={18} aria-hidden="true" />
            <span>{OPENING_HOURS.join(' e ')}</span>
          </li>
          <li>
            <Phone size={18} aria-hidden="true" />
            <a href={whatsappLink('Olá, CLUBE 89!')} target="_blank" rel="noopener noreferrer">
              {company.whatsapp} (WhatsApp)
            </a>
          </li>
        </ul>

        <a className="c89-contact-social" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram do CLUBE 89">
          <InstagramIcon /> @clubee89
        </a>
      </div>

      <form className="c89-contact-form" onSubmit={handleSubmit} noValidate>
        <h3>Fale conosco</h3>
        <p>Preencha e continue a conversa direto no nosso WhatsApp.</p>

        <label htmlFor="c89-contact-name">Nome</label>
        <input
          id="c89-contact-name"
          type="text"
          autoComplete="name"
          placeholder="Seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="c89-contact-message">Mensagem</label>
        <textarea
          id="c89-contact-message"
          rows={4}
          placeholder="Conte seu objetivo ou tire sua dúvida"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        {error && <p className="c89-contact-error" role="alert">{error}</p>}

        <button type="submit" className="c89-contact-submit">
          <Send size={17} aria-hidden="true" /> Enviar pelo WhatsApp
        </button>
      </form>
    </section>
  );
};

export const WhatsAppFloat: React.FC = () => {
  const [bubble, setBubble] = useState(true);

  // O aviso some sozinho para não ficar por cima do conteúdo enquanto a pessoa rola a página
  useEffect(() => {
    const timer = window.setTimeout(() => setBubble(false), 9000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="c89-wa-float">
      {bubble && (
        <div className="c89-wa-bubble">
          <a href={whatsappLink('Olá! Quero conhecer o CLUBE 89.')} target="_blank" rel="noopener noreferrer">
            Quer conhecer o CLUBE 89? Fale com a gente
          </a>
          <button type="button" aria-label="Fechar aviso" onClick={() => setBubble(false)}>
            <X size={14} />
          </button>
        </div>
      )}
      <a
        className="c89-wa-button"
        href={whatsappLink('Olá! Quero conhecer o CLUBE 89.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com o CLUBE 89 no WhatsApp"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  );
};
