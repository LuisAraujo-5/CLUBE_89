import React from 'react';
import './VitrinePage.css';
import { CourseCard } from '../../components/CourseCard/CourseCard';
import { Sparkles } from 'lucide-react';

interface VitrinePageProps {
  courses: any[];
  currentUser: any;
  onOpenLogin: () => void;
  onOpenPlayer: (courseId: string) => void;
  onBuyCourse: (course: any) => void;
}

export const VitrinePage: React.FC<VitrinePageProps> = ({
  courses,
  currentUser,
  onOpenLogin,
  onOpenPlayer,
  onBuyCourse,
}) => {
  return (
    <div className="c89-vitrine-container">
      <div className="c89-banner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="c89-badge-owned" style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#6366F1' }}>
              <Sparkles size={12} style={{ display: 'inline', marginRight: '4px' }} /> Plataforma LMS CLUBE 89
            </span>
            <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Vídeos no YouTube & Stone Checkout</span>
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Explore Nossos Cursos & Infoprodutos</h1>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem', marginTop: '4px' }}>
            Conteúdos exclusivos gravados em alta definição para acelerar o seu desenvolvimento.
          </p>
        </div>

        {!currentUser && (
          <button className="c89-login-btn" onClick={onOpenLogin}>
            Entrar na Plataforma
          </button>
        )}
      </div>

      <div className="c89-vitrine-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onAccess={(id) => onOpenPlayer(id)}
            onBuy={() => onBuyCourse(course)}
          />
        ))}
      </div>
    </div>
  );
};
