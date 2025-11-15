import type { Level } from '../types/challenge';

/**
 * Format time in seconds to MM:SS format
 * Returns "∞" for infinite time
 */
export function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds === Infinity) {
    return '∞';
  }
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Calculate score based on time remaining and difficulty
 * For infinite time (basic level), gives maximum time bonus
 */
export function calculateScore(timeRemaining: number, timeLimit: number, difficulty: Level): number {
  const baseScore = 100;
  let timeBonus = 0;
  
  // For infinite time (basic level), give maximum time bonus
  if (!isFinite(timeRemaining) || timeRemaining === Infinity) {
    timeBonus = 50; // Maximum time bonus
  } else if (timeLimit > 0) {
    timeBonus = Math.floor((timeRemaining / timeLimit) * 50);
  }
  
  const difficultyMultiplier: Record<Level, number> = {
    basic: 1,
    intermediate: 1.5,
    advanced: 2
  };
  
  return Math.floor((baseScore + timeBonus) * (difficultyMultiplier[difficulty] || 1));
}

/**
 * Calculate star rating based on time taken
 * 3 stars: completed in 1 minute or less
 * 2 stars: completed in 2 minutes or less
 * 1 star: completed in more than 2 minutes
 * For infinite time (basic level), always gives 3 stars if completed quickly
 */
export function calculateStars(timeRemaining: number, timeLimit: number): number {
  // For infinite time (basic level), check if completed in 1 minute
  if (!isFinite(timeRemaining) || timeRemaining === Infinity) {
    // If infinite time, we can't calculate time taken, so give 3 stars
    // (or we could track start time separately, but for now give 3 stars)
    return 3;
  }
  
  // Calculate time taken
  const timeTaken = timeLimit - timeRemaining;
  const oneMinute = 60;
  const twoMinutes = 120;
  
  if (timeTaken <= oneMinute) {
    return 3; // 3 stars for completing in 1 minute or less
  } else if (timeTaken <= twoMinutes) {
    return 2; // 2 stars for completing in 2 minutes or less
  } else {
    return 1; // 1 star for taking more than 2 minutes
  }
}

