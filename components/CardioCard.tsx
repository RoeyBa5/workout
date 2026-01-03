'use client';

import { cardioSessions } from '@/lib/program';

interface CardioCardProps {
  type: 'intervals' | 'steady-state';
  dayOfWeek: string;
  weekNumber: number;
  index: number;
}

export default function CardioCard({ type, dayOfWeek, weekNumber, index }: CardioCardProps) {
  const isIntervals = type === 'intervals';
  const session = isIntervals ? cardioSessions.intervals : cardioSessions.steadyState;
  
  // Get current progression based on week
  const getProgression = () => {
    if (weekNumber <= 4) return 0;
    if (weekNumber <= 8) return 1;
    return 2;
  };
  
  const progressionIndex = getProgression();

  return (
    <div
      className={`bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 animate-slide-up opacity-0 stagger-${index + 1}`}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="text-xs text-[var(--muted)] uppercase tracking-wide">{dayOfWeek}</div>
          <h3 className="text-lg font-semibold mt-1">{session.name}</h3>
        </div>
        <div className="bg-orange-500 bg-opacity-20 text-orange-400 text-xs font-medium px-2 py-1 rounded-full">
          Cardio
        </div>
      </div>
      
      <p className="text-sm text-[var(--muted)] mb-3">{session.location}</p>
      
      {isIntervals ? (
        <div className="space-y-2">
          <div className="text-sm">
            <span className="text-[var(--muted)]">This week: </span>
            <span className="text-[var(--accent)] font-medium">
              {cardioSessions.intervals.progression[progressionIndex].work} work / {cardioSessions.intervals.progression[progressionIndex].rest} rest
            </span>
          </div>
          <div className="text-sm">
            <span className="text-[var(--muted)]">Rounds: </span>
            <span>{cardioSessions.intervals.progression[progressionIndex].rounds}</span>
          </div>
          <div className="text-sm">
            <span className="text-[var(--muted)]">Effort: </span>
            <span className="text-orange-400">{cardioSessions.intervals.progression[progressionIndex].effort}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="text-sm">
            <span className="text-[var(--muted)]">Duration: </span>
            <span className="text-[var(--accent)] font-medium">
              {cardioSessions.steadyState.progression[progressionIndex].duration}
            </span>
          </div>
          <div className="text-sm">
            <span className="text-[var(--muted)]">Heart Rate: </span>
            <span>{cardioSessions.steadyState.heartRateTarget}</span>
          </div>
        </div>
      )}
    </div>
  );
}

