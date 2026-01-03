// Complete 12-week workout program data structure

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string; // Can be "12-15", "AMRAP", etc.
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
}

export interface WeekConfig {
  weekNumber: number;
  reps: string;
  sets: number;
  rest: string;
  focus: string;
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

export function getWeekConfig(weekNumber: number): WeekConfig {
  return weekConfigs.find(w => w.weekNumber === weekNumber) || weekConfigs[0];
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
export function getExercisesForWeek(day: WorkoutDay, weekNumber: number): Exercise[] {
  const weekConfig = getWeekConfig(weekNumber);
  
  return day.exercises.map(exercise => {
    if (exercise.reps === "week") {
      return {
        ...exercise,
        sets: weekConfig.sets,
        reps: weekConfig.reps,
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

// Get workout day by ID
export function getWorkoutDay(dayId: string): WorkoutDay | undefined {
  return workoutDays.find(d => d.id === dayId);
}

