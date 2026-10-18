import { useEffect, useState } from 'react';
import { api } from './services/api';
import { Header } from './components/Header/Header';
import { CheckoutModal } from './components/CheckoutModal/CheckoutModal';
import logoImg from './assets/IMG_0128.PNG';

import { VitrinePage } from './pages/VitrinePage/VitrinePage';
import { MyCoursesPage } from './pages/MyCoursesPage/MyCoursesPage';
import { ClassroomPage } from './pages/ClassroomPage/ClassroomPage';
import { MyStudentsPage } from './pages/MyStudentsPage/MyStudentsPage';
import { AdminPanel } from './components/AdminPanel/AdminPanel';
import { SuperAdminPage } from './pages/SuperAdminPage/SuperAdminPage';
import { ChangePasswordModal, ResetPasswordModal } from './components/PasswordModals/PasswordModals';
import { LegalPage } from './pages/LegalPage/LegalPage';

const footerLinkStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  padding: 0,
  color: 'inherit',
  font: 'inherit',
  textDecoration: 'underline',
  cursor: 'pointer',
};

export function App() {
  const [currentTab, setCurrentTab] = useState('vitrine'); // vitrine, meus-cursos, player, admin, superadmin
  const [currentUser, setCurrentUser] = useState<{ id: string; name: string; email: string; role: 'ALUNO' | 'ADMIN' | 'SUPERADMIN' } | null>(null);

  // States
  const [courses, setCourses] = useState<any[]>([]);
  const [myCourses, setMyCourses] = useState<any[]>([]);
  const [selectedCourseForBuy, setSelectedCourseForBuy] = useState<any>(null);
  const [activeCourseDetails, setActiveCourseDetails] = useState<any>(null);
  const [activeLesson, setActiveLesson] = useState<any>(null);

  // Auth Modal
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [registerName, setRegisterName] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Senha: link de redefinição (?reset=...) e troca pelo aluno logado
  const [resetToken, setResetToken] = useState(() => new URLSearchParams(window.location.search).get('reset'));
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);

  const closeResetModal = () => {
    setResetToken(null);
    window.history.replaceState(null, '', window.location.pathname);
  };

  // Mantém o usuário logado ao recarregar a página
  useEffect(() => {
    if (!localStorage.getItem('c89_token')) return;
    api
      .getMe()
      .then((data) => setCurrentUser(data.user))
      .catch(() => localStorage.removeItem('c89_token'));
  }, []);

  const loadVitrine = async () => {
    try {
      const data = await api.getCourses();
      setCourses(data);
    } catch (err) {
      console.error('Error loading vitrine:', err);
    }
  };

  const loadMyCourses = async () => {
    if (!currentUser) return;
    try {
      const data = await api.getMyCourses();
      setMyCourses(data);
    } catch (err) {
      console.error('Error loading my courses:', err);
    }
  };

  useEffect(() => {
    loadVitrine();
    if (currentUser) {
      loadMyCourses();
    }
  }, [currentUser]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data =
        authMode === 'register'
          ? await api.register(registerName, loginEmail, loginPassword, acceptTerms)
          : await api.login(loginEmail, loginPassword);
      setCurrentUser(data.user);
      localStorage.setItem('c89_token', data.token);
      setLoginModalOpen(false);
      setLoginPassword('');

      if (data.user.role === 'SUPERADMIN') {
        setCurrentTab('superadmin');
      } else if (data.user.role === 'ADMIN') {
        setCurrentTab('admin');
      }
    } catch (err: any) {
      alert(err.message || 'Erro ao realizar login');
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await api.forgotPassword(loginEmail);
      alert(data.message);
      setAuthMode('login');
    } catch (err: any) {
      alert(err.message || 'Erro ao solicitar nova senha');
    }
  };

  const handleOpenPlayer = async (courseId: string) => {
    try {
      const data = await api.getCourseDetails(courseId);
      if (!data.hasAccess) {
        return alert('Você ainda não possui acesso a este curso. Adquira-o na Vitrine.');
      }

      setActiveCourseDetails(data);
      const firstLesson = data.modules?.[0]?.lessons?.[0];
      if (firstLesson) {
        setActiveLesson(firstLesson);
      }
      setCurrentTab('player');
    } catch (err) {
      alert('Erro ao carregar aulas do curso');
    }
  };

  const handleToggleLessonProgress = async (lessonId: string) => {
    if (!currentUser) return alert('Faça login para salvar seu progresso');
    try {
      await api.toggleProgress(lessonId);
      handleOpenPlayer(activeCourseDetails.id);
      loadMyCourses();
    } catch (err) {
      console.error('Error toggling progress:', err);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        currentUser={currentUser}
        onLogout={() => {
          api.logout().catch(() => {});
          localStorage.removeItem('c89_token');
          setMyCourses([]);
          setCurrentUser(null);
          setCurrentTab('vitrine');
        }}
        onChangePassword={() => setChangePasswordOpen(true)}
        onOpenLogin={() => setLoginModalOpen(true)}
      />

      <main style={{ flex: 1, padding: '2rem', maxWidth: '1280px', width: '100%', margin: '0 auto' }}>
        {currentTab === 'vitrine' && (
          <VitrinePage
            courses={courses}
            currentUser={currentUser}
            onOpenLogin={() => setLoginModalOpen(true)}
            onOpenPlayer={(id) => handleOpenPlayer(id)}
            onBuyCourse={(course) => {
              if (!currentUser) return setLoginModalOpen(true);
              setSelectedCourseForBuy(course);
            }}
          />
        )}

        {currentTab === 'meus-cursos' && (
          <MyCoursesPage
            myCourses={myCourses}
            onOpenPlayer={(id) => handleOpenPlayer(id)}
            onGoToVitrine={() => setCurrentTab('vitrine')}
          />
        )}

        {currentTab === 'meus-alunos' && (currentUser?.role === 'ADMIN' || currentUser?.role === 'SUPERADMIN') && (
          <MyStudentsPage />
        )}

        {currentTab === 'player' && activeCourseDetails && (
          <ClassroomPage
            courseDetails={activeCourseDetails}
            activeLesson={activeLesson}
            onBackToMyCourses={() => setCurrentTab('meus-cursos')}
            onSelectLesson={(lesson) => setActiveLesson(lesson)}
            onToggleLessonProgress={(lessonId) => handleToggleLessonProgress(lessonId)}
          />
        )}

        {currentTab === 'admin' && (currentUser?.role === 'ADMIN' || currentUser?.role === 'SUPERADMIN') && <AdminPanel />}

        {currentTab === 'superadmin' && currentUser?.role === 'SUPERADMIN' && <SuperAdminPage />}

        {(currentTab === 'termos' || currentTab === 'privacidade') && <LegalPage doc={currentTab} />}
      </main>

      <footer style={{ padding: '1.5rem 2rem', textAlign: 'center', fontSize: '0.8rem', color: '#94A3B8', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        CLUBE 89 · Porteirão, GO ·{' '}
        <button style={footerLinkStyle} onClick={() => { setCurrentTab('termos'); window.scrollTo(0, 0); }}>Termos de Uso</button> ·{' '}
        <button style={footerLinkStyle} onClick={() => { setCurrentTab('privacidade'); window.scrollTo(0, 0); }}>Política de Privacidade</button>
      </footer>

      {selectedCourseForBuy && currentUser && (
        <CheckoutModal
          course={selectedCourseForBuy}
          onClose={() => setSelectedCourseForBuy(null)}
          onSuccess={() => {
            setSelectedCourseForBuy(null);
            loadVitrine();
            loadMyCourses();
            setCurrentTab('meus-cursos');
          }}
        />
      )}

      {loginModalOpen && (
        <div className="c89-modal-overlay">
          <div className="c89-modal-card" style={{ maxWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <img src={logoImg} alt="CLUBE 89" style={{ height: '54px', width: 'auto', marginBottom: '0.75rem', borderRadius: '8px' }} />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, textAlign: 'center' }}>
              {authMode === 'register' ? 'Criar conta no CLUBE 89' : authMode === 'forgot' ? 'Esqueci minha senha' : 'Acessar CLUBE 89'}
            </h2>

            {/* Contas de teste aparecem só em desenvolvimento */}
            {import.meta.env.DEV && authMode === 'login' && (
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <button
                style={{ flex: 1, padding: '0.5rem', fontSize: '0.725rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', cursor: 'pointer' }}
                onClick={() => {
                  setLoginEmail('aluno@clube89.com');
                  setLoginPassword('password123');
                }}
              >
                Conta Aluno
              </button>
              <button
                style={{ flex: 1, padding: '0.5rem', fontSize: '0.725rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', cursor: 'pointer' }}
                onClick={() => {
                  setLoginEmail('admin@clube89.com');
                  setLoginPassword('password123');
                }}
              >
                Personal Trainer
              </button>
              <button
                style={{ flex: 1, padding: '0.5rem', fontSize: '0.725rem', borderRadius: '6px', border: '1px solid rgba(99,102,241,0.4)', background: 'rgba(99,102,241,0.15)', color: '#6366F1', fontWeight: 700, cursor: 'pointer' }}
                onClick={() => {
                  setLoginEmail('superadmin@clube89.com');
                  setLoginPassword('password123');
                }}
              >
                Proprietário
              </button>
            </div>
            )}

            {authMode === 'forgot' ? (
              <form onSubmit={handleForgotPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem', width: '100%' }}>
                <p style={{ fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center' }}>
                  Informe o e-mail da sua conta. Enviaremos um link para você criar uma nova senha.
                </p>
                <div className="c89-form-group" style={{ marginBottom: 0 }}>
                  <label>E-mail</label>
                  <input type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
                </div>
                <button className="c89-btn-submit" type="submit" style={{ marginTop: '0.5rem' }}>
                  Enviar link
                </button>
              </form>
            ) : (
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
              {authMode === 'register' && (
                <div className="c89-form-group" style={{ marginBottom: 0 }}>
                  <label>Nome</label>
                  <input type="text" value={registerName} onChange={(e) => setRegisterName(e.target.value)} required />
                </div>
              )}
              <div className="c89-form-group" style={{ marginBottom: 0 }}>
                <label>E-mail</label>
                <input type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
              </div>
              <div className="c89-form-group" style={{ marginBottom: 0 }}>
                <label>Senha</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  minLength={authMode === 'register' ? 6 : undefined}
                  required
                />
              </div>
              {authMode === 'register' && (
                <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.8rem', color: '#CBD5E1', textAlign: 'left' }}>
                  <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} required style={{ marginTop: '2px' }} />
                  <span>
                    Li e aceito os{' '}
                    <a href="#" onClick={(e) => { e.preventDefault(); setLoginModalOpen(false); setCurrentTab('termos'); }} style={{ color: '#38BDF8' }}>Termos de Uso</a>{' '}
                    e a{' '}
                    <a href="#" onClick={(e) => { e.preventDefault(); setLoginModalOpen(false); setCurrentTab('privacidade'); }} style={{ color: '#38BDF8' }}>Política de Privacidade</a>.
                  </span>
                </label>
              )}
              <button className="c89-btn-submit" type="submit" style={{ marginTop: '0.5rem' }}>
                {authMode === 'register' ? 'Criar conta' : 'Entrar'}
              </button>
            </form>
            )}

            {authMode === 'login' && (
              <button
                onClick={() => setAuthMode('forgot')}
                style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.8rem', cursor: 'pointer', marginTop: '0.75rem' }}
              >
                Esqueci minha senha
              </button>
            )}

            <button
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              style={{ background: 'none', border: 'none', color: '#38BDF8', fontSize: '0.85rem', cursor: 'pointer', marginTop: '0.5rem' }}
            >
              {authMode === 'login' ? 'Não tem conta? Criar conta' : 'Já tenho conta. Entrar'}
            </button>

            <button
              onClick={() => setLoginModalOpen(false)}
              style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.8rem', cursor: 'pointer', marginTop: '0.5rem' }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {resetToken && (
        <ResetPasswordModal
          token={resetToken}
          onClose={closeResetModal}
          onDone={() => {
            closeResetModal();
            // A redefinição encerra todas as sessões
            localStorage.removeItem('c89_token');
            setCurrentUser(null);
            setAuthMode('login');
            setLoginModalOpen(true);
          }}
        />
      )}

      {changePasswordOpen && currentUser && <ChangePasswordModal onClose={() => setChangePasswordOpen(false)} />}
    </div>
  );
}

export default App;
