import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our database
export interface ExerciseLog {
  id: string;
  exercise_name: string;
  weight: number;
  reps: number | null;
  sets: number | null;
  workout_day: string;
  week_number: number;
  logged_at: string;
  notes: string | null;
}

// Helper functions
export async function logExercise(
  exerciseName: string,
  weight: number,
  workoutDay: string,
  weekNumber: number,
  reps?: number,
  sets?: number,
  notes?: string
): Promise<ExerciseLog | null> {
  const { data, error } = await supabase
    .from('exercise_logs')
    .insert({
      exercise_name: exerciseName,
      weight,
      workout_day: workoutDay,
      week_number: weekNumber,
      reps: reps ?? null,
      sets: sets ?? null,
      notes: notes ?? null,
    })
    .select()
    .single();

  if (error) {
    console.error('Error logging exercise:', error);
    return null;
  }

  return data;
}

export async function getExerciseHistory(
  exerciseName: string,
  limit: number = 10,
  // Restrict history to a specific plan's workout days so logs from different
  // plans that happen to share an exercise name stay separate.
  dayIds?: string[]
): Promise<ExerciseLog[]> {
  let query = supabase
    .from('exercise_logs')
    .select('*')
    .eq('exercise_name', exerciseName);

  if (dayIds && dayIds.length > 0) {
    query = query.in('workout_day', dayIds);
  }

  const { data, error } = await query
    .order('logged_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching exercise history:', error);
    return [];
  }

  return data || [];
}

export async function getLatestWeight(exerciseName: string): Promise<number | null> {
  const { data, error } = await supabase
    .from('exercise_logs')
    .select('weight')
    .eq('exercise_name', exerciseName)
    .order('logged_at', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    return null;
  }

  return data?.weight ?? null;
}

export async function deleteExerciseLog(logId: string): Promise<boolean> {
  const { error } = await supabase
    .from('exercise_logs')
    .delete()
    .eq('id', logId);

  if (error) {
    console.error('Error deleting exercise log:', error);
    return false;
  }

  return true;
}

