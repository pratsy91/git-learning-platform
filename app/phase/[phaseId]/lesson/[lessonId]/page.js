import { curriculum } from '../../../../data/curriculum';
import LessonContent from '../../../../components/LessonContent';
import { getLessonContent } from '../../../../data/lessonContent';

export default async function LessonPage({ params }) {
  const { phaseId: phaseIdParam, lessonId: lessonIdParam } = await params;
  const phaseId = parseInt(phaseIdParam);
  const lessonId = parseInt(lessonIdParam);
  
  const phase = curriculum.phases.find(p => p.id === phaseId);
  const lesson = phase?.lessons.find(l => l.id === lessonId);
  
  if (!lesson) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Lesson not found</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          The lesson you're looking for doesn't exist.
        </p>
      </div>
    );
  }

  const lessonContent = getLessonContent(phaseId, lessonId);
  const fullLesson = { ...lesson, content: lessonContent };

  return <LessonContent lesson={fullLesson} phaseId={phaseId} lessonId={lessonId} />;
}

