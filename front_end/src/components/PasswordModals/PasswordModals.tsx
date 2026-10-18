import React, { useState } from 'react';
import { api } from '../../services/api';

interface PasswordFormProps {
  title: string;
  description?: string;
  askCurrentPassword?: boolean;
  submitLabel: string;
  onSubmit: (newPassword: string, currentPassword: string) => Promise<void>;
  onClose: () => void;
}

const PasswordForm: React.FC<PasswordFormProps> = ({ title, description, askCurrentPassword, submitLabel, onSubmit, onClose }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return alert('As senhas não conferem');
    }
    setSaving(true);
    try {
      await onSubmit(newPassword, currentPassword);
    } catch (err: any) {
      alert(err.message || 'Erro ao salvar a nova senha');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="c89-modal-overlay">
      <div className="c89-modal-card" style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, textAlign: 'center' }}>{title}</h2>
        {description && <p style={{ fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center', marginTop: '0.5rem' }}>{description}</p>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          {askCurrentPassword && (
            <div className="c89-form-group" style={{ marginBottom: 0 }}>
              <label>Senha atual</label>
              <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
            </div>
          )}
          <div className="c89-form-group" style={{ marginBottom: 0 }}>
            <label>Nova senha</label>
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} minLength={6} required />
          </div>
          <div className="c89-form-group" style={{ marginBottom: 0 }}>
            <label>Repita a nova senha</label>
            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} minLength={6} required />
          </div>
          <button className="c89-btn-submit" type="submit" disabled={saving} style={{ marginTop: '0.5rem' }}>
            {saving ? 'Salvando...' : submitLabel}
          </button>
        </form>

        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.8rem', cursor: 'pointer', marginTop: '0.75rem' }}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

// Aberto pelo link "?reset=..." que chega por e-mail ou pelo proprietário.
export const ResetPasswordModal: React.FC<{ token: string; onDone: () => void; onClose: () => void }> = ({ token, onDone, onClose }) => (
  <PasswordForm
    title="Criar nova senha"
    description="Escolha uma nova senha para acessar o CLUBE 89."
    submitLabel="Salvar nova senha"
    onClose={onClose}
    onSubmit={async (newPassword) => {
      await api.resetPassword(token, newPassword);
      alert('Senha alterada! Entre com a nova senha.');
      onDone();
    }}
  />
);

export const ChangePasswordModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <PasswordForm
    title="Trocar senha"
    description="Outros aparelhos conectados à sua conta serão desconectados."
    askCurrentPassword
    submitLabel="Trocar senha"
    onClose={onClose}
    onSubmit={async (newPassword, currentPassword) => {
      await api.changePassword(currentPassword, newPassword);
      alert('Senha alterada com sucesso!');
      onClose();
    }}
  />
);
