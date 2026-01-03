'use client';

import { useState } from 'react';
import Image from 'next/image';

// Mapping of exerciseDbId to direct GIF URLs from ExerciseDB
// These are cached URLs to avoid API calls
const exerciseGifUrls: Record<string, string> = {
  // Day 1 - Push A
  '0025': 'https://v2.exercisedb.io/image/xlY8iMXpxVsKC0', // Barbell Bench Press
  '0314': 'https://v2.exercisedb.io/image/KfM-mJjj5gShMR', // Incline Dumbbell Press
  '0160': 'https://v2.exercisedb.io/image/qbK52yMvXIPBgT', // Cable Flye
  '0310': 'https://v2.exercisedb.io/image/dZkGPSQj6Hd-fZ', // Dips
  '0860': 'https://v2.exercisedb.io/image/3qRjJU3L47wJDN', // Rope Pushdown
  '0819': 'https://v2.exercisedb.io/image/vwCGpzLBJWG8XR', // Overhead Tricep Extension
  
  // Day 2 - Pull A
  '0651': 'https://v2.exercisedb.io/image/CyGzLCVa4BCRvb', // Pull-ups
  '0085': 'https://v2.exercisedb.io/image/p3lS7kIdNJoG2S', // Dumbbell Romanian Deadlift
  '0861': 'https://v2.exercisedb.io/image/vfGD8BvDNjhXrj', // Seated Cable Row
  '1316': 'https://v2.exercisedb.io/image/2Y4gq-NQiQJd4X', // Chest-Supported Row
  '0313': 'https://v2.exercisedb.io/image/i0dEiHrM5DLCYe', // Face Pull
  '0031': 'https://v2.exercisedb.io/image/U6aPXJRkGw6vPO', // Barbell Curl
  '0320': 'https://v2.exercisedb.io/image/Eo9PKT0mgjMvGJ', // Incline Dumbbell Curl
  
  // Day 3 - Legs
  '0585': 'https://v2.exercisedb.io/image/wzUWe0FvKkLAOt', // Hack Squat
  '0573': 'https://v2.exercisedb.io/image/rlDEhLmYU4H8LZ', // Leg Press
  '1460': 'https://v2.exercisedb.io/image/6sClJKEG4-NMzr', // Walking Lunges
  '0604': 'https://v2.exercisedb.io/image/EJzQP8AJcBqxeT', // Hip Thrust
  '0576': 'https://v2.exercisedb.io/image/sD9lCF3TjPVx37', // Lying Leg Curl
  '0582': 'https://v2.exercisedb.io/image/pHXA4FVrqNFwb3', // Leg Extension
  '1373': 'https://v2.exercisedb.io/image/BQOZNd5TjKwEhT', // Standing Calf Raise
  
  // Day 4 - Push B
  '0405': 'https://v2.exercisedb.io/image/W6vqNRcLtMKf9U', // Seated DB Shoulder Press
  '0572': 'https://v2.exercisedb.io/image/RN3YhDCv4ejuM4', // Landmine Press
  '0396': 'https://v2.exercisedb.io/image/9FBZkLxNMXrCE4', // Lateral Raise
  '0253': 'https://v2.exercisedb.io/image/EGKqMvDbLNWJH4', // Rear Delt Fly
  '0047': 'https://v2.exercisedb.io/image/Yd9NqCRv3hFLJj', // Barbell Shrugs
  
  // Day 5 - Pull B + Posterior Chain
  '0336': 'https://v2.exercisedb.io/image/RN8PKGvN4Mf5hT', // Rack Pull
  '0381': 'https://v2.exercisedb.io/image/3XJNC5HGM8vTFU', // Single-Leg RDL
  '0560': 'https://v2.exercisedb.io/image/6NBJ4H8kCGYXPL', // Lat Pulldown Close Grip
  '0873': 'https://v2.exercisedb.io/image/bVCE2hKTgPvWJf', // Cable Pull-Through
  '1428': 'https://v2.exercisedb.io/image/JYqb7KLNMXTjfP', // Glute-Ham Raise
  '0352': 'https://v2.exercisedb.io/image/SvDgN5KqL4XMTJ', // Hammer Curl
  '1421': 'https://v2.exercisedb.io/image/VJCMq7KgNfL4P8', // Reverse Hyperextension
};

