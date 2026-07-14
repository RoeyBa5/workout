// Complete 12-week workout program data structure

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  // Literal ("12-15", "AMRAP"), the sentinel "week" (pull sets+reps from the
  // week config), or a repScheme key ("compound" | "isolation" | "accessory")
  // resolved via WeekConfig.repSchemes for week-based periodization.
  reps: string;
  notes?: string;
  isCore?: boolean;
  supersetWith?: string; // ID of exercise to superset with
  exerciseDbId?: string; // For fetching GIFs
}

export interface WorkoutDay {
  id: string;
  name: string;
  shortName: string;
  focus: string;
  exercises: Exercise[];
  phase?: number; // For plans whose exercise list changes between phases
}

export interface WeekConfig {
  weekNumber: number;
  reps: string;
  sets: number;
  rest: string;
  focus: string;
  // Maps repScheme keys (e.g. "compound") to the actual rep range for this week
  repSchemes?: Record<string, string>;
}

// A complete, switchable training program
export interface Plan {
  id: string;
  name: string;
  shortName: string;
  description: string;
  durationWeeks: number;
  weeksPerPhase: number;
  estimatedTime: string;
  weekConfigs: WeekConfig[];
  workoutDays: WorkoutDay[];
  // Labels shown next to each training day (parallel to the days shown per week)
  dayLabels: string[];
  cardioType: 'sessions' | 'acceleration';
  cardioAcceleration?: {
    note: string;
    options: string[];
  };
}

// Week configurations based on periodization
export const weekConfigs: WeekConfig[] = [
  { weekNumber: 1, reps: "12-15", sets: 3, rest: "60 sec", focus: "Muscle endurance, mind-muscle connection" },
  { weekNumber: 2, reps: "9-11", sets: 3, rest: "90 sec", focus: "Hypertrophy, metabolic stress" },
  { weekNumber: 3, reps: "6-8", sets: 4, rest: "2 min", focus: "Strength-hypertrophy" },
  { weekNumber: 4, reps: "3-5", sets: 4, rest: "2-3 min", focus: "Max strength, neural adaptations" },
  { weekNumber: 5, reps: "12-15", sets: 3, rest: "60 sec", focus: "Muscle endurance, mind-muscle connection" },
  { weekNumber: 6, reps: "9-11", sets: 3, rest: "90 sec", focus: "Hypertrophy, metabolic stress" },
  { weekNumber: 7, reps: "6-8", sets: 4, rest: "2 min", focus: "Strength-hypertrophy" },
  { weekNumber: 8, reps: "3-5", sets: 4, rest: "2-3 min", focus: "Max strength, neural adaptations" },
  { weekNumber: 9, reps: "12-15", sets: 3, rest: "60 sec", focus: "Muscle endurance, mind-muscle connection" },
  { weekNumber: 10, reps: "9-11", sets: 3, rest: "90 sec", focus: "Hypertrophy, metabolic stress" },
  { weekNumber: 11, reps: "6-8", sets: 4, rest: "2 min", focus: "Strength-hypertrophy" },
  { weekNumber: 12, reps: "3-5", sets: 4, rest: "2-3 min", focus: "Max strength, neural adaptations" },
];

export function getWeekConfig(plan: Plan, weekNumber: number): WeekConfig {
  return plan.weekConfigs.find(w => w.weekNumber === weekNumber) || plan.weekConfigs[0];
}

// Day 1: Push A - Chest + Triceps
const day1: WorkoutDay = {
  id: "day1",
  name: "Push A — Chest + Triceps",
  shortName: "Push A",
  focus: "Chest, Triceps, Core",
  exercises: [
    {
      id: "d1e1",
      name: "Barbell Bench Press",
      sets: 0, // Uses week config
      reps: "week",
      notes: "Main strength lift",
      exerciseDbId: "0025",
    },
    {
      id: "d1e1c",
      name: "Dead Bug",
      sets: 1,
      reps: "10-12 each side",
      notes: "Core activation",
      isCore: true,
      supersetWith: "d1e1",
    },
    {
      id: "d1e2",
      name: "Incline Dumbbell Press",
      sets: 0,
      reps: "week",
      notes: "30-45° incline",
      exerciseDbId: "0314",
    },
    {
      id: "d1e2c",
      name: "Pallof Press",
      sets: 1,
      reps: "10-12 each side",
      notes: "Anti-rotation",
      isCore: true,
      supersetWith: "d1e2",
    },
    {
      id: "d1e3",
      name: "Cable Flye (Low-to-High)",
      sets: 3,
      reps: "12-15",
      notes: "Constant tension",
      exerciseDbId: "0160",
    },
    {
      id: "d1e4",
      name: "Dips",
      sets: 3,
      reps: "8-12",
      notes: "Chest focus, lean forward. Add weight if needed",
      exerciseDbId: "0310",
    },
    {
      id: "d1e5",
      name: "Rope Pushdown",
      sets: 0,
      reps: "week",
      notes: "Squeeze at bottom",
      exerciseDbId: "0860",
    },
    {
      id: "d1e5c",
      name: "Plank",
      sets: 1,
      reps: "30-45 sec",
      notes: "Anti-extension",
      isCore: true,
      supersetWith: "d1e5",
    },
    {
      id: "d1e6",
      name: "Overhead Tricep Extension",
      sets: 3,
      reps: "10-15",
      notes: "Long head focus. Cable or dumbbell",
      exerciseDbId: "0819",
    },
    {
      id: "d1e7",
      name: "Cable Crunch",
      sets: 3,
      reps: "15-20",
      notes: "🔥 AB FINISHER - Squeeze at bottom, controlled eccentric",
      isCore: true,
      exerciseDbId: "0163",
    },
    {
      id: "d1e8",
      name: "Hanging Leg Raise",
      sets: 3,
      reps: "10-15",
      notes: "🔥 AB FINISHER - Keep legs straight if possible, control the swing",
      isCore: true,
      exerciseDbId: "0348",
    },
  ],
};

