'use client';

import { useState, useEffect } from 'react';
import WeekSelector from '@/components/WeekSelector';
import WorkoutDayCard from '@/components/WorkoutDayCard';
import CardioCard from '@/components/CardioCard';
import CardioAccelerationCard from '@/components/CardioAccelerationCard';
import PlanSwitcher from '@/components/PlanSwitcher';
import {
  plans,
  getPlan,
  getWeekConfig,
  getPlanPhase,
  getPhaseCount,
  getPlanDaysForWeek,
  DEFAULT_PLAN_ID,
} from '@/lib/program';

const weekStorageKey = (planId: string) => `currentWeek_${planId}`;

export default function Home() {
  const [planId, setPlanId] = useState(DEFAULT_PLAN_ID);
  const [currentWeek, setCurrentWeek] = useState(1);

  const plan = getPlan(planId);
  const weekConfig = getWeekConfig(plan, currentWeek);

  // Load saved plan + week from localStorage
  useEffect(() => {
    const savedPlan = localStorage.getItem('currentPlanId');
    const activePlan = savedPlan && plans.some(p => p.id === savedPlan) ? savedPlan : DEFAULT_PLAN_ID;
    setPlanId(activePlan);

    const savedWeek = localStorage.getItem(weekStorageKey(activePlan));
    if (savedWeek) setCurrentWeek(parseInt(savedWeek, 10));
  }, []);

  const handleWeekChange = (week: number) => {
    setCurrentWeek(week);
    localStorage.setItem(weekStorageKey(planId), week.toString());
  };

  const handlePlanChange = (newPlanId: string) => {
    setPlanId(newPlanId);
    localStorage.setItem('currentPlanId', newPlanId);
    // Restore this plan's own saved week (defaults to week 1)
    const savedWeek = localStorage.getItem(weekStorageKey(newPlanId));
    setCurrentWeek(savedWeek ? parseInt(savedWeek, 10) : 1);
  };

  const trainingDays = getPlanDaysForWeek(plan, currentWeek);

  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Workout Tracker</h1>
          <p className="text-[var(--muted)] text-sm">{plan.name}</p>
        </div>
        <PlanSwitcher plans={plans} currentPlanId={planId} onPlanChange={handlePlanChange} />
      </div>

      {/* Week Selector */}
      <div className="mb-6">
        <WeekSelector plan={plan} currentWeek={currentWeek} onWeekChange={handleWeekChange} />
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
        <h2 className="text-lg font-semibold mb-3">Workouts</h2>
        <div className="space-y-3">
          {trainingDays.map((day, index) => (
            <WorkoutDayCard
              key={day.id}
              day={day}
              dayOfWeek={plan.dayLabels[index] ?? day.shortName}
              weekNumber={currentWeek}
              planId={plan.id}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Cardio */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-3">Cardio</h2>
        {plan.cardioType === 'sessions' ? (
          <div className="space-y-3">
            <CardioCard type="intervals" dayOfWeek="Saturday" weekNumber={currentWeek} index={5} />
            <CardioCard type="steady-state" dayOfWeek="Sunday" weekNumber={currentWeek} index={6} />
          </div>
        ) : plan.cardioAcceleration ? (
          <CardioAccelerationCard
            note={plan.cardioAcceleration.note}
            options={plan.cardioAcceleration.options}
          />
        ) : null}
      </div>

      {/* Phase indicator */}
      <div className="text-center text-sm text-[var(--muted)]">
        <span>Phase {getPlanPhase(plan, currentWeek)} of {getPhaseCount(plan)}</span>
        <span className="mx-2">•</span>
        <span>Week {((currentWeek - 1) % plan.weeksPerPhase) + 1} of {plan.weeksPerPhase}</span>
      </div>
    </div>
  );
}
