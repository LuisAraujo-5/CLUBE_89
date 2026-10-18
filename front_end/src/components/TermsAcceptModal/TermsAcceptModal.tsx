import React, { useState } from 'react';
import { api } from '../../services/api';

// Caixa de aceite obrigatória, usada no cadastro e no aceite depois do login
export const TermsCheckbox: React.FC<{ checked: boolean; onChange: (checked: boolean) => void }> = ({ checked, onChange }) => (
  <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.8rem', color: '#94A3B8', textAlign: 'left', cursor: 'pointer' }}>
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} required style={{ marginTop: '0.2rem' }} />
    <span>
      Li e aceito os{' '}
      <a href="/termos" target="_blank" rel="noreferrer" style={{ color: '#38BDF8' }}>
        Termos de Uso
      </a>{' '}
      e a{' '}
      <a href="/privacidade" target="_blank" rel="noreferrer" style={{ color: '#38BDF8' }}>
        Política de Privacidade
      </a>
      .
    </span>
  </label>
);

// Aparece para alunos que ainda não aceitaram a versão atual (ex.: conta criada pela academia)
export const TermsAcceptModal: React.FC<{ onAccepted: () => void; onLogout: () => void }> = ({ onAccepted, onLogout }) => {
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.acceptTerms();
      onAccepted();
    } catch (err: any) {
      alert(err.message || 'Erro ao registrar o aceite');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="c89-modal-overlay">
      <div className="c89-modal-card" style={{ maxWidth: '420px', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, textAlign: 'center' }}>Termos de Uso e Privacidade</h2>
        <p style={{ fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center', marginTop: '0.5rem' }}>
          Para continuar usando o CLUBE 89, leia e aceite os nossos Termos de Uso e a Política de Privacidade.
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          <TermsCheckbox checked={checked} onChange={setChecked} />
          <button className="c89-btn-submit" type="submit" disabled={saving || !checked}>
            {saving ? 'Salvando...' : 'Continuar'}
          </button>
        </form>
        <button
          onClick={onLogout}
          style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.8rem', cursor: 'pointer', marginTop: '0.75rem' }}
        >
          Sair da conta
        </button>
      </div>
    </div>
  );
};