// Day 2: Pull A - Back + Biceps + Glute Hinge
const day2: WorkoutDay = {
  id: "day2",
  name: "Pull A — Back + Biceps + Glute Hinge",
  shortName: "Pull A",
  focus: "Back, Biceps, Glutes/Hams, Core",
  exercises: [
    {
      id: "d2e1",
      name: "Weighted Pull-ups",
      sets: 0,
      reps: "week",
      notes: "Full stretch at bottom. Use lat pulldown if needed",
      exerciseDbId: "0651",
    },
    {
      id: "d2e1c",
      name: "Bird Dog",
      sets: 1,
      reps: "8-10 each side",
      notes: "Core stability",
      isCore: true,
      supersetWith: "d2e1",
    },
    {
      id: "d2e2",
      name: "Dumbbell Romanian Deadlift",
      sets: 0,
      reps: "week",
      notes: "🍑 Glute/Ham focus — slow eccentric",
      exerciseDbId: "0085",
    },
    {
      id: "d2e2c",
      name: "Side Plank",
      sets: 1,
      reps: "20-30 sec each",
      notes: "Oblique stability",
      isCore: true,
      supersetWith: "d2e2",
    },
    {
      id: "d2e3",
      name: "Seated Cable Row",
      sets: 0,
      reps: "week",
      notes: "Squeeze shoulder blades",
      exerciseDbId: "0861",
    },
    {
      id: "d2e4",
      name: "Chest-Supported Row",
      sets: 3,
      reps: "10-12",
      notes: "No low back stress. Machine or dumbbell",
      exerciseDbId: "1316",
    },
    {
      id: "d2e5",
      name: "Face Pull",
      sets: 3,
      reps: "15-20",
      notes: "Rear delt + external rotation",
      exerciseDbId: "0313",
    },
    {
      id: "d2e6",
      name: "Barbell Curl",
      sets: 0,
      reps: "week",
      notes: "Strict form",
      exerciseDbId: "0031",
    },
    {
      id: "d2e6c",
      name: "Cable Woodchop",
      sets: 1,
      reps: "10 each side",
      notes: "Rotational core",
      isCore: true,
      supersetWith: "d2e6",
    },
    {
      id: "d2e7",
      name: "Incline Dumbbell Curl",
      sets: 3,
      reps: "10-12",
      notes: "Long head stretch",
      exerciseDbId: "0320",
    },
  ],
};

// Day 3: Legs - Primary Leg Day
const day3: WorkoutDay = {
  id: "day3",
  name: "LEGS — Primary Leg Day",
  shortName: "Legs",
  focus: "Quads, Hamstrings, Glutes, Calves, Core",
  exercises: [
    {
      id: "d3e1",
      name: "Belt Squat / Hack Squat",
      sets: 0,
      reps: "week",
      notes: "Primary quad builder — no spinal load",
      exerciseDbId: "0585",
    },
    {
      id: "d3e1c",
      name: "Dead Bug",
      sets: 1,
      reps: "10-12 each side",
      notes: "Hip flexor-friendly core",
      isCore: true,
      supersetWith: "d3e1",
    },
    {
      id: "d3e2",
      name: "Leg Press",
      sets: 0,
      reps: "week",
      notes: "Full ROM, control descent. Medium stance",
      exerciseDbId: "0573",
    },
    {
      id: "d3e3",
      name: "Walking Lunges",
      sets: 3,
      reps: "12-16 steps",
      notes: "Glute emphasis, long stride",
      exerciseDbId: "1460",
    },
    {
      id: "d3e3c",
      name: "Pallof Press",
      sets: 1,
      reps: "10 each side",
      notes: "Anti-rotation",
      isCore: true,
      supersetWith: "d3e3",
    },
    {
      id: "d3e4",
      name: "Barbell Hip Thrust",
      sets: 0,
      reps: "week",
      notes: "🍑 Pause 1 sec at top, squeeze",
      exerciseDbId: "0604",
    },
    {
      id: "d3e5",
      name: "Lying Leg Curl",
      sets: 0,
      reps: "week",
      notes: "Hamstring isolation",
      exerciseDbId: "0576",
    },
    {
      id: "d3e5c",
      name: "Plank",
      sets: 1,
      reps: "30-45 sec",
      notes: "Core endurance",
      isCore: true,
      supersetWith: "d3e5",
    },
    {
      id: "d3e6",
      name: "Leg Extension",
      sets: 3,
      reps: "12-15",
      notes: "Quad pump finisher",
      exerciseDbId: "0582",
    },
    {
      id: "d3e7",
      name: "Standing Calf Raise",
      sets: 4,
      reps: "10-15",
      notes: "Full stretch, 2 sec hold at top",
      exerciseDbId: "1373",
    },
    {
      id: "d3e8",
      name: "Decline Sit-up",
      sets: 3,
      reps: "15-20",
      notes: "🔥 AB FINISHER - Hold weight at chest for added resistance",
      isCore: true,
      exerciseDbId: "0279",
    },
    {
      id: "d3e9",
      name: "Russian Twist",
      sets: 3,
      reps: "20-30 total",
      notes: "🔥 AB FINISHER - Hold weight, tap each side",
      isCore: true,
      exerciseDbId: "0680",
    },
  ],
};

