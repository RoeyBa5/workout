# Workout Tracker

A mobile-first 12-week hybrid strength and conditioning program tracker built with Next.js and Supabase.

## Features

- **12-Week Program**: Complete workout plan with weekly periodization
- **Weight Logging**: Track weights for each exercise with Supabase persistence
- **Weight History**: View your previous weights for each exercise
- **Exercise Animations**: GIFs and form cues for each exercise
- **Password Protection**: Simple password-based access control
- **Mobile-First Design**: Optimized for gym use on your phone
- **Dark Theme**: Easy on the eyes in any lighting

## Tech Stack

- **Frontend**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Simple password middleware
- **Deployment**: Vercel

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# App Password (for access control)
APP_PASSWORD=your_password_here
```

## Deployment to Vercel

### Option 1: Git Integration (Recommended)

1. Push this repo to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "New Project" and import your GitHub repo
4. Add the environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `APP_PASSWORD`
5. Deploy!

### Option 2: Vercel CLI

```bash
# Login to Vercel
npx vercel login

# Deploy
npx vercel deploy --prod
```

## Database Schema

The app uses a single table in Supabase:

```sql
CREATE TABLE exercise_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  exercise_name TEXT NOT NULL,
  weight DECIMAL(5,2) NOT NULL,
  reps INTEGER,
  sets INTEGER,
  workout_day TEXT NOT NULL,
  week_number INTEGER NOT NULL,
  logged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  notes TEXT
);
```

## Program Structure

- **Monday**: Push A (Chest + Triceps)
- **Tuesday**: Pull A (Back + Biceps + Glute Hinge)
- **Wednesday**: Legs (Primary Leg Day)
- **Thursday**: Push B (Shoulders + Traps)
- **Friday**: Pull B + Posterior Chain
- **Saturday**: Interval Running
- **Sunday**: Easy Run (Zone 2)

### Periodization

| Week | Reps | Sets | Rest | Focus |
|------|------|------|------|-------|
| 1, 5, 9 | 12-15 | 3 | 60s | Endurance |
| 2, 6, 10 | 9-11 | 3 | 90s | Hypertrophy |
| 3, 7, 11 | 6-8 | 4 | 2min | Strength |
| 4, 8, 12 | 3-5 | 4 | 2-3min | Max Strength |

## Default Password

The default password is `workout2024`. Change it by updating the `APP_PASSWORD` environment variable.
