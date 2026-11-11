import React, { useEffect, useState } from 'react';
import './SuperAdminPage.css';
import { api } from '../../services/api';
import { Users, CreditCard, BookOpen, ShieldAlert, Trash2, CheckCircle2, XCircle, RefreshCw, Activity, Flame, UserPlus, KeyRound } from 'lucide-react';

const paymentStatusLabel: Record<string, string> = {
  PENDING: 'Pendente',
  APPROVED: 'Aprovado',
  CANCELLED: 'Cancelado',
  REFUNDED: 'Estornado',
};

export const SuperAdminPage: React.FC = () => {
  const [subTab, setSubTab] = useState<'users' | 'payments' | 'courses' | 'engagement'>('users');

  // Data states
  const [users, setUsers] = useState<any[]>([]);
  const [paymentsData, setPaymentsData] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [engagementMetrics, setEngagementMetrics] = useState<any>(null);
  const [atRiskStudents, setAtRiskStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Modal Novo Aluno
  const [showCreateStudentModal, setShowCreateStudentModal] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentEmail, setNewStudentEmail] = useState('');
  const [newStudentPassword, setNewStudentPassword] = useState('');

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createStudent(newStudentName, newStudentEmail, newStudentPassword);
      alert('Aluno cadastrado com sucesso!');
      setShowCreateStudentModal(false);
      setNewStudentName('');
      setNewStudentEmail('');
      setNewStudentPassword('');
      loadUsers();
    } catch (err: any) {
      alert(err.message || 'Erro ao cadastrar aluno');
    }
  };

  const loadUsers = async () => {
    try {
      const data = await api.getSuperadminUsers();
      setUsers(data);
    } catch (err) {
      console.error('Error loading superadmin users:', err);
    }
  };

  const loadPayments = async () => {
    try {
      const data = await api.getSuperadminPayments();
      setPaymentsData(data);
    } catch (err) {
      console.error('Error loading superadmin payments:', err);
    }
  };

  const loadCourses = async () => {
    try {
      const data = await api.getCourses();
      setCourses(data);
    } catch (err) {
      console.error('Error loading superadmin courses:', err);
    }
  };

  const loadEngagement = async () => {
    try {
      const [metrics, atRisk] = await Promise.all([
        api.getSuperadminEngagement(),
        api.getSuperadminAtRiskStudents(),
      ]);
      setEngagementMetrics(metrics);
      setAtRiskStudents(atRisk);
    } catch (err) {
      console.error('Error loading engagement metrics:', err);
    }
  };

  const refreshAll = () => {
    setLoading(true);
    Promise.all([loadUsers(), loadPayments(), loadCourses(), loadEngagement()]).finally(() => setLoading(false));
  };

  useEffect(() => {
    refreshAll();
  }, []);

  // Handlers
  const handleUpdateRole = async (userId: string, role: string) => {
    try {
      await api.updateUserRole(userId, role);
      alert('Nível de acesso atualizado com sucesso!');
      loadUsers();
    } catch (err: any) {
      alert(err.message || 'Erro ao alterar nível de acesso');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Tem certeza que deseja excluir esta conta de usuário?')) return;
    try {
      await api.deleteUser(userId);
      alert('Usuário removido!');
      loadUsers();
    } catch (err: any) {
      alert(err.message || 'Erro ao excluir usuário');
    }
  };

  // Gera um link de nova senha para o proprietário mandar ao aluno (ex.: WhatsApp)
  const handleGenerateResetLink = async (user: any) => {
    try {
      const { link, expiresInMinutes } = await api.generateResetLink(user.id);
      const copied = await navigator.clipboard?.writeText(link).then(() => true).catch(() => false);
      if (copied) {
        alert(`Link de nova senha de ${user.name} copiado! Envie para o aluno. Ele vale por ${expiresInMinutes} minutos e só pode ser usado uma vez.`);
      } else {
        window.prompt(`Copie o link de nova senha de ${user.name} (vale por ${expiresInMinutes} minutos):`, link);
      }
    } catch (err: any) {
      alert(err.message || 'Erro ao gerar link de nova senha');
    }
  };

  const handleUpdatePaymentStatus = async (purchaseId: string, status: string) => {
    try {
      await api.updatePaymentStatus(purchaseId, status);
      alert(`Status da transação alterado para ${status}! O acesso ao curso foi atualizado no banco.`);
      loadPayments();
      loadUsers();
    } catch (err: any) {
      alert(err.message || 'Erro ao atualizar status da transação');
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (!confirm('Tem certeza que deseja excluir este curso e todo o seu conteúdo?')) return;
    try {
      await api.deleteCourse(courseId);
      alert('Curso excluído com sucesso!');
      loadCourses();
    } catch (err: any) {
      alert(err.message || 'Erro ao excluir curso');
    }
  };

  const handleDeleteModule = async (moduleId: string) => {
    if (!confirm('Deseja excluir este módulo?')) return;
    try {
      await api.deleteModule(moduleId);
      alert('Módulo excluído!');
      loadCourses();
    } catch (err: any) {
      alert(err.message || 'Erro ao excluir módulo');
    }
  };

  const handleMarkAttendance = async (userId: string, status: 'PRESENT' | 'ABSENT') => {
    try {
      const res = await api.markAttendance(userId, status);
      alert(res.message);
      refreshAll();
    } catch (err: any) {
      alert(err.message || 'Erro ao registrar presença/falta');
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    if (!confirm('Deseja excluir esta aula?')) return;
    try {
      await api.deleteLesson(lessonId);
      alert('Aula excluída!');
      loadCourses();
    } catch (err: any) {
      alert(err.message || 'Erro ao excluir aula');
    }
  };

  return (
    <div className="c89-superadmin-container">
      {/* Header Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <ShieldAlert color="#81D8D0" size={18} />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#81D8D0', textTransform: 'uppercase' }}>
              Painel do Proprietário & Gestão Executiva
            </span>
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Controle de Faturamento, Equipe & Governança CLUBE 89</h1>
        </div>

        <button className="c89-superadmin-tab" onClick={refreshAll} disabled={loading}>
          <RefreshCw size={16} /> {loading ? 'Atualizando...' : 'Atualizar Dados'}
        </button>
      </div>

      {/* Sub-nav Tabs */}
      <div className="c89-superadmin-nav">
        <button
          className={`c89-superadmin-tab ${subTab === 'users' ? 'active' : ''}`}
          onClick={() => setSubTab('users')}
        >
          <Users size={18} /> Gerenciar Usuários ({users.length})
        </button>

        <button
          className={`c89-superadmin-tab ${subTab === 'payments' ? 'active' : ''}`}
          onClick={() => setSubTab('payments')}
        >
          <CreditCard size={18} /> Pagamentos (PIX e cartão)
        </button>

        <button
          className={`c89-superadmin-tab ${subTab === 'courses' ? 'active' : ''}`}
          onClick={() => setSubTab('courses')}
        >
          <BookOpen size={18} /> Gerenciar Cursos & Conteúdo
        </button>

        <button
          className={`c89-superadmin-tab ${subTab === 'engagement' ? 'active' : ''}`}
          onClick={() => setSubTab('engagement')}
        >
          <Activity size={18} /> Engajamento & Anti-Churn ({atRiskStudents.length} em risco)
        </button>
      </div>

      {/* SUB-TAB 1: GESTÃO DE USUÁRIOS */}
      {subTab === 'users' && (
        <div className="c89-superadmin-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                Diretório Global de Usuários
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                Gerencie o nível de acesso de cada conta, cadastre novos alunos e acompanhe estatísticas.
              </p>
            </div>

            <button
              className="c89-action-btn-success"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0.5rem 0.85rem', fontSize: '0.85rem' }}
              onClick={() => setShowCreateStudentModal(true)}
            >
              <UserPlus size={16} /> Cadastrar Novo Aluno
            </button>
          </div>

          <table className="c89-table">
            <thead>
              <tr>
                <th>Nome / E-mail</th>
                <th>Data de Cadastro</th>
                <th>Cursos Adquiridos</th>
                <th>Sessões Ativas</th>
                <th>Nível de Acesso (Role)</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{u.name}</div>
                    <div style={{ fontSize: '0.775rem', color: '#94A3B8' }}>{u.email}</div>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString('pt-BR')}</td>
                  <td><strong style={{ color: '#81D8D0' }}>{u.coursesOwned}</strong> curso(s)</td>
                  <td>{u.activeSessions} dispositivo(s)</td>
                  <td>
                    <select
                      className="c89-role-select"
                      value={u.role}
                      onChange={(e) => handleUpdateRole(u.id, e.target.value)}
                    >
                      <option value="ALUNO">ALUNO</option>
                      <option value="ADMIN">ADMIN</option>
                      <option value="SUPERADMIN">SUPERADMIN</option>
                    </select>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                      {u.role === 'ALUNO' && (
                        <>
                          <button
                            className="c89-action-btn-success"
                            onClick={() => handleMarkAttendance(u.id, 'PRESENT')}
                            title="Marcar Presença do Aluno no Treino de Hoje"
                            style={{ padding: '0.3rem 0.5rem', fontSize: '0.7rem' }}
                          >
                            🟢 Presença
                          </button>
                          <button
                            className="c89-action-btn-danger"
                            onClick={() => handleMarkAttendance(u.id, 'ABSENT')}
                            title="Marcar Falta no Treino de Hoje"
                            style={{ padding: '0.3rem 0.5rem', fontSize: '0.7rem' }}
                          >
                            🔴 Falta
                          </button>
                        </>
                      )}
                      <button
                        className="c89-nav-btn"
                        onClick={() => handleGenerateResetLink(u)}
                        title="Gerar link para o usuário criar uma nova senha"
                        style={{ padding: '0.3rem 0.5rem', fontSize: '0.7rem' }}
                      >
                        <KeyRound size={14} /> Nova senha
                      </button>
                      <button
                        className="c89-action-btn-danger"
                        onClick={() => handleDeleteUser(u.id)}
                        title="Excluir Conta"
                        style={{ padding: '0.3rem 0.5rem', fontSize: '0.7rem' }}
                      >
                        <Trash2 size={12} style={{ display: 'inline', marginRight: '2px' }} /> Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SUB-TAB 2: GESTÃO DE PAGAMENTOS STONE */}
      {subTab === 'payments' && paymentsData && (
        <div className="c89-superadmin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Histórico de pagamentos
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '1.5rem' }}>
            Para cartão, procure o código da compra que o aluno mandou no WhatsApp e clique em Aprovar depois que a Stone confirmar o pagamento no app. Para PIX, confira o recebimento no banco.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px' }}>
              <div style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Receita Aprovada</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#81D8D0' }}>R$ {paymentsData.totalRevenue.toFixed(2).replace('.', ',')}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px' }}>
              <div style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Transações Totais</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#F8FAFC' }}>{paymentsData.totalTransactions}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px' }}>
              <div style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Aprovadas</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#81D8D0' }}>{paymentsData.approvedTransactions}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px' }}>
              <div style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Pendentes</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#81D8D0' }}>{paymentsData.pendingTransactions}</div>
            </div>
          </div>

          <table className="c89-table">
            <thead>
              <tr>
                <th>Código da compra</th>
                <th>Aluno</th>
                <th>Curso Comprado</th>
                <th>Valor / Método</th>
                <th>Status</th>
                <th>Ações de Gerenciamento</th>
              </tr>
            </thead>
            <tbody>
              {paymentsData.purchases.map((p: any) => (
                <tr key={p.id}>
                  <td><code style={{ fontSize: '0.75rem', color: '#81D8D0' }}>{p.stoneTransactionId}</code></td>
                  <td>
                    <div style={{ fontWeight: 700 }}>{p.user?.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{p.user?.email}</div>
                  </td>
                  <td>{p.course?.title}</td>
                  <td>
                    <strong style={{ color: '#81D8D0' }}>R$ {p.amount.toFixed(2).replace('.', ',')}</strong>
                    <div style={{ fontSize: '0.75rem', color: '#C9D3D6' }}>
                      {p.paymentMethod === 'CREDIT_CARD' ? 'Cartão (link Stone)' : 'PIX'}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${p.status === 'APPROVED' ? 'badge-active' : 'badge-pending'}`}>
                      {paymentStatusLabel[p.status] || p.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {p.status !== 'APPROVED' && (
                        <button
                          className="c89-action-btn-success"
                          onClick={() => handleUpdatePaymentStatus(p.id, 'APPROVED')}
                        >
                          <CheckCircle2 size={12} style={{ display: 'inline', marginRight: '4px' }} /> Aprovar
                        </button>
                      )}
                      {p.status === 'APPROVED' && (
                        <button
                          className="c89-action-btn-danger"
                          onClick={() => handleUpdatePaymentStatus(p.id, 'REFUNDED')}
                        >
                          <XCircle size={12} style={{ display: 'inline', marginRight: '4px' }} /> Estornar
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SUB-TAB 3: GESTÃO DE CURSOS E ESTRUTURA */}
      {subTab === 'courses' && (
        <div className="c89-superadmin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem' }}>
            Gerenciador de Estrutura de Cursos & Exclusões
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {courses.map((course) => (
              <div
                key={course.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{course.title}</h4>
                    <span style={{ fontSize: '0.8rem', color: '#81D8D0' }}>
                      {course.isFree ? 'Gratuito' : `R$ ${course.price.toFixed(2)}`}
                    </span>
                  </div>

                  <button className="c89-action-btn-danger" onClick={() => handleDeleteCourse(course.id)}>
                    <Trash2 size={14} style={{ display: 'inline', marginRight: '4px' }} /> Excluir Curso
                  </button>
                </div>

                {/* Módulos do Curso */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1rem', borderLeft: '2px solid rgba(129, 216, 208, 0.3)' }}>
                  {course.modules?.map((mod: any) => (
                    <div key={mod.id} style={{ background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <strong style={{ fontSize: '0.9rem', color: '#94A3B8' }}>{mod.title}</strong>
                        <button className="c89-action-btn-danger" style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }} onClick={() => handleDeleteModule(mod.id)}>
                          Excluir Módulo
                        </button>
                      </div>

                      {/* Aulas do Módulo */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', paddingLeft: '0.75rem' }}>
                        {mod.lessons?.map((l: any) => (
                          <div key={l.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                            <span>🎥 {l.title} <code style={{ fontSize: '0.7rem', color: '#7E8B91' }}>({l.youtubeVideoId})</code></span>
                            <button className="c89-action-btn-danger" style={{ padding: '0.15rem 0.4rem', fontSize: '0.675rem' }} onClick={() => handleDeleteLesson(l.id)}>
                              Excluir Aula
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: ENGAJAMENTO & ANTI-CHURN */}
      {subTab === 'engagement' && (
        <div className="c89-superadmin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Painel Anti-Churn & Engajamento dos Alunos
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '1.5rem' }}>
            Monitore a frequência de acesso dos alunos e aja preventivamente antes que a inatividade se converta em cancelamento.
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
                <th>Ação Recomendada</th>
              </tr>
            </thead>
            <tbody>
              {atRiskStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: '#94A3B8', padding: '2rem' }}>
                    Excelente! Nenhum aluno em risco de inatividade no momento. 🎉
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
      {showCreateStudentModal && (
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
                  onClick={() => setShowCreateStudentModal(false)}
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