// Day 4: Push B - Shoulders + Traps
const day4: WorkoutDay = {
  id: "day4",
  name: "Push B — Shoulders + Traps",
  shortName: "Push B",
  focus: "Shoulders, Traps, Triceps, Core",
  exercises: [
    {
      id: "d4e1",
      name: "Seated Dumbbell Shoulder Press",
      sets: 0,
      reps: "week",
      notes: "Control the negative",
      exerciseDbId: "0405",
    },
    {
      id: "d4e1c",
      name: "Ab Wheel Rollout",
      sets: 1,
      reps: "8-12",
      notes: "Anti-extension. Use plank if needed",
      isCore: true,
      supersetWith: "d4e1",
    },
    {
      id: "d4e2",
      name: "Landmine Press",
      sets: 3,
      reps: "10-12 each",
      notes: "Shoulder-friendly pressing",
      exerciseDbId: "0572",
    },
    {
      id: "d4e3",
      name: "Lateral Raise",
      sets: 4,
      reps: "12-15",
      notes: "Slight forward lean. Cable or dumbbell",
      exerciseDbId: "0396",
    },
    {
      id: "d4e3c",
      name: "Hanging Knee Raise",
      sets: 1,
      reps: "10-15",
      notes: "Lower abs",
      isCore: true,
      supersetWith: "d4e3",
    },
    {
      id: "d4e4",
      name: "Rear Delt Fly",
      sets: 3,
      reps: "15-20",
      notes: "Rear delt balance. Cable or machine",
      exerciseDbId: "0253",
    },
    {
      id: "d4e5",
      name: "Barbell Shrugs",
      sets: 0,
      reps: "week",
      notes: "Hold at top 1-2 sec",
      exerciseDbId: "0047",
    },
    {
      id: "d4e5c",
      name: "Farmer Carry",
      sets: 1,
      reps: "30-40m",
      notes: "Core stability + grip",
      isCore: true,
      supersetWith: "d4e5",
    },
    {
      id: "d4e6",
      name: "Overhead Tricep Extension",
      sets: 3,
      reps: "12-15",
      notes: "Bonus tricep volume",
      exerciseDbId: "0819",
    },
  ],
};

// Day 5: Pull B + Posterior Chain
const day5: WorkoutDay = {
  id: "day5",
  name: "Pull B + Posterior Chain",
  shortName: "Pull B + PC",
  focus: "Back, Glutes, Hamstrings, Biceps, Core",
  exercises: [
    {
      id: "d5e1",
      name: "Rack Pull / Trap Bar Deadlift",
      sets: 0,
      reps: "week",
      notes: "Reduced hip flexor stress. Mid-shin height",
      exerciseDbId: "0336",
    },
    {
      id: "d5e1c",
      name: "Dead Bug",
      sets: 1,
      reps: "10-12 each side",
      notes: "Core activation",
      isCore: true,
      supersetWith: "d5e1",
    },
    {
      id: "d5e2",
      name: "Single-Leg Romanian Deadlift",
      sets: 3,
      reps: "8-10 each",
      notes: "🍑 Balance + glute/ham",
      exerciseDbId: "0381",
    },
    {
      id: "d5e3",
      name: "Lat Pulldown (Close Grip)",
      sets: 0,
      reps: "week",
      notes: "Lat stretch emphasis",
      exerciseDbId: "0560",
    },
    {
      id: "d5e3c",
      name: "Side Plank with Hip Dip",
      sets: 1,
      reps: "8-10 each",
      notes: "Obliques",
      isCore: true,
      supersetWith: "d5e3",
    },
    {
      id: "d5e4",
      name: "Cable Pull-Through",
      sets: 3,
      reps: "12-15",
      notes: "🍑 Glute squeeze at top",
      exerciseDbId: "0873",
    },
    {
      id: "d5e5",
      name: "Glute-Ham Raise / Nordic Curl",
      sets: 3,
      reps: "6-10",
      notes: "Eccentric hamstring strength",
      exerciseDbId: "1428",
    },
    {
      id: "d5e6",
      name: "Hammer Curl",
      sets: 3,
      reps: "10-12",
      notes: "Brachialis focus",
      exerciseDbId: "0352",
    },
    {
      id: "d5e6c",
      name: "Pallof Press",
      sets: 1,
      reps: "10 each side",
      notes: "Anti-rotation",
      isCore: true,
      supersetWith: "d5e6",
    },
    {
      id: "d5e7",
      name: "Reverse Hyperextension",
      sets: 3,
      reps: "12-15",
      notes: "Glute/erector finisher. Use 45° back extension if unavailable",
      exerciseDbId: "1421",
    },
    {
      id: "d5e8",
      name: "Weighted Crunch",
      sets: 3,
      reps: "15-20",
      notes: "🔥 AB FINISHER - Hold plate or dumbbell at chest",
      isCore: true,
      exerciseDbId: "0154",
    },
    {
      id: "d5e9",
      name: "Bicycle Crunch",
      sets: 3,
      reps: "20-30 total",
      notes: "🔥 AB FINISHER - Slow and controlled, touch elbow to knee",
      isCore: true,
      exerciseDbId: "0045",
    },
  ],
};

