'use client';

export default function LessonContent({ lesson, phaseId, lessonId }) {
  if (!lesson) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Lesson not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8">
        <div className="text-sm text-zinc-500 mb-2">
          Phase {phaseId} / Lesson {lessonId}
        </div>
        <h1 className="text-4xl font-bold mb-4 text-zinc-900 dark:text-zinc-100">
          {lesson.title}
        </h1>
      </div>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-lg p-6 mb-8 border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
            Topics Covered
          </h2>
          <ul className="space-y-2">
            {lesson.topics.map((topic, index) => (
              <li key={index} className="text-zinc-700 dark:text-zinc-300 flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          {lesson.content && lesson.content.map((section, index) => (
            <div key={index} className="space-y-4">
              {section.title && (
                <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                  {section.title}
                </h2>
              )}
              
              {section.description && (
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {section.description}
                </p>
              )}

              {section.code && (
                <div className="bg-zinc-900 rounded-lg p-4 overflow-x-auto">
                  <pre className="text-zinc-100 text-sm">
                    <code>{section.code}</code>
                  </pre>
                </div>
              )}

              {section.examples && section.examples.length > 0 && (
                <div className="space-y-4">
                  {section.examples.map((example, exIndex) => (
                    <div key={exIndex} className="bg-zinc-50 dark:bg-zinc-900 rounded-lg p-4 border border-zinc-200 dark:border-zinc-800">
                      {example.title && (
                        <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-100">
                          {example.title}
                        </h3>
                      )}
                      {example.description && (
                        <p className="text-zinc-700 dark:text-zinc-300 mb-3">
                          {example.description}
                        </p>
                      )}
                      {example.code && (
                        <div className="bg-zinc-900 rounded-lg p-4 overflow-x-auto">
                          <pre className="text-zinc-100 text-sm">
                            <code>{example.code}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {section.bulletPoints && (
                <ul className="space-y-2 list-disc list-inside text-zinc-700 dark:text-zinc-300">
                  {section.bulletPoints.map((point, bpIndex) => (
                    <li key={bpIndex}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

