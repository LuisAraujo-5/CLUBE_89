import React from 'react';
import './Footer.css';
import logoImg from '../../assets/IMG_0128.PNG';
import { company, isPlaceholder } from '../../legal/companyInfo';

export const Footer: React.FC = () => (
  <footer className="c89-footer">
    <div className="c89-footer-inner">
      <div className="c89-footer-brand">
        <img src={logoImg} alt="CLUBE 89" className="c89-footer-logo" />
        <span>CLUBE 89</span>
      </div>

      <dl className="c89-footer-legal">
        <div>
          <dt>CNPJ</dt>
          <dd>{company.document.replace(/^CNPJ\s*/, '')}</dd>
        </div>
        <div>
          <dt>CREF</dt>
          <dd>{company.cref}</dd>
        </div>
        <div>
          <dt>CREF PJ</dt>
          <dd>{company.crefPj}</dd>
        </div>
      </dl>

      <nav className="c89-footer-links">
        <a href="/termos">Termos de Uso</a>
        <a href="/privacidade">Política de Privacidade</a>
      </nav>

      <p className="c89-footer-copy">
        © {new Date().getFullYear()} {company.legalName}. Todos os direitos reservados.
        {!isPlaceholder(company.email) && <> · {company.email}</>}
      </p>
    </div>
  </footer>
);
