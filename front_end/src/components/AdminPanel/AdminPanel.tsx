import React, { useEffect, useState } from 'react';
import './AdminPanel.css';
import { Gift, DollarSign, Video, BookOpen, Layers } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [salesReport, setSalesReport] = useState<any>(null);

  // Formulário de Novo Curso
  const [newCourse, setNewCourse] = useState({ title: '', description: '', price: '', coverUrl: '', isFree: false });

  // Formulário de Novo Módulo
  const [newModule, setNewModule] = useState({ courseId: '', title: '' });

  // Formulário de Nova Aula (URL do YouTube - Regra #14)
  const [newLesson, setNewLesson] = useState({ moduleId: '', title: '', youtubeUrl: '', duration: '' });

  // Formulário de Liberação de Cortesia (Regra #15)
  const [courtesy, setCourtesy] = useState({ userEmail: '', courseId: '' });

  const loadData = async () => {
    try {
      const [coursesRes, reportRes] = await Promise.all([
        fetch('http://localhost:3333/api/courses'),
        fetch('http://localhost:3333/api/admin/sales-report'),
      ]);
      const coursesData = await coursesRes.json();
      const reportData = await reportRes.json();
      setCourses(coursesData);
      setSalesReport(reportData);
    } catch (err) {
      console.error('Error loading admin data:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourse.title) return alert('Informe o título');
    await fetch('http://localhost:3333/api/admin/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCourse),
    });
    alert('Curso cadastrado com sucesso!');
    setNewCourse({ title: '', description: '', price: '', coverUrl: '', isFree: false });
    loadData();
  };

  const handleCreateModule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModule.courseId || !newModule.title) return alert('Preencha os campos');
    await fetch('http://localhost:3333/api/admin/modules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newModule),
    });
    alert('Módulo adicionado com sucesso!');
    setNewModule({ courseId: '', title: '' });
    loadData();
  };

  const handleCreateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLesson.moduleId || !newLesson.title || !newLesson.youtubeUrl) return alert('Preencha os campos');
    await fetch('http://localhost:3333/api/admin/lessons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newLesson),
    });
    alert('Aula cadastrada com suporte a YouTube!');
    setNewLesson({ moduleId: '', title: '', youtubeUrl: '', duration: '' });
    loadData();
  };

  const handleGrantCourtesy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courtesy.userEmail || !courtesy.courseId) return alert('Preencha os campos');
    const res = await fetch('http://localhost:3333/api/admin/courtesy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(courtesy),
    });
    if (res.ok) {
      alert('Acesso cortesia concedido no banco de dados!');
      setCourtesy({ userEmail: '', courseId: '' });
      loadData();
    } else {
      const data = await res.json();
      alert(data.error || 'Erro ao conceder cortesia');
    }
  };

  return (
    <div className="c89-admin-container">
      {/* Cabeçalho do Personal Trainer */}
      <div className="c89-admin-card" style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen color="#6366F1" /> Painel de Gestão do Personal Trainer
        </h2>
        <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
          Organize módulos de treino, cadastre aulas com vídeos do YouTube e libere cortesias de acesso para seus alunos.
        </p>
      </div>

      <div className="c89-admin-grid">
        {/* Cadastrar Novo Curso */}
        <div className="c89-admin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <BookOpen color="#6366F1" size={18} /> Cadastrar Novo Curso
          </h3>
          <form onSubmit={handleCreateCourse}>
            <div className="c89-form-group">
              <label>Título do Curso</label>
              <input type="text" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} required />
            </div>
            <div className="c89-form-group">
              <label>Descrição</label>
              <textarea rows={2} value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })} />
            </div>
            <div className="c89-form-group">
              <label>Preço (R$)</label>
              <input type="number" step="0.01" value={newCourse.price} onChange={(e) => setNewCourse({ ...newCourse, price: e.target.value })} required />
            </div>
            <div className="c89-form-group">
              <label>URL da Capa</label>
              <input type="text" value={newCourse.coverUrl} onChange={(e) => setNewCourse({ ...newCourse, coverUrl: e.target.value })} placeholder="https://..." />
            </div>
            <button className="c89-btn-submit" type="submit">Criar Curso</button>
          </form>
        </div>

        {/* Cadastrar Novo Módulo */}
        <div className="c89-admin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Layers color="#A855F7" size={18} /> Cadastrar Módulo
          </h3>
          <form onSubmit={handleCreateModule}>
            <div className="c89-form-group">
              <label>Selecione o Curso</label>
              <select value={newModule.courseId} onChange={(e) => setNewModule({ ...newModule, courseId: e.target.value })} required>
                <option value="">Selecione um curso...</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div className="c89-form-group">
              <label>Título do Módulo</label>
              <input type="text" value={newModule.title} onChange={(e) => setNewModule({ ...newModule, title: e.target.value })} placeholder="ex: Módulo 1 - Fundamentos" required />
            </div>
            <button className="c89-btn-submit" type="submit">Adicionar Módulo</button>
          </form>
        </div>

        {/* Cadastrar Aula (Regra #14 - YouTube) */}
        <div className="c89-admin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Video color="#38BDF8" size={18} /> Cadastrar Aula (URL do YouTube)
          </h3>
          <form onSubmit={handleCreateLesson}>
            <div className="c89-form-group">
              <label>Selecione o Módulo</label>
              <select value={newLesson.moduleId} onChange={(e) => setNewLesson({ ...newLesson, moduleId: e.target.value })} required>
                <option value="">Selecione o módulo...</option>
                {courses.flatMap((c) => c.modules || []).map((m: any) => (
                  <option key={m.id} value={m.id}>{m.title}</option>
                ))}
              </select>
            </div>
            <div className="c89-form-group">
              <label>Título da Aula</label>
              <input type="text" value={newLesson.title} onChange={(e) => setNewLesson({ ...newLesson, title: e.target.value })} required />
            </div>
            <div className="c89-form-group">
              <label>URL do Vídeo no YouTube</label>
              <input type="text" value={newLesson.youtubeUrl} onChange={(e) => setNewLesson({ ...newLesson, youtubeUrl: e.target.value })} placeholder="https://www.youtube.com/watch?v=..." required />
            </div>
            <div className="c89-form-group">
              <label>Duração Estimada</label>
              <input type="text" value={newLesson.duration} onChange={(e) => setNewLesson({ ...newLesson, duration: e.target.value })} placeholder="ex: 15 min" />
            </div>
            <button className="c89-btn-submit" type="submit">Cadastrar Aula no YouTube</button>
          </form>
        </div>

        {/* Liberação Manual de Cortesia (Regra #15) */}
        <div className="c89-admin-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Gift color="#FF5E36" size={18} /> Liberação Manual de Cortesia
          </h3>
          <form onSubmit={handleGrantCourtesy}>
            <div className="c89-form-group">
              <label>E-mail do Aluno</label>
              <input type="email" value={courtesy.userEmail} onChange={(e) => setCourtesy({ ...courtesy, userEmail: e.target.value })} placeholder="aluno@clube89.com" required />
            </div>
            <div className="c89-form-group">
              <label>Selecione o Curso</label>
              <select value={courtesy.courseId} onChange={(e) => setCourtesy({ ...courtesy, courseId: e.target.value })} required>
                <option value="">Selecione um curso...</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <button className="c89-btn-submit" type="submit" style={{ background: 'linear-gradient(135deg, #FF5E36, #E04822)' }}>
              Conceder Acesso Gratuito
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
