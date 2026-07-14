'use client';

import { useState } from 'react';
import { getWeekConfig, Plan } from '@/lib/program';

interface WeekSelectorProps {
  plan: Plan;
  currentWeek: number;
  onWeekChange: (week: number) => void;
}

export default function WeekSelector({ plan, currentWeek, onWeekChange }: WeekSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const weekConfig = getWeekConfig(plan, currentWeek);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3 w-full"
      >
        <div className="flex-1 text-left">
          <div className="text-sm text-[var(--muted)]">Current Week</div>
          <div className="text-xl font-semibold">Week {currentWeek}</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-[var(--muted)]">Rep Range</div>
          <div className="text-lg font-medium text-[var(--accent)]">{weekConfig.reps}</div>
        </div>
        <svg
          className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden z-50 shadow-xl">
          <div className="max-h-64 overflow-y-auto">
            {Array.from({ length: plan.durationWeeks }, (_, i) => i + 1).map((week) => {
              const config = getWeekConfig(plan, week);
              const isSelected = week === currentWeek;
              return (
                <button
                  key={week}
                  onClick={() => {
                    onWeekChange(week);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 border-b border-[var(--border)] last:border-0 transition-colors ${
                    isSelected
                      ? 'bg-green-500/20 border-l-2 border-l-[var(--accent)]'
                      : 'hover:bg-[var(--card-hover)]'
                  }`}
                >
                  <span className={`font-medium ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--foreground)]'}`}>
                    Week {week}
                  </span>
                  <span className={`text-sm ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}`}>
                    {config.reps} reps
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

