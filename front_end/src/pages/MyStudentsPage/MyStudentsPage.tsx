import React, { useEffect, useState } from 'react';
import './MyStudentsPage.css';
import { api } from '../../services/api';
import { Users, Activity, UserPlus, RefreshCw, Flame } from 'lucide-react';

export const MyStudentsPage: React.FC = () => {
  const [subTab, setSubTab] = useState<'list' | 'engagement'>('list');

  // Data states
  const [students, setStudents] = useState<any[]>([]);
  const [engagementMetrics, setEngagementMetrics] = useState<any>(null);
  const [atRiskStudents, setAtRiskStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal Novo Aluno
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');
  const [newStudentPassword, setNewStudentPassword] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [allUsers, metrics, atRisk] = await Promise.all([
        api.getSuperadminUsers(),
        api.getSuperadminEngagement(),
        api.getSuperadminAtRiskStudents(),
      ]);

      // Filter only ALUNO role for this page
      const alunoList = allUsers.filter((u: any) => u.role === 'ALUNO');
      setStudents(alunoList);
      setEngagementMetrics(metrics);
      setAtRiskStudents(atRisk);
    } catch (err) {
      console.error('Erro ao carregar dados dos alunos:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMarkAttendance = async (userId: string, status: 'PRESENT' | 'ABSENT') => {
    try {
      const res = await api.markAttendance(userId, status);
      alert(res.message);
      loadData();
    } catch (err: any) {
      alert(err.message || 'Erro ao registrar presença/falta');
    }
  };

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createStudent(newStudentName, newStudentEmail, newStudentPassword);
      alert('Aluno cadastrado com sucesso!');
      setShowCreateModal(false);
      setNewStudentName('');
      setNewStudentEmail('');
      setNewStudentPassword('');
      loadData();
    } catch (err: any) {
      alert(err.message || 'Erro ao cadastrar aluno');
    }
  };

  return (
    <div className="c89-students-page-container">
      {/* Header Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <Users color="#81D8D0" size={20} />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#81D8D0', textTransform: 'uppercase' }}>
              Painel de Gestão dos Alunos
            </span>
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Meus Alunos & Frequência</h1>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            className="c89-action-btn-success"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0.55rem 1rem', fontSize: '0.85rem' }}
            onClick={() => setShowCreateModal(true)}
          >
            <UserPlus size={16} /> Cadastrar Novo Aluno
          </button>

          <button className="c89-superadmin-tab" onClick={loadData} disabled={loading}>
            <RefreshCw size={16} /> {loading ? 'Atualizando...' : 'Atualizar Dados'}
          </button>
        </div>
      </div>

      {/* Sub-nav Tabs */}
      <div className="c89-superadmin-nav" style={{ marginTop: '1.5rem' }}>
        <button
          className={`c89-superadmin-tab ${subTab === 'list' ? 'active' : ''}`}
          onClick={() => setSubTab('list')}
        >
          <Users size={18} /> Lista de Alunos ({students.length})
        </button>

        <button
          className={`c89-superadmin-tab ${subTab === 'engagement' ? 'active' : ''}`}
          onClick={() => setSubTab('engagement')}
        >
          <Activity size={18} /> Engajamento & Anti-Churn ({atRiskStudents.length} em risco)
        </button>
      </div>

      {/* SUB-TAB 1: LISTA DE ALUNOS */}
      {subTab === 'list' && (
        <div className="c89-superadmin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Diretório de Alunos Ativos
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '1.25rem' }}>
            Acompanhe os dados dos alunos e registre a chamada presencial diária em 1 clique.
          </p>

          <table className="c89-table">
            <thead>
              <tr>
                <th>Aluno (Nome / E-mail)</th>
                <th>Data de Matrícula</th>
                <th>Cursos Adquiridos</th>
                <th>Sessões Ativas</th>
                <th>Chamada do Dia (Presença)</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>
                    Nenhum aluno cadastrado no momento. Clique em "+ Cadastrar Novo Aluno".
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.name}</div>
                      <div style={{ fontSize: '0.775rem', color: '#94A3B8' }}>{s.email}</div>
                    </td>
                    <td>{new Date(s.createdAt).toLocaleDateString('pt-BR')}</td>
                    <td><strong style={{ color: '#81D8D0' }}>{s.coursesOwned}</strong> curso(s)</td>
                    <td>{s.activeSessions} dispositivo(s)</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                        <button
                          className="c89-action-btn-success"
                          onClick={() => handleMarkAttendance(s.id, 'PRESENT')}
                          title="Marcar Presença do Aluno no Treino de Hoje"
                          style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                        >
                          🟢 Presença
                        </button>

                        <button
                          className="c89-action-btn-danger"
                          onClick={() => handleMarkAttendance(s.id, 'ABSENT')}
                          title="Marcar Falta no Treino de Hoje"
                          style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}
                        >
                          🔴 Falta
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* SUB-TAB 2: ENGAJAMENTO & ANTI-CHURN */}
      {subTab === 'engagement' && (
        <div className="c89-superadmin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Painel Anti-Churn & Frequência
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '1.5rem' }}>
            Identifique alunos inativos antes que o pagamento seja interrompido.
          </p>

          {engagementMetrics && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'rgba(129, 216, 208, 0.1)', border: '1px solid rgba(129, 216, 208, 0.3)', padding: '1rem', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.8rem', color: '#81D8D0', fontWeight: 700 }}>Alunos Ativos (≤3d)</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#81D8D0' }}>{engagementMetrics.activeCount}</div>
              </div>

              <div style={{ background: 'rgba(129, 216, 208, 0.1)', border: '1px solid rgba(129, 216, 208, 0.3)', padding: '1rem', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.8rem', color: '#81D8D0', fontWeight: 700 }}>Moderados (≤7d)</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#81D8D0' }}>{engagementMetrics.moderateCount}</div>
              </div>

              <div style={{ background: 'rgba(251, 146, 60, 0.1)', border: '1px solid rgba(251, 146, 60, 0.3)', padding: '1rem', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.8rem', color: '#FB923C', fontWeight: 700 }}>Em Risco (7-14d)</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FB923C' }}>{engagementMetrics.atRiskCount}</div>
              </div>

              <div style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '1rem', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.8rem', color: '#EF4444', fontWeight: 700 }}>Abandono (+14d)</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#EF4444' }}>{engagementMetrics.abandonedCount}</div>
              </div>
            </div>
          )}

          <h4 style={{ fontSize: '1rem', fontWeight: 800, marginTop: '1.5rem', marginBottom: '0.75rem' }}>
            Lista de Alunos Inativos Que Exigem Ação Impartida
          </h4>

          <table className="c89-table">
            <thead>
              <tr>
                <th>Aluno</th>
                <th>Dias Inativo</th>
                <th>Ofensiva (Streak)</th>
                <th>Cursos / Aulas Assistidas</th>
                <th>Status Operacional</th>
                <th>Ações de Presença & Resgate</th>
              </tr>
            </thead>
            <tbody>
              {atRiskStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: '#94A3B8', padding: '2rem' }}>
                    Excelente! Todos os alunos estão com a frequência em dia. 🎉
                  </td>
                </tr>
              ) : (
                atRiskStudents.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{s.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{s.email}</div>
                    </td>
                    <td>
                      <strong style={{ color: s.daysInactive > 14 ? '#EF4444' : '#FB923C' }}>
                        {s.daysInactive === 999 ? 'Nunca acessou' : `${s.daysInactive} dia(s)`}
                      </strong>
                    </td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#C9D3D6', fontWeight: 700 }}>
                        <Flame size={14} /> {s.streak}d
                      </span>
                    </td>
                    <td>
                      <strong>{s.coursesEnrolled}</strong> curso(s) / <strong style={{ color: '#81D8D0' }}>{s.lessonsCompleted}</strong> aula(s)
                    </td>
                    <td>
                      <span className={`badge ${s.status === 'ABANDONED' ? 'badge-pending' : 'badge-active'}`}>
                        {s.status === 'ABANDONED' ? 'ABANDONO (+14d)' : 'EM RISCO (7d)'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                        <button
                          className="c89-action-btn-success"
                          onClick={() => handleMarkAttendance(s.id, 'PRESENT')}
                          title="Dar Presença Manualmente para este Aluno"
                          style={{ padding: '0.3rem 0.5rem', fontSize: '0.7rem' }}
                        >
                          🟢 Presença
                        </button>

                        <a
                          href={`mailto:${s.email}?subject=Sentimos%20sua%20falta%20no%20Clube%2089!&body=Ol%C3%A1%20${encodeURIComponent(s.name)},%20notamos%20que%20voc%C3%AA%20est%C3%A1%20h%C3%A1%20alguns%20dias%20sem%20treinar.`}
                          style={{
                            background: 'rgba(129, 216, 208, 0.2)',
                            color: '#A6E5DF',
                            border: '1px solid rgba(129, 216, 208, 0.4)',
                            padding: '0.3rem 0.6rem',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                            display: 'inline-block',
                          }}
                        >
                          📩 Resgate
                        </a>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL CADASTRAR NOVO ALUNO */}
      {showCreateModal && (
        <div className="c89-modal-overlay">
          <div className="c89-modal-card" style={{ maxWidth: '440px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.4rem', textAlign: 'center' }}>
              Cadastrar Novo Aluno
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#94A3B8', textAlign: 'center', marginBottom: '1.25rem' }}>
              Insira os dados do aluno para criar o acesso imediato à plataforma Clube 89.
            </p>

            <form onSubmit={handleCreateStudent} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="c89-form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Nome Completo do Aluno</label>
                <input
                  type="text"
                  placeholder="Ex: Carlos Silva"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  required
                />
              </div>

              <div className="c89-form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>E-mail</label>
                <input
                  type="email"
                  placeholder="aluno@email.com"
                  value={newStudentEmail}
                  onChange={(e) => setNewStudentEmail(e.target.value)}
                  required
                />
              </div>

              <div className="c89-form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Senha de Acesso Inicial</label>
                <input
                  type="text"
                  value={newStudentPassword}
                  onChange={(e) => setNewStudentPassword(e.target.value)}
                  minLength={6}
                  placeholder="Mínimo 6 caracteres"
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                <button
                  type="button"
                  className="c89-action-btn-danger"
                  style={{ flex: 1, padding: '0.6rem' }}
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="c89-action-btn-success"
                  style={{ flex: 1, padding: '0.6rem' }}
                >
                  Confirmar Cadastro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
