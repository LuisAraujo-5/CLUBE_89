import React from 'react';
import './Footer.css';
import logoImg from '../../assets/IMG_0128.PNG';

export const Footer: React.FC = () => (
  <footer className="c89-footer">
    <div className="c89-footer-inner">
      <div className="c89-footer-brand">
        <img src={logoImg} alt="CLUBE 89" className="c89-footer-logo" />
        <span>CLUBE 89</span>
        <a
          className="c89-footer-social"
          href="https://www.instagram.com/clubee89/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram @clubee89
        </a>
      </div>

      <dl className="c89-footer-legal">
        <div>
          <dt>CNPJ</dt>
          <dd>09.520.905/0001-67</dd>
        </div>
        <div>
          <dt>CREF</dt>
          <dd>GO 016809</dd>
        </div>
        <div>
          <dt>CREF PJ</dt>
          <dd>GO 003407</dd>
        </div>
      </dl>

      <p className="c89-footer-copy">© {new Date().getFullYear()} CLUBE 89. Todos os direitos reservados.</p>
    </div>
  </footer>
);
