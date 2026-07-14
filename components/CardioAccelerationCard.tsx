'use client';

import { useState } from 'react';

interface CardioAccelerationCardProps {
  note: string;
  options: string[];
}

export default function CardioAccelerationCard({ note, options }: CardioAccelerationCardProps) {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div className="bg-[var(--card)] border border-orange-500/30 rounded-xl p-4">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="text-xs text-orange-400 uppercase tracking-wide">Between every set</div>
          <h3 className="text-lg font-semibold mt-1">🔥 Cardio Acceleration</h3>
        </div>
        <div className="bg-orange-500/20 text-orange-400 text-xs font-medium px-2 py-1 rounded-full">
          1 min
        </div>
      </div>

      <p className="text-sm text-[var(--muted)] mb-3">{note}</p>

      <button
        onClick={() => setShowOptions(!showOptions)}
        className="flex items-center gap-2 text-sm text-[var(--accent)] font-medium"
      >
        {showOptions ? 'Hide' : 'Show'} cardio options
        <svg
          className={`w-4 h-4 transition-transform ${showOptions ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {showOptions && (
        <div className="mt-3 flex flex-wrap gap-2">
          {options.map((opt) => (
            <span
              key={opt}
              className="text-xs bg-[var(--background)] border border-[var(--border)] rounded-full px-2.5 py-1 text-[var(--muted)]"
            >
              {opt}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
