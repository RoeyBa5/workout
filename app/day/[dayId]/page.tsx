'use client';

import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getWorkoutDay, getExercisesForWeek, getWeekConfig } from '@/lib/program';
import ExerciseCard from '@/components/ExerciseCard';
import { Suspense } from 'react';

function DayContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  
  const dayId = params.dayId as string;
  const weekNumber = parseInt(searchParams.get('week') || '1', 10);
  
  const day = getWorkoutDay(dayId);
  const weekConfig = getWeekConfig(weekNumber);

  if (!day) {
    return (
      <div className="px-4 py-6 max-w-lg mx-auto">
        <div className="text-center">
          <p className="text-[var(--muted)]">Workout day not found</p>
          <Link href="/" className="text-[var(--accent)] mt-4 block">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const exercises = getExercisesForWeek(day, weekNumber);

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/"
          className="w-10 h-10 flex items-center justify-center bg-[var(--card)] border border-[var(--border)] rounded-lg hover:bg-[var(--card-hover)] transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex-1">
          <h1 className="text-xl font-bold">{day.name}</h1>
          <p className="text-sm text-[var(--muted)]">{day.focus}</p>
        </div>
      </div>

      {/* Week info bar */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 mb-6 flex items-center justify-between">
        <div>
          <span className="text-[var(--muted)] text-sm">Week {weekNumber}</span>
          <span className="mx-2 text-[var(--border)]">•</span>
          <span className="text-[var(--accent)] font-medium">{weekConfig.reps} reps</span>
        </div>
        <div className="text-sm text-[var(--muted)]">
          Rest: {weekConfig.rest}
        </div>
      </div>

      {/* Exercises */}
      <div className="space-y-3">
        {exercises.map((exercise, index) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            weekNumber={weekNumber}
            dayId={dayId}
            index={index}
          />
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 text-center text-sm text-[var(--muted)]">
        <p>{exercises.filter(e => !e.isCore).length} exercises + {exercises.filter(e => e.isCore).length} core movements</p>
        <p className="mt-1">Estimated time: 45-60 minutes</p>
      </div>
    </div>
  );
}

export default function DayPage() {
  return (
    <Suspense fallback={
      <div className="px-4 py-6 max-w-lg mx-auto">
        <div className="animate-pulse">
          <div className="h-10 bg-[var(--card)] rounded-lg mb-6"></div>
          <div className="h-16 bg-[var(--card)] rounded-xl mb-6"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-20 bg-[var(--card)] rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    }>
      <DayContent />
    </Suspense>
  );
}

