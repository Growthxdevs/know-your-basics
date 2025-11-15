import { basicChallenges } from './basic';
import { intermediateChallenges } from './intermediate';
import { advancedChallenges } from './advanced';
import type { Challenge, Level } from '../../types/challenge';

export const challenges: Record<Level, Challenge[]> = {
  basic: basicChallenges,
  intermediate: intermediateChallenges,
  advanced: advancedChallenges
};

export function getChallengesByLevel(level: Level): Challenge[] {
  return challenges[level] || [];
}

export function getChallengeById(id: string): Challenge | undefined {
  return Object.values(challenges)
    .flat()
    .find(challenge => challenge.id === id);
}

