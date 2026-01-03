'use client';

import { useState, useEffect } from 'react';
import WeekSelector from '@/components/WeekSelector';
import WorkoutDayCard from '@/components/WorkoutDayCard';
import CardioCard from '@/components/CardioCard';
import { workoutDays, weeklySchedule, getWeekConfig } from '@/lib/program';

export default function Home() {
  const [currentWeek, setCurrentWeek] = useState(1);
  const weekConfig = getWeekConfig(currentWeek);

  // Load saved week from localStorage
  useEffect(() => {
    const savedWeek = localStorage.getItem('currentWeek');
    if (savedWeek) {
      setCurrentWeek(parseInt(savedWeek, 10));
    }
  }, []);

  // Save week to localStorage
  const handleWeekChange = (week: number) => {
    setCurrentWeek(week);
    localStorage.setItem('currentWeek', week.toString());
  };

  // Get the workout day data
  const trainingDays = weeklySchedule.filter(s => s.type === 'training');
  const cardioDays = weeklySchedule.filter(s => s.type === 'cardio');

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Workout Tracker</h1>
        <p className="text-[var(--muted)] text-sm">12-Week Hybrid Strength Program</p>
      </div>

      {/* Week Selector */}
      <div className="mb-6">
        <WeekSelector currentWeek={currentWeek} onWeekChange={handleWeekChange} />
      </div>

      {/* Week Info */}
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 mb-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-[var(--accent)]">{weekConfig.sets}</div>
            <div className="text-xs text-[var(--muted)]">Sets</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[var(--accent)]">{weekConfig.reps}</div>
            <div className="text-xs text-[var(--muted)]">Reps</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[var(--accent)]">{weekConfig.rest}</div>
            <div className="text-xs text-[var(--muted)]">Rest</div>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-[var(--border)]">
          <p className="text-sm text-center text-[var(--muted)]">{weekConfig.focus}</p>
        </div>
      </div>

      {/* Training Days */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Training Days</h2>
        <div className="space-y-3">
          {trainingDays.map((schedule, index) => {
            const day = workoutDays.find(d => d.id === schedule.workout);
            if (!day) return null;
            return (
              <WorkoutDayCard
                key={day.id}
                day={day}
                dayOfWeek={schedule.day}
                weekNumber={currentWeek}
                index={index}
              />
            );
          })}
        </div>
      </div>

      {/* Cardio Days */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Cardio</h2>
        <div className="space-y-3">
          {cardioDays.map((schedule, index) => (
            <CardioCard
              key={schedule.workout}
              type={schedule.workout === 'intervals' ? 'intervals' : 'steady-state'}
              dayOfWeek={schedule.day}
              weekNumber={currentWeek}
              index={index + 5}
            />
          ))}
        </div>
      </div>

      {/* Phase indicator */}
      <div className="text-center text-sm text-[var(--muted)]">
        <span>Phase {Math.ceil(currentWeek / 4)} of 3</span>
        <span className="mx-2">•</span>
        <span>Week {((currentWeek - 1) % 4) + 1} of 4</span>
      </div>
    </div>
  );
}
