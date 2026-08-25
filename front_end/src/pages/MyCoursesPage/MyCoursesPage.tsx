import React from 'react';
import './MyCoursesPage.css';
import { Award, BookOpen } from 'lucide-react';

interface MyCoursesPageProps {
  myCourses: any[];
  onOpenPlayer: (courseId: string) => void;
  onGoToVitrine: () => void;
}

export const MyCoursesPage: React.FC<MyCoursesPageProps> = ({
  myCourses,
  onOpenPlayer,
  onGoToVitrine,
}) => {
  return (
    <div className="c89-my-courses-container">
      <h1 style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Award color="#00F5D4" /> Meus Cursos Adquiridos
      </h1>

      {myCourses.length === 0 ? (
        <div className="c89-empty-state">
          <BookOpen size={48} color="#94A3B8" />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Você ainda não possui nenhum curso cadastrado</h3>
          <p style={{ color: '#94A3B8' }}>Explore nossa vitrine de infoprodutos e adquira seu primeiro curso!</p>
          <button className="c89-login-btn" onClick={onGoToVitrine}>
            Explorar Cursos
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {myCourses.map((mc) => (
            <div key={mc.id} className="c89-course-card" style={{ padding: '1.25rem' }}>
              <img src={mc.coverUrl} alt={mc.title} style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>{mc.title}</h3>
              <div style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '1rem' }}>
                {mc.completedLessons} de {mc.totalLessons} aulas concluídas ({mc.progressPercent}%)
              </div>
              <div className="c89-progress-bar-bg" style={{ marginBottom: '1rem' }}>
                <div className="c89-progress-bar-fill" style={{ width: `${mc.progressPercent}%` }} />
              </div>
              <button className="c89-btn-access" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => onOpenPlayer(mc.id)}>
                Continuar Curso
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
