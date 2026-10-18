import React from 'react';
import './LessonSidebar.css';
import { Check, Play, Clock } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  youtubeVideoId: string;
  duration?: string;
  completed: boolean;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface LessonSidebarProps {
  modules: Module[];
  activeLessonId: string;
  onSelectLesson: (lesson: Lesson) => void;
  onToggleProgress: (lessonId: string) => void;
}

export const LessonSidebar: React.FC<LessonSidebarProps> = ({
  modules,
  activeLessonId,
  onSelectLesson,
  onToggleProgress,
}) => {
  const allLessons = modules.flatMap((m) => m.lessons);
  const total = allLessons.length;
  const completedCount = allLessons.filter((l) => l.completed).length;
  const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <aside className="c89-lesson-sidebar">
      <div className="c89-progress-box">
        <div className="c89-progress-header">
          <span>Progresso do Curso</span>
          <span style={{ color: '#81D8D0' }}>{percent}%</span>
        </div>
        <div className="c89-progress-bar-bg">
          <div className="c89-progress-bar-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {modules.map((module) => (
        <div key={module.id} className="c89-module-group">
          <div className="c89-module-title">{module.title}</div>
          {module.lessons.map((lesson) => {
            const isActive = lesson.id === activeLessonId;
            return (
              <div
                key={lesson.id}
                className={`c89-lesson-item ${isActive ? 'active' : ''}`}
                onClick={() => onSelectLesson(lesson)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    className={`c89-checkbox ${lesson.completed ? 'checked' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleProgress(lesson.id);
                    }}
                    title={lesson.completed ? 'Marcar como não concluída' : 'Marcar como concluída'}
                  >
                    {lesson.completed && <Check size={12} />}
                  </button>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{lesson.title}</div>
                    {lesson.duration && (
                      <div style={{ fontSize: '0.725rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={10} /> {lesson.duration}
                      </div>
                    )}
                  </div>
                </div>
                {isActive && <Play size={14} color="#81D8D0" />}
              </div>
            );
          })}
        </div>
      ))}
    </aside>
  );
};
