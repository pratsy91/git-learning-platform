import Link from 'next/link';
import { curriculum } from './data/curriculum';

export default function Home() {
  return (
    <div className="p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6 text-zinc-900 dark:text-zinc-100">
          GitHub Mastery
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
          A comprehensive learning platform to master GitHub and Git from fundamentals to advanced concepts. 
          Every method, concept, and topic is covered in detail.
        </p>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            Learning Path
          </h2>
          
          {curriculum.phases.map((phase) => (
            <div key={phase.id} className="bg-zinc-50 dark:bg-zinc-900 rounded-lg p-6 border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
                Phase {phase.id}: {phase.title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {phase.lessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`/phase/${phase.id}/lesson/${lesson.id}`}
                    className="block p-4 bg-white dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-blue-500 dark:hover:border-blue-500 transition"
                  >
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">
                      {lesson.id}. {lesson.title}
                    </div>
                    <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                      {lesson.topics.length} topics
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <h3 className="text-lg font-semibold mb-2 text-blue-900 dark:text-blue-100">
            Ready to Start?
          </h3>
          <p className="text-blue-800 dark:text-blue-200 mb-4">
            Begin your journey with Phase 1: Git Fundamentals. Click on any lesson to start learning.
          </p>
          <Link
            href="/phase/1/lesson/1"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Start Learning →
          </Link>
        </div>
      </div>
    </div>
  );
}
