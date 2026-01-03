'use client';

import { ExerciseLog } from '@/lib/supabase';
import { getWeekConfig } from '@/lib/program';

interface WeightHistoryProps {
  logs: ExerciseLog[];
}

export default function WeightHistory({ logs }: WeightHistoryProps) {
  if (logs.length === 0) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  // Get rep range from notes or derive from week number
  const getRepRange = (log: ExerciseLog): string => {
    if (log.notes) return log.notes;
    if (log.week_number) {
      const weekConfig = getWeekConfig(log.week_number);
      return weekConfig.reps;
    }
    if (log.reps) return `${log.reps} reps`;
    return '';
  };

  // Calculate max weight for bar scaling
  const maxWeight = Math.max(...logs.map(l => l.weight));

  return (
    <div>
      <h4 className="text-sm font-medium text-[var(--muted)] mb-2">Recent History</h4>
      <div className="space-y-2">
        {logs.map((log, index) => (
          <div
            key={log.id}
            className="flex items-center gap-3 text-sm"
          >
            <div className="w-16 text-[var(--muted)] text-xs">
              {formatDate(log.logged_at)}
            </div>
            <div className="flex-1 relative h-7 bg-[var(--background)] rounded overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-green-500/30 rounded"
                style={{ width: `${(log.weight / maxWeight) * 100}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-between px-2">
                <span className="font-medium">{log.weight}kg</span>
                <span className="text-[var(--muted)] text-xs">
                  {getRepRange(log)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