// Cardio sessions
export const cardioSessions = {
  intervals: {
    name: "Interval Running",
    location: "Park (outdoor)",
    totalTime: "25-30 min",
    phases: [
      { name: "Warm-up", duration: "5 min", intensity: "Easy jog" },
      { name: "Intervals", duration: "15-20 min", intensity: "See progression" },
      { name: "Cool-down", duration: "5 min", intensity: "Walk/light jog" },
    ],
    progression: [
      { weeks: "1-4", work: "30 sec", rest: "90 sec", rounds: "8-10", effort: "80%" },
      { weeks: "5-8", work: "40 sec", rest: "80 sec", rounds: "8-10", effort: "85%" },
      { weeks: "9-12", work: "45 sec", rest: "60 sec", rounds: "10-12", effort: "90%" },
    ],
  },
  steadyState: {
    name: "Easy Run",
    location: "Park (outdoor)",
    heartRateTarget: "120-140 bpm (conversational pace)",
    progression: [
      { weeks: "1-4", duration: "20 min" },
      { weeks: "5-8", duration: "25 min" },
      { weeks: "9-12", duration: "30 min" },
    ],
    notes: "Zone 2 — builds aerobic base, lowers resting heart rate",
  },
};

// All workout days
export const workoutDays: WorkoutDay[] = [day1, day2, day3, day4, day5];

// Get exercises with proper sets/reps for the week
export function getExercisesForWeek(day: WorkoutDay, weekNumber: number, plan: Plan): Exercise[] {
  const weekConfig = getWeekConfig(plan, weekNumber);

  return day.exercises.map(exercise => {
    // "week" sentinel: take both sets and reps from the week config
    if (exercise.reps === "week") {
      return {
        ...exercise,
        sets: weekConfig.sets,
        reps: weekConfig.reps,
      };
    }
    // repScheme key (e.g. "compound"): resolve reps, keep the exercise's own sets
    if (weekConfig.repSchemes && weekConfig.repSchemes[exercise.reps]) {
      return {
        ...exercise,
        reps: weekConfig.repSchemes[exercise.reps],
      };
    }
    return exercise;
  });
}

// Weekly schedule
export const weeklySchedule = [
  { day: "Monday", workout: "day1", type: "training" },
  { day: "Tuesday", workout: "day2", type: "training" },
  { day: "Wednesday", workout: "day3", type: "training" },
  { day: "Thursday", workout: "day4", type: "training" },
  { day: "Friday", workout: "day5", type: "training" },
  { day: "Saturday", workout: "intervals", type: "cardio" },
  { day: "Sunday", workout: "steady-state", type: "cardio" },
];

// ============================================================================
// PLANS
// ============================================================================

export const DEFAULT_PLAN_ID = 'hybrid';

// Plan 1: the original 12-week hybrid strength + conditioning program
const hybridPlan: Plan = {
  id: 'hybrid',
  name: '12-Week Hybrid Strength',
  shortName: 'Hybrid Strength',
  description: 'Strength + conditioning. 5 lifting days, 2 cardio days, weekly periodization.',
  durationWeeks: 12,
  weeksPerPhase: 4,
  estimatedTime: '45-60 min',
  weekConfigs,
  workoutDays: [day1, day2, day3, day4, day5],
  dayLabels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  cardioType: 'sessions',
};

// ----------------------------------------------------------------------------
// Plan 2: Jim Stoppani's 6-Week Shortcut to Shred
// 6 workouts, 2 phases (weeks 1-3 / 4-6). Cardio acceleration between every set.
// Reps periodize weekly and move in opposite directions for the multi-joint
// ("compound") vs single-joint ("isolation") workouts.
// ----------------------------------------------------------------------------

