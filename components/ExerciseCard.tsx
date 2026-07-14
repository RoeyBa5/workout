'use client';

import { useState, useEffect } from 'react';
import { Exercise } from '@/lib/program';
import { logExercise, getExerciseHistory, ExerciseLog } from '@/lib/supabase';
import WeightHistory from './WeightHistory';
import ExerciseGif from './ExerciseGif';

interface ExerciseCardProps {
  exercise: Exercise;
  weekNumber: number;
  dayId: string;
  planDayIds: string[];
  index: number;
}

export default function ExerciseCard({ exercise, weekNumber, dayId, planDayIds, index }: ExerciseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [weight, setWeight] = useState('');
  const [history, setHistory] = useState<ExerciseLog[]>([]);
  const [isLogging, setIsLogging] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load history when expanded
  useEffect(() => {
    if (isExpanded) {
      loadHistory();
    }
  }, [isExpanded, exercise.name]);

  const loadHistory = async () => {
    const logs = await getExerciseHistory(exercise.name, 5, planDayIds);
    setHistory(logs);
    // Pre-fill with last weight
    if (logs.length > 0 && !weight) {
      setWeight(logs[0].weight.toString());
    }
  };

  const handleLogWeight = async () => {
    if (!weight || isLogging) return;
    
    setIsLogging(true);
    // Extract numeric reps from string like "12-15" or "10-12 each side"
    const repsMatch = exercise.reps.match(/(\d+)/);
    const repsValue = repsMatch ? parseInt(repsMatch[1], 10) : undefined;
    
    const result = await logExercise(
      exercise.name,
      parseFloat(weight),
      dayId,
      weekNumber,
      repsValue,
      exercise.sets,
      exercise.reps // Store full rep scheme as notes
    );
    
    if (result) {
      setShowSuccess(true);
      await loadHistory();
      setTimeout(() => setShowSuccess(false), 2000);
    }
    setIsLogging(false);
  };

  const adjustWeight = (delta: number) => {
    const current = parseFloat(weight) || 0;
    setWeight(Math.max(0, current + delta).toString());
  };

  return (
    <div
      className={`bg-[var(--card)] border rounded-xl overflow-hidden transition-all animate-slide-up opacity-0 stagger-${Math.min(index + 1, 8)} ${
        exercise.isCore ? 'border-blue-500/30' : 'border-[var(--border)]'
      }`}
    >
      {/* Header - always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-[var(--card-hover)] transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-medium truncate">{exercise.name}</h3>
            {exercise.isCore && (
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full shrink-0">
                Core
              </span>
            )}
          </div>
          <div className="text-sm text-[var(--muted)] mt-0.5">
            {exercise.sets} × {exercise.reps}
            {exercise.supersetWith && (
              <span className="text-blue-400 ml-2">+ superset</span>
            )}
          </div>
        </div>
        
        {history.length > 0 && !isExpanded && (
          <div className="text-right shrink-0">
            <div className="text-lg font-semibold text-[var(--accent)]">{history[0].weight}kg</div>
            <div className="text-xs text-[var(--muted)]">last used</div>
          </div>
        )}
        
        <svg
          className={`w-5 h-5 shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t border-[var(--border)]">
          {/* Exercise GIF */}
          {exercise.exerciseDbId && (
            <div className="mt-3">
              <ExerciseGif exerciseDbId={exercise.exerciseDbId} exerciseName={exercise.name} />
            </div>
          )}

          {/* Notes */}
          {exercise.notes && (
            <div className="mt-3 text-sm text-[var(--muted)] bg-[var(--background)] rounded-lg p-3">
              {exercise.notes}
            </div>
          )}

          {/* Weight input */}
          {!exercise.isCore && (
            <div className="mt-4">
              <label className="text-sm text-[var(--muted)] block mb-2">Log Weight (kg)</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => adjustWeight(-2.5)}
                  className="w-12 h-12 bg-[var(--background)] rounded-lg text-lg font-bold hover:bg-[var(--border)] transition-colors"
                >
                  −
                </button>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="0"
                  step="0.5"
                  className="flex-1 h-12 bg-[var(--background)] border border-[var(--border)] rounded-lg text-center text-xl font-semibold focus:outline-none focus:border-[var(--accent)]"
                />
                <button
                  onClick={() => adjustWeight(2.5)}
                  className="w-12 h-12 bg-[var(--background)] rounded-lg text-lg font-bold hover:bg-[var(--border)] transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleLogWeight}
                disabled={!weight || isLogging}
                className={`w-full mt-3 h-12 rounded-lg font-medium transition-all ${
                  showSuccess
                    ? 'bg-green-600 text-white'
                    : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-black'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isLogging ? 'Saving...' : showSuccess ? '✓ Saved!' : 'Log Weight'}
              </button>
            </div>
          )}

          {/* History */}
          {history.length > 0 && !exercise.isCore && (
            <div className="mt-4">
              <WeightHistory logs={history} onDelete={loadHistory} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

