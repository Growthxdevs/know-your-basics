import { useGameStore } from '../store/gameStore';
import { validateSolution } from '../lib/validator';
import type { Challenge } from '../types/challenge';
import { calculateScore } from '../utils/helpers';

export function useGameState() {
  const {
    lives,
    score,
    currentChallengeIndex,
    timeRemaining,
    isGameActive,
    gameStatus,
    loseLife,
    incrementScore,
    nextChallenge,
    setGameActive,
    setGameStatus,
    decrementTime,
    addCompletedChallenge
  } = useGameStore();

  const submitAnswer = async (challenge: Challenge, userCode: string) => {
    const isValid = await validateSolution(challenge, userCode);

    if (isValid) {
      const points = calculateScore(timeRemaining, challenge.timeLimit, challenge.difficulty);
      incrementScore(points);
      addCompletedChallenge(challenge.id);
      nextChallenge();
      return { success: true, points };
    } else {
      loseLife();
      if (lives <= 1) {
        setGameStatus('lost');
        setGameActive(false);
      }
      return { success: false };
    }
  };

  return {
    lives,
    score,
    currentChallengeIndex,
    timeRemaining,
    isGameActive,
    gameStatus,
    submitAnswer,
    decrementTime,
    setGameActive,
    setGameStatus
  };
}