// Fallback static descriptions for when GIFs don't load
const exerciseDescriptions: Record<string, string> = {
  '0025': 'Lie flat, grip bar shoulder-width, lower to chest, press up',
  '0314': 'Incline bench 30-45°, press dumbbells up, control descent',
  '0160': 'Low pulley cables, arms wide, bring together at chest height',
  '0310': 'Lean forward, lower body, press back up, full extension',
  '0860': 'Rope attachment, elbows fixed, extend arms down, squeeze',
  '0819': 'Cable or dumbbell overhead, extend arms up, lower behind head',
  '0651': 'Hang from bar, pull chin over bar, control descent',
  '0085': 'Dumbbells at thighs, hinge at hips, stretch hamstrings',
  '0861': 'Sit upright, pull handle to torso, squeeze shoulder blades',
  '1316': 'Chest on pad, row dumbbells up, squeeze back',
  '0313': 'High pulley, pull to face, external rotate at top',
  '0031': 'Stand, curl bar up, keep elbows fixed, squeeze at top',
  '0320': 'Incline bench, curl dumbbells, full stretch at bottom',
  '0585': 'Shoulders under pads, feet high, squat deep, drive up',
  '0573': 'Feet shoulder-width, lower sled, press through heels',
  '1460': 'Step forward, lower back knee, drive through front heel',
  '0604': 'Upper back on bench, drive hips up, squeeze glutes at top',
  '0576': 'Lie face down, curl heels to glutes, control eccentric',
  '0582': 'Sit, extend legs fully, squeeze quads, lower slowly',
  '1373': 'Stand on platform, raise heels high, pause, lower fully',
  '0405': 'Sit upright, press dumbbells overhead, control descent',
  '0572': 'Bar in corner, press up and across body, alternate arms',
  '0396': 'Slight lean forward, raise arms to sides, control descent',
  '0253': 'Bend forward, fly arms out to sides, squeeze rear delts',
  '0047': 'Stand, shrug shoulders up, hold at top, lower slowly',
  '0336': 'Bar at mid-shin, hip hinge, drive hips forward, squeeze',
  '0381': 'Stand on one leg, hinge forward, stretch hamstring',
  '0560': 'Close grip, pull bar to chest, squeeze lats, control up',
  '0873': 'Face away from cable, hinge and pull through, squeeze glutes',
  '1428': 'Hook feet, lower torso, curl back up using hamstrings',
  '0352': 'Palms facing, curl dumbbells up, squeeze forearms',
  '1421': 'Lie face down on pad, raise legs using glutes',
};

interface ExerciseGifProps {
  exerciseDbId: string;
  exerciseName: string;
}

export default function ExerciseGif({ exerciseDbId, exerciseName }: ExerciseGifProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const gifUrl = exerciseGifUrls[exerciseDbId];
  const description = exerciseDescriptions[exerciseDbId];

  // If no URL or error, show description
  if (!gifUrl || imageError) {
    return (
      <div className="bg-[var(--background)] rounded-lg p-4">
        <div className="text-sm text-[var(--muted)]">
          <span className="font-medium text-[var(--foreground)]">Form: </span>
          {description || 'No description available'}
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-[var(--background)] rounded-lg overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <Image
        src={gifUrl}
        alt={exerciseName}
        width={400}
        height={300}
        className={`w-full h-48 object-contain transition-opacity ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImageError(true);
          setIsLoading(false);
        }}
        unoptimized
      />
      {description && (
        <div className="p-3 text-sm text-[var(--muted)] border-t border-[var(--border)]">
          <span className="font-medium text-[var(--foreground)]">Form: </span>
          {description}
        </div>
      )}
    </div>
  );
}