const s2sWeekConfigs: WeekConfig[] = [
  {
    weekNumber: 1, reps: '9-11', sets: 4, rest: '1 min cardio',
    focus: 'Phase 1 · Moderate — cardio acceleration between every set',
    repSchemes: { compound: '9-11', isolation: '12-15', accessory: '9-11' },
  },
  {
    weekNumber: 2, reps: '6-8', sets: 4, rest: '1 min cardio',
    focus: 'Phase 1 · Heavy — cardio acceleration between every set',
    repSchemes: { compound: '6-8', isolation: '16-20', accessory: '7-8' },
  },
  {
    weekNumber: 3, reps: '2-5', sets: 4, rest: '1 min cardio',
    focus: 'Phase 1 · Max strength — cardio acceleration between every set',
    repSchemes: { compound: '2-5', isolation: '21-30', accessory: '5-6' },
  },
  {
    weekNumber: 4, reps: '9-11', sets: 4, rest: 'RP dropset',
    focus: 'Phase 2 · Moderate — rest-pause dropset on the last set',
    repSchemes: { compound: '9-11', isolation: '12-15', accessory: '9-11' },
  },
  {
    weekNumber: 5, reps: '6-8', sets: 4, rest: 'RP dropset',
    focus: 'Phase 2 · Heavy — rest-pause dropset on the last set',
    repSchemes: { compound: '6-8', isolation: '16-20', accessory: '7-8' },
  },
  {
    weekNumber: 6, reps: '2-5', sets: 4, rest: 'RP dropset',
    focus: 'Phase 2 · Max strength — rest-pause dropset on the last set',
    repSchemes: { compound: '2-5', isolation: '21-30', accessory: '5-6' },
  },
];

// Helper to cut down on boilerplate when defining S2S exercises
function ex(
  id: string,
  name: string,
  sets: number,
  reps: string,
  opts: { core?: boolean; gif?: string; notes?: string } = {}
): Exercise {
  return {
    id,
    name,
    sets,
    reps,
    isCore: opts.core,
    exerciseDbId: opts.gif,
    notes: opts.notes,
  };
}

// --- Phase 1 (weeks 1-3) ---
const s2sP1W1: WorkoutDay = {
  id: 's2s-p1-w1', phase: 1,
  name: 'Workout 1 — Chest, Triceps, Abs (Multi-Joint)',
  shortName: 'Chest / Tri / Abs — Heavy',
  focus: 'Chest, Triceps, Abs',
  exercises: [
    ex('s2s-p1-w1-e1', 'Bench Press', 4, 'compound', { gif: '0025' }),
    ex('s2s-p1-w1-e2', 'Incline Dumbbell Press', 3, 'compound', { gif: '0314' }),
    ex('s2s-p1-w1-e3', 'Decline Smith Machine Press', 3, 'compound'),
    ex('s2s-p1-w1-e4', 'Dips', 4, 'compound', { gif: '0310' }),
    ex('s2s-p1-w1-e5', 'Close-Grip Bench Press', 4, 'compound'),
    ex('s2s-p1-w1-e6', 'Cable Crunch', 3, 'accessory', { core: true }),
    ex('s2s-p1-w1-e7', 'Smith Machine Hip Thrust', 3, 'accessory', { gif: '0604' }),
  ],
};

const s2sP1W2: WorkoutDay = {
  id: 's2s-p1-w2', phase: 1,
  name: 'Workout 2 — Shoulders, Legs, Calves (Multi-Joint)',
  shortName: 'Shoulders / Legs — Heavy',
  focus: 'Shoulders, Legs, Calves',
  exercises: [
    ex('s2s-p1-w2-e1', 'Barbell Shoulder Press', 4, 'compound'),
    ex('s2s-p1-w2-e2', 'Alternating Dumbbell Shoulder Press (Standing)', 3, 'compound'),
    ex('s2s-p1-w2-e3', 'Smith Machine One-Arm Upright Row', 3, 'compound'),
    ex('s2s-p1-w2-e4', 'Squat', 4, 'compound'),
    ex('s2s-p1-w2-e5', 'Deadlift', 3, 'compound'),
    ex('s2s-p1-w2-e6', 'Walking Lunge', 3, 'compound', { gif: '1460' }),
    ex('s2s-p1-w2-e7', 'Standing Calf Raise', 3, 'accessory', { gif: '1373' }),
    ex('s2s-p1-w2-e8', 'Seated Calf Raise', 3, 'accessory'),
  ],
};

