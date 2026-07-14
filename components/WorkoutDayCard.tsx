'use client';

import Link from 'next/link';
import { WorkoutDay } from '@/lib/program';

interface WorkoutDayCardProps {
  day: WorkoutDay;
  dayOfWeek: string;
  weekNumber: number;
  planId: string;
  index: number;
}

export default function WorkoutDayCard({ day, dayOfWeek, weekNumber, planId, index }: WorkoutDayCardProps) {
  const exerciseCount = day.exercises.filter(e => !e.isCore).length;
  const coreCount = day.exercises.filter(e => e.isCore).length;

  return (
    <Link
      href={`/day/${day.id}?week=${weekNumber}&plan=${planId}`}
      className={`block bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 hover:bg-[var(--card-hover)] hover:border-[var(--accent)] transition-all animate-slide-up opacity-0 stagger-${index + 1}`}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="text-xs text-[var(--muted)] uppercase tracking-wide">{dayOfWeek}</div>
          <h3 className="text-lg font-semibold mt-1">{day.shortName}</h3>
        </div>
        <div className="bg-[var(--accent)]/20 text-[var(--accent)] text-xs font-medium px-2 py-1 rounded-full">
          {exerciseCount} exercises
        </div>
      </div>
      <p className="text-sm text-[var(--muted)] mb-3">{day.focus}</p>
      <div className="flex gap-4 text-xs text-[var(--muted)]">
        <span>{coreCount} core movements</span>
        <span>~45-60 min</span>
      </div>
    </Link>
  );
}

