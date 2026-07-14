'use client';

import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  getWorkoutDay,
  getExercisesForWeek,
  getWeekConfig,
  getPlan,
  getPlanForDay,
  getPlanPhase,
} from '@/lib/program';
import ExerciseCard from '@/components/ExerciseCard';
import { Suspense } from 'react';

function DayContent() {
  const params = useParams();
  const searchParams = useSearchParams();

  const dayId = params.dayId as string;
  const weekNumber = parseInt(searchParams.get('week') || '1', 10);

  const day = getWorkoutDay(dayId);
  // Resolve the plan from the query param, falling back to whichever plan owns the day
  const planParam = searchParams.get('plan');
  const plan = planParam ? getPlan(planParam) : (getPlanForDay(dayId) ?? getPlan(''));
  const weekConfig = getWeekConfig(plan, weekNumber);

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

  const exercises = getExercisesForWeek(day, weekNumber, plan);
  const planDayIds = plan.workoutDays.map(d => d.id);
  const isDropsetWeek =
    plan.cardioType === 'acceleration' && getPlanPhase(plan, weekNumber) === 2;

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
          <span className="text-[var(--accent)] font-medium">
            {weekConfig.repSchemes ? `Phase ${getPlanPhase(plan, weekNumber)}` : `${weekConfig.reps} reps`}
          </span>
        </div>
        <div className="text-sm text-[var(--muted)]">
          Rest: {weekConfig.rest}
        </div>
      </div>

      {/* Cardio acceleration banner (Shortcut to Shred) */}
      {plan.cardioType === 'acceleration' && (
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-3 mb-6 text-sm">
          <span className="font-medium text-orange-400">🔥 Cardio acceleration:</span>{' '}
          <span className="text-[var(--muted)]">
            1 min of high-intensity cardio between every set.
            {isDropsetWeek && ' On the last set of each exercise, do a cardio-accelerated rest-pause dropset.'}
          </span>
        </div>
      )}

      {/* Exercises */}
      <div className="space-y-3">
        {exercises.map((exercise, index) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            weekNumber={weekNumber}
            dayId={dayId}
            planDayIds={planDayIds}
            index={index}
          />
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 text-center text-sm text-[var(--muted)]">
        <p>{exercises.filter(e => !e.isCore).length} exercises + {exercises.filter(e => e.isCore).length} core movements</p>
        <p className="mt-1">Estimated time: {plan.estimatedTime}</p>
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

