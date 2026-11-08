import React from 'react';
import './Header.css';
import { BookOpen, Award, ShieldCheck, LogOut, User, Crown, Users, KeyRound } from 'lucide-react';
import logoImg from '../../assets/IMG_0128.PNG';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentUser: { id: string; name: string; email: string; role: 'ALUNO' | 'ADMIN' | 'SUPERADMIN' } | null;
  onLogout: () => void;
  onChangePassword: () => void;
  onOpenLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  setCurrentTab,
  currentUser,
  onLogout,
  onChangePassword,
  onOpenLogin,
}) => {
  return (
    <header className="c89-header">
      <div className="c89-logo" onClick={() => setCurrentTab('vitrine')} style={{ cursor: 'pointer' }}>
        <img src={logoImg} alt="CLUBE 89" className="c89-logo-img" />
        <div className="c89-logo-title">EAD & Infoprodutos</div>
      </div>

      <nav className={`c89-nav${currentUser ? '' : ' c89-nav--guest'}`}>
        <button
          className={`c89-nav-btn ${currentTab === 'vitrine' ? 'active' : ''}`}
          onClick={() => setCurrentTab('vitrine')}
        >
          <BookOpen size={18} />
          <span className="c89-nav-label">Vitrine de Cursos</span>
        </button>

        {currentUser && (
          <button
            className={`c89-nav-btn ${
              currentUser.role === 'ALUNO'
                ? currentTab === 'meus-cursos' ? 'active' : ''
                : currentTab === 'meus-alunos' ? 'active' : ''
            }`}
            onClick={() => {
              if (currentUser.role === 'ALUNO') {
                setCurrentTab('meus-cursos');
              } else {
                setCurrentTab('meus-alunos');
              }
            }}
          >
            {currentUser.role === 'ALUNO' ? (
              <>
                <Award size={18} />
                <span className="c89-nav-label">Meus Cursos</span>
              </>
            ) : (
              <>
                <Users size={18} color="#81D8D0" />
                <span className="c89-nav-label">Meus Alunos</span>
              </>
            )}
          </button>
        )}

        {currentUser?.role === 'ADMIN' && (
          <button
            className={`c89-nav-btn ${currentTab === 'admin' ? 'active' : ''}`}
            onClick={() => setCurrentTab('admin')}
          >
            <ShieldCheck size={18} />
            <span className="c89-nav-label">Painel do Personal</span>
          </button>
        )}

        {currentUser?.role === 'SUPERADMIN' && (
          <button
            className={`c89-nav-btn ${currentTab === 'superadmin' ? 'active' : ''}`}
            onClick={() => setCurrentTab('superadmin')}
            style={{ color: '#81D8D0' }}
          >
            <Crown size={18} />
            <span className="c89-nav-label">Painel do Proprietário</span>
          </button>
        )}
      </nav>

      <div className="c89-user-menu">
        {currentUser ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className={`c89-role-badge ${currentUser.role.toLowerCase()}`}>
              {currentUser.role === 'SUPERADMIN'
                ? 'PROPRIETÁRIO'
                : currentUser.role === 'ADMIN'
                ? 'PERSONAL TRAINER'
                : 'ALUNO'}
            </span>
            <span className="c89-user-name">{currentUser.name}</span>
            <button
              className="c89-nav-btn"
              onClick={onChangePassword}
              title="Trocar senha"
              style={{ padding: '0.4rem 0.6rem' }}
            >
              <KeyRound size={16} />
            </button>
            <button
              className="c89-nav-btn"
              onClick={onLogout}
              title="Sair da Conta"
              style={{ padding: '0.4rem 0.6rem' }}
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button className="c89-login-btn" onClick={onOpenLogin}>
            <User size={16} style={{ display: 'inline', marginRight: '6px' }} /> Entrar
          </button>
        )}
      </div>
    </header>
  );
};
