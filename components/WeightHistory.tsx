'use client';

import { useState } from 'react';
import { ExerciseLog, deleteExerciseLog } from '@/lib/supabase';
import { getWeekConfig } from '@/lib/program';
import ConfirmDialog from './ConfirmDialog';

interface WeightHistoryProps {
  logs: ExerciseLog[];
  onDelete?: () => void;
}

export default function WeightHistory({ logs, onDelete }: WeightHistoryProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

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

  const handleDeleteClick = (logId: string) => {
    setConfirmDeleteId(logId);
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteId) return;
    
    setDeletingId(confirmDeleteId);
    setConfirmDeleteId(null);
    
    const success = await deleteExerciseLog(confirmDeleteId);
    
    if (success && onDelete) {
      onDelete();
    }
    setDeletingId(null);
  };

  const handleCancelDelete = () => {
    setConfirmDeleteId(null);
  };

  const logToDelete = logs.find(log => log.id === confirmDeleteId);

  return (
    <div>
      <h4 className="text-sm font-medium text-[var(--muted)] mb-2">Recent History</h4>
      <div className="space-y-2">
        {logs.map((log, index) => (
          <div
            key={log.id}
            className="flex items-center gap-2 text-sm"
          >
            <div className="w-14 text-[var(--muted)] text-xs">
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
            <button
              onClick={() => handleDeleteClick(log.id)}
              disabled={deletingId === log.id}
              className="w-7 h-7 flex items-center justify-center text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition-colors disabled:opacity-50"
              title="Delete log"
            >
              {deletingId === log.id ? (
                <span className="text-xs">...</span>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
            </button>
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={confirmDeleteId !== null}
        title="Delete Log Entry"
        message={logToDelete ? `Delete ${logToDelete.weight}kg from ${formatDate(logToDelete.logged_at)}?` : 'Delete this log entry?'}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </div>
  );
}

