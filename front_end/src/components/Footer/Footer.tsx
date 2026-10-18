import React from 'react';
import { company, isPlaceholder } from '../../legal/companyInfo';
import './Footer.css';

export const Footer: React.FC = () => {
  // Só mostra os dados da empresa depois de preenchidos em src/legal/companyInfo.ts
  const details = [
    !isPlaceholder(company.legalName) && company.legalName !== 'CLUBE 89' && company.legalName,
    !isPlaceholder(company.document) && company.document,
    `CREF ${company.cref}`,
    `CREF PJ ${company.crefPj}`,
    !isPlaceholder(company.email) && company.email,
  ].filter(Boolean);

  return (
    <footer className="c89-footer">
      <nav className="c89-footer-links">
        <a href="/termos">Termos de Uso</a>
        <a href="/privacidade">Política de Privacidade</a>
      </nav>
      <div>© {new Date().getFullYear()} CLUBE 89{details.length > 0 && ` · ${details.join(' · ')}`}</div>
    </footer>
  );
};
