import React from 'react';
import './CourseCard.css';
import { PlayCircle, ShoppingBag, CheckCircle, Gift } from 'lucide-react';

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    price: number;
    coverUrl: string;
    isFree: boolean;
    hasAccess: boolean;
    totalLessons?: number;
    progressPercent?: number;
  };
  onAccess: (courseId: string) => void;
  onBuy: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onAccess, onBuy }) => {
  return (
    <div className="c89-course-card">
      <img src={course.coverUrl} alt={course.title} className="c89-course-cover" />
      <div className="c89-course-body">
        <div className="c89-course-header">
          {course.hasAccess ? (
            <span className="c89-badge-owned">
              <CheckCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />
              Adquirido
            </span>
          ) : course.isFree ? (
            <span className="c89-badge-free">
              <Gift size={12} style={{ display: 'inline', marginRight: '4px' }} />
              Gratuito
            </span>
          ) : (
            <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Disp. para Compra</span>
          )}
        </div>

        <h3 className="c89-course-title">{course.title}</h3>
        <p className="c89-course-desc">{course.description}</p>

        <div className="c89-course-footer">
          <div className="c89-course-price">
            {course.isFree ? 'R$ 0,00' : `R$ ${course.price.toFixed(2).replace('.', ',')}`}
          </div>

          {course.hasAccess ? (
            <button className="c89-btn-access" onClick={() => onAccess(course.id)}>
              <PlayCircle size={16} style={{ display: 'inline', marginRight: '6px' }} />
              Acessar
            </button>
          ) : (
            <button className="c89-btn-buy" onClick={() => onBuy(course.id)}>
              <ShoppingBag size={16} style={{ display: 'inline', marginRight: '6px' }} />
              Comprar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