const s2sP1W3: WorkoutDay = {
  id: 's2s-p1-w3', phase: 1,
  name: 'Workout 3 — Back, Traps, Biceps (Multi-Joint)',
  shortName: 'Back / Traps / Biceps — Heavy',
  focus: 'Back, Traps, Biceps',
  exercises: [
    ex('s2s-p1-w3-e1', 'Barbell Bent Over Row', 4, 'compound'),
    ex('s2s-p1-w3-e2', 'Dumbbell Bent-Over Row', 3, 'compound'),
    ex('s2s-p1-w3-e3', 'Seated Cable Row', 3, 'compound', { gif: '0861' }),
    ex('s2s-p1-w3-e4', 'Barbell Shrug', 4, 'compound', { gif: '0047' }),
    ex('s2s-p1-w3-e5', 'Barbell Curl', 3, 'compound', { gif: '0031' }),
    ex('s2s-p1-w3-e6', 'Barbell or EZ-Bar Preacher Curl', 3, 'compound'),
    ex('s2s-p1-w3-e7', 'Reverse-Grip Barbell Curl', 3, 'compound'),
    ex('s2s-p1-w3-e8', 'Barbell Wrist Curl', 3, 'compound'),
  ],
};

const s2sP1W4: WorkoutDay = {
  id: 's2s-p1-w4', phase: 1,
  name: 'Workout 4 — Chest, Triceps, Abs (Single-Joint)',
  shortName: 'Chest / Tri / Abs — Iso',
  focus: 'Chest, Triceps, Abs',
  exercises: [
    ex('s2s-p1-w4-e1', 'Incline Dumbbell Flye', 3, 'isolation'),
    ex('s2s-p1-w4-e2', 'Dumbbell Flye', 3, 'isolation'),
    ex('s2s-p1-w4-e3', 'Cable Crossover', 3, 'isolation', { gif: '0160' }),
    ex('s2s-p1-w4-e4', 'Triceps Pressdown', 3, 'isolation', { gif: '0860' }),
    ex('s2s-p1-w4-e5', 'Overhead Dumbbell Extension', 3, 'isolation', { gif: '0819' }),
    ex('s2s-p1-w4-e6', 'Cable Lying Triceps Extension', 3, 'isolation'),
    ex('s2s-p1-w4-e7', 'Crunch', 3, 'isolation', { core: true }),
    ex('s2s-p1-w4-e8', 'Standing Oblique Cable Crunch', 3, 'isolation', { core: true }),
  ],
};

const s2sP1W5: WorkoutDay = {
  id: 's2s-p1-w5', phase: 1,
  name: 'Workout 5 — Shoulders, Legs, Calves (Single-Joint)',
  shortName: 'Shoulders / Legs — Iso',
  focus: 'Shoulders, Legs, Calves',
  exercises: [
    ex('s2s-p1-w5-e1', 'Dumbbell Lateral Raise', 3, 'isolation', { gif: '0396' }),
    ex('s2s-p1-w5-e2', 'Barbell Front Raise', 3, 'isolation'),
    ex('s2s-p1-w5-e3', 'Dumbbell Bent-Over Lateral Raise', 3, 'isolation', { gif: '0253' }),
    ex('s2s-p1-w5-e4', 'Leg Extension', 4, 'isolation', { gif: '0582' }),
    ex('s2s-p1-w5-e5', 'Leg Curl', 4, 'isolation', { gif: '0576' }),
    ex('s2s-p1-w5-e6', 'Seated Calf Raise', 3, 'isolation'),
    ex('s2s-p1-w5-e7', 'Donkey or Leg Press Calf Raise', 3, 'isolation'),
  ],
};

const s2sP1W6: WorkoutDay = {
  id: 's2s-p1-w6', phase: 1,
  name: 'Workout 6 — Back, Traps, Biceps (Single-Joint)',
  shortName: 'Back / Traps / Biceps — Iso',
  focus: 'Back, Traps, Biceps',
  exercises: [
    ex('s2s-p1-w6-e1', 'Lat Pulldown', 3, 'isolation', { gif: '0560' }),
    ex('s2s-p1-w6-e2', 'Reverse-Grip Pulldown', 3, 'isolation'),
    ex('s2s-p1-w6-e3', 'Straight-Arm Pulldown', 3, 'isolation'),
    ex('s2s-p1-w6-e4', 'Smith Machine Behind-the-Back Shrug', 4, 'isolation'),
    ex('s2s-p1-w6-e5', 'Incline Dumbbell Curl', 3, 'isolation', { gif: '0320' }),
    ex('s2s-p1-w6-e6', 'High Cable Curl', 3, 'isolation'),
    ex('s2s-p1-w6-e7', 'Rope Cable Curl', 3, 'isolation'),
    ex('s2s-p1-w6-e8', 'Dumbbell Reverse Wrist Curl', 3, 'isolation'),
  ],
};

