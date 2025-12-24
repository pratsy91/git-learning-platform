'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { curriculum } from '../data/curriculum';

export default function Navigation() {
  const pathname = usePathname();
  const [expandedPhases, setExpandedPhases] = useState({ 1: true });

  const togglePhase = (phaseId) => {
    setExpandedPhases(prev => ({
      ...prev,
      [phaseId]: !prev[phaseId]
    }));
  };

  const isActive = (phaseId, lessonId) => {
    if (lessonId) {
      return pathname === `/phase/${phaseId}/lesson/${lessonId}`;
    }
    return pathname === `/phase/${phaseId}`;
  };

  return (
    <nav className="w-64 bg-zinc-900 text-zinc-100 h-screen overflow-y-auto fixed left-0 top-0 border-r border-zinc-800">
      <div className="p-6">
        <Link href="/" className="text-2xl font-bold text-white hover:text-zinc-300 transition">
          GitHub Mastery
        </Link>
      </div>
      
      <div className="px-4 pb-4">
        {curriculum.phases.map((phase) => (
          <div key={phase.id} className="mb-2">
            <button
              onClick={() => togglePhase(phase.id)}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between hover:bg-zinc-800 transition ${
                expandedPhases[phase.id] ? 'bg-zinc-800' : ''
              }`}
            >
              <span className="font-semibold text-sm">
                Phase {phase.id}: {phase.title}
              </span>
              <span className="text-zinc-400">
                {expandedPhases[phase.id] ? '▼' : '▶'}
              </span>
            </button>
            
            {expandedPhases[phase.id] && (
              <div className="ml-4 mt-1 space-y-1">
                {phase.lessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`/phase/${phase.id}/lesson/${lesson.id}`}
                    className={`block px-3 py-2 rounded-lg text-sm transition ${
                      isActive(phase.id, lesson.id)
                        ? 'bg-blue-600 text-white'
                        : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
                    }`}
                  >
                    {lesson.id}. {lesson.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}

