export const LEVELS = {
  basic: {
    name: 'Basic',
    color: '#00ffff',
    challengesCount: 5,
    estimatedTime: '15 min'
  },
  intermediate: {
    name: 'Intermediate',
    color: '#ffaa00',
    challengesCount: 5,
    estimatedTime: '25 min'
  },
  advanced: {
    name: 'Advanced',
    color: '#ff0055',
    challengesCount: 5,
    estimatedTime: '40 min'
  }
} as const;

export const POINTS_PER_CHALLENGE = 100;
export const INITIAL_LIVES = 10;
export const DEFAULT_TIME_LIMIT = 180; // seconds