// --- Phase 2 (weeks 4-6): exercise swaps + rest-pause dropset on the last set ---
const s2sP2W1: WorkoutDay = {
  id: 's2s-p2-w1', phase: 2,
  name: 'Workout 1 — Chest, Triceps, Abs (Multi-Joint)',
  shortName: 'Chest / Tri / Abs — Heavy',
  focus: 'Chest, Triceps, Abs',
  exercises: [
    ex('s2s-p2-w1-e1', 'Bench Press', 4, 'compound', { gif: '0025' }),
    ex('s2s-p2-w1-e2', 'Incline Bench Press', 3, 'compound'),
    ex('s2s-p2-w1-e3', 'Decline Dumbbell Press', 3, 'compound'),
    ex('s2s-p2-w1-e4', 'Dips', 4, 'compound', { gif: '0310' }),
    ex('s2s-p2-w1-e5', 'Close-Grip Bench Press', 4, 'compound'),
    ex('s2s-p2-w1-e6', 'Smith Machine Crunch', 3, 'accessory', { core: true }),
    ex('s2s-p2-w1-e7', 'Hanging Leg Raise', 3, 'accessory', { core: true }),
  ],
};

const s2sP2W2: WorkoutDay = {
  id: 's2s-p2-w2', phase: 2,
  name: 'Workout 2 — Shoulders, Legs, Calves (Multi-Joint)',
  shortName: 'Shoulders / Legs — Heavy',
  focus: 'Shoulders, Legs, Calves',
  exercises: [
    ex('s2s-p2-w2-e1', 'Barbell Shoulder Press', 4, 'compound'),
    ex('s2s-p2-w2-e2', 'Dumbbell Shoulder Press (Seated)', 3, 'compound', { gif: '0405' }),
    ex('s2s-p2-w2-e3', 'Dumbbell Upright Row', 3, 'compound'),
    ex('s2s-p2-w2-e4', 'Squat', 4, 'compound'),
    ex('s2s-p2-w2-e5', 'Deadlift', 3, 'compound'),
    ex('s2s-p2-w2-e6', 'Leg Press', 3, 'compound', { gif: '0573' }),
    ex('s2s-p2-w2-e7', 'Standing Calf Raise', 3, 'accessory', { gif: '1373' }),
    ex('s2s-p2-w2-e8', 'Seated Calf Raise', 3, 'accessory'),
  ],
};

const s2sP2W3: WorkoutDay = {
  id: 's2s-p2-w3', phase: 2,
  name: 'Workout 3 — Back, Traps, Biceps (Multi-Joint)',
  shortName: 'Back / Traps / Biceps — Heavy',
  focus: 'Back, Traps, Biceps',
  exercises: [
    ex('s2s-p2-w3-e1', 'Barbell Bent Over Row', 4, 'compound'),
    ex('s2s-p2-w3-e2', 'Incline Dumbbell Row', 3, 'compound'),
    ex('s2s-p2-w3-e3', 'Seated Cable Row', 3, 'compound', { gif: '0861' }),
    ex('s2s-p2-w3-e4', 'Barbell Shrug', 4, 'compound', { gif: '0047' }),
    ex('s2s-p2-w3-e5', 'Barbell Curl', 3, 'compound', { gif: '0031' }),
    ex('s2s-p2-w3-e6', 'Seated Barbell Curl', 3, 'compound'),
    ex('s2s-p2-w3-e7', 'Reverse-Grip Barbell or EZ-Bar Curl', 3, 'compound'),
    ex('s2s-p2-w3-e8', 'Behind-The-Back Wrist Curl', 3, 'compound'),
  ],
};

const s2sP2W4: WorkoutDay = {
  id: 's2s-p2-w4', phase: 2,
  name: 'Workout 4 — Chest, Triceps, Abs (Single-Joint)',
  shortName: 'Chest / Tri / Abs — Iso',
  focus: 'Chest, Triceps, Abs',
  exercises: [
    ex('s2s-p2-w4-e1', 'Cable Crossover from Low Pulley', 4, 'isolation', { gif: '0160' }),
    ex('s2s-p2-w4-e2', 'Cable Crossover', 3, 'isolation', { gif: '0160' }),
    ex('s2s-p2-w4-e3', 'Dumbbell Flye', 3, 'isolation'),
    ex('s2s-p2-w4-e4', 'Overhead Cable Triceps Extension', 3, 'isolation', { gif: '0819' }),
    ex('s2s-p2-w4-e5', 'Lying Triceps Extension', 3, 'isolation'),
    ex('s2s-p2-w4-e6', 'Rope Triceps Pressdown', 3, 'isolation', { gif: '0860' }),
    ex('s2s-p2-w4-e7', 'Crossover Crunch', 3, 'isolation', { core: true }),
    ex('s2s-p2-w4-e8', 'Cable Woodchopper', 3, 'isolation', { core: true }),
  ],
};

const s2sP2W5: WorkoutDay = {
  id: 's2s-p2-w5', phase: 2,
  name: 'Workout 5 — Shoulders, Legs, Calves (Single-Joint)',
  shortName: 'Shoulders / Legs — Iso',
  focus: 'Shoulders, Legs, Calves',
  exercises: [
    ex('s2s-p2-w5-e1', 'Dumbbell Lateral Raise', 4, 'isolation', { gif: '0396' }),
    ex('s2s-p2-w5-e2', 'Cable Front Raise', 3, 'isolation'),
    ex('s2s-p2-w5-e3', 'Lying Cable Rear Delt Flye', 3, 'isolation', { gif: '0253' }),
    ex('s2s-p2-w5-e4', 'Leg Extension', 4, 'isolation', { gif: '0582' }),
    ex('s2s-p2-w5-e5', 'Leg Curl', 4, 'isolation', { gif: '0576' }),
    ex('s2s-p2-w5-e6', 'Seated Calf Raise', 3, 'isolation'),
    ex('s2s-p2-w5-e7', 'Donkey or Leg Press Calf Raise', 3, 'isolation'),
  ],
};

