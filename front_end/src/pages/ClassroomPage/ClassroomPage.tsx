import React from 'react';
import './ClassroomPage.css';
import { VideoPlayer } from '../../components/VideoPlayer/VideoPlayer';
import { LessonSidebar } from '../../components/LessonSidebar/LessonSidebar';
import { ArrowLeft } from 'lucide-react';

interface ClassroomPageProps {
  courseDetails: any;
  activeLesson: any;
  onBackToMyCourses: () => void;
  onSelectLesson: (lesson: any) => void;
  onToggleLessonProgress: (lessonId: string) => void;
}

export const ClassroomPage: React.FC<ClassroomPageProps> = ({
  courseDetails,
  activeLesson,
  onBackToMyCourses,
  onSelectLesson,
  onToggleLessonProgress,
}) => {
  return (
    <div className="c89-classroom-container">
      <button
        className="c89-nav-btn"
        onClick={onBackToMyCourses}
        style={{ width: 'fit-content' }}
      >
        <ArrowLeft size={16} /> Voltar para Meus Cursos
      </button>

      <div className="c89-classroom-layout">
        <div>
          {activeLesson ? (
            <>
              <VideoPlayer youtubeVideoId={activeLesson.youtubeVideoId} title={activeLesson.title} />
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '1.25rem' }}>{activeLesson.title}</h2>
              <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                {courseDetails.title}
              </p>
            </>
          ) : (
            <div style={{ background: '#000', aspectRatio: '16/9', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94A3B8' }}>
              Selecione uma aula no menu lateral
            </div>
          )}
        </div>

        <LessonSidebar
          modules={courseDetails.modules || []}
          activeLessonId={activeLesson?.id}
          onSelectLesson={(lesson) => onSelectLesson(lesson)}
          onToggleProgress={(lessonId) => onToggleLessonProgress(lessonId)}
        />
      </div>
    </div>
  );
};
