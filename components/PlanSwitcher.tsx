'use client';

import { useState, useRef, useEffect } from 'react';
import { Plan } from '@/lib/program';

interface PlanSwitcherProps {
  plans: Plan[];
  currentPlanId: string;
  onPlanChange: (planId: string) => void;
}

export default function PlanSwitcher({ plans, currentPlanId, onPlanChange }: PlanSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const currentPlan = plans.find(p => p.id === currentPlanId) || plans[0];

  // Close on outside tap (mobile-friendly)
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[var(--card)] border border-[var(--border)] rounded-full pl-3 pr-2 py-1.5 hover:border-[var(--accent)] transition-colors"
      >
        <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
        <span className="text-sm font-medium">{currentPlan.shortName}</span>
        <svg
          className={`w-4 h-4 text-[var(--muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-[min(88vw,22rem)] bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden z-50 shadow-xl">
          <div className="px-4 py-2.5 border-b border-[var(--border)]">
            <span className="text-xs uppercase tracking-wide text-[var(--muted)]">Switch Program</span>
          </div>
          {plans.map((plan) => {
            const isSelected = plan.id === currentPlanId;
            return (
              <button
                key={plan.id}
                onClick={() => {
                  onPlanChange(plan.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 border-b border-[var(--border)] last:border-0 transition-colors ${
                  isSelected ? 'bg-green-500/10' : 'hover:bg-[var(--card-hover)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-semibold ${isSelected ? 'text-[var(--accent)]' : 'text-[var(--foreground)]'}`}>
                    {plan.name}
                  </span>
                  {isSelected && (
                    <svg className="w-5 h-5 text-[var(--accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <p className="text-sm text-[var(--muted)] mt-1">{plan.description}</p>
                <div className="flex gap-3 mt-2 text-xs text-[var(--muted)]">
                  <span>{plan.durationWeeks} weeks</span>
                  <span>•</span>
                  <span>{getPhaseCountLabel(plan)}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function getPhaseCountLabel(plan: Plan): string {
  const phases = Math.ceil(plan.durationWeeks / plan.weeksPerPhase);
  return `${phases} phases`;
}