const s2sP2W6: WorkoutDay = {
  id: 's2s-p2-w6', phase: 2,
  name: 'Workout 6 — Back, Traps, Biceps (Single-Joint)',
  shortName: 'Back / Traps / Biceps — Iso',
  focus: 'Back, Traps, Biceps',
  exercises: [
    ex('s2s-p2-w6-e1', 'Lat Pulldown', 4, 'isolation', { gif: '0560' }),
    ex('s2s-p2-w6-e2', 'Behind-the-Neck Pulldown', 3, 'isolation'),
    ex('s2s-p2-w6-e3', 'Rope Straight-Arm Pulldown', 3, 'isolation'),
    ex('s2s-p2-w6-e4', 'Dumbbell Shrug', 4, 'isolation'),
    ex('s2s-p2-w6-e5', 'EZ-Bar Cable Curl', 3, 'isolation'),
    ex('s2s-p2-w6-e6', 'Incline Dumbbell Curl', 3, 'isolation', { gif: '0320' }),
    ex('s2s-p2-w6-e7', 'Dumbbell Hammer Curl', 3, 'isolation', { gif: '0352' }),
    ex('s2s-p2-w6-e8', 'Dumbbell Reverse Wrist Curl', 3, 'isolation'),
  ],
};

const shortcutToShredPlan: Plan = {
  id: 's2s',
  name: "Jim Stoppani's Shortcut to Shred",
  shortName: 'Shortcut to Shred',
  description: '6 weeks, 2 phases. 6 workouts with cardio acceleration between every set to torch fat.',
  durationWeeks: 6,
  weeksPerPhase: 3,
  estimatedTime: '45-60 min',
  weekConfigs: s2sWeekConfigs,
  workoutDays: [
    s2sP1W1, s2sP1W2, s2sP1W3, s2sP1W4, s2sP1W5, s2sP1W6,
    s2sP2W1, s2sP2W2, s2sP2W3, s2sP2W4, s2sP2W5, s2sP2W6,
  ],
  dayLabels: ['Workout 1', 'Workout 2', 'Workout 3', 'Workout 4', 'Workout 5', 'Workout 6'],
  cardioType: 'acceleration',
  cardioAcceleration: {
    note: 'Instead of resting between sets, do 1 minute of high-intensity cardio after every set. If a full minute is too much, drop to 30 seconds. Keep each burst as intense as possible.',
    options: [
      'KB Swing', 'Goblet Squat', 'Squat Jump', 'Box Jump', 'DB Step-up', 'BB Step-up',
      'Sprints', 'Running in Place', 'Medicine Ball Slam', 'Dumbbell Lunge', 'Lunge Jumps',
      'Side-to-Side Box Shuffle', 'Sledgehammer Swing', 'Battling Ropes', 'Rocket Jump',
      'Lateral Bound', 'Lateral Box Jump', 'Mountain Climber', 'Jump Rope', 'Knee Tuck Jump',
      'Tire Flip', 'Skipping (in place)', 'Elliptical', 'DB Clean', 'Step-up with Knee Raise',
    ],
  },
};

// All plans, in switcher order. hybrid stays first (default / existing users).
export const plans: Plan[] = [hybridPlan, shortcutToShredPlan];

export function getPlan(planId: string): Plan {
  return plans.find(p => p.id === planId) || plans[0];
}

// Which phase a given week falls in (1-indexed)
export function getPlanPhase(plan: Plan, weekNumber: number): number {
  return Math.ceil(weekNumber / plan.weeksPerPhase);
}

export function getPhaseCount(plan: Plan): number {
  return Math.ceil(plan.durationWeeks / plan.weeksPerPhase);
}

// The workout days to show for a given week. For plans whose exercises change
// by phase (S2S), this returns only the current phase's workouts.
export function getPlanDaysForWeek(plan: Plan, weekNumber: number): WorkoutDay[] {
  const phased = plan.workoutDays.some(d => d.phase !== undefined);
  if (!phased) return plan.workoutDays;
  const phase = getPlanPhase(plan, weekNumber);
  return plan.workoutDays.filter(d => d.phase === phase);
}

// Find the plan a given workout day belongs to
export function getPlanForDay(dayId: string): Plan | undefined {
  return plans.find(p => p.workoutDays.some(d => d.id === dayId));
}

// Get workout day by ID (searches every plan)
export function getWorkoutDay(dayId: string): WorkoutDay | undefined {
  for (const plan of plans) {
    const day = plan.workoutDays.find(d => d.id === dayId);
    if (day) return day;
  }
  return undefined;
}

