import { create } from 'zustand'

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost'
export type Level = 'basic' | 'intermediate' | 'advanced'

interface GameState {
  lives: number
  score: number
  currentLevel: Level
  currentChallengeIndex: number
  timeRemaining: number
  isGameActive: boolean
  completedChallenges: string[]
  userCode: string
  gameStatus: GameStatus
  
  loseLife: () => void
  incrementScore: (points: number) => void
  nextChallenge: () => void
  resetGame: () => void
  decrementTime: () => void
  setGameActive: (active: boolean) => void
  setGameStatus: (status: GameStatus) => void
  setUserCode: (code: string) => void
  setCurrentLevel: (level: Level) => void
  setTimeRemaining: (time: number) => void
  addCompletedChallenge: (challengeId: string) => void
}

export const useGameStore = create<GameState>((set) => ({
  lives: 10,
  score: 0,
  currentLevel: 'basic',
  currentChallengeIndex: 0,
  timeRemaining: Infinity, // Infinite time for basic level
  isGameActive: false,
  completedChallenges: [],
  userCode: '',
  gameStatus: 'idle',
  
  loseLife: () => set((state) => ({ lives: state.lives - 1 })),
  incrementScore: (points) => set((state) => ({ score: state.score + points })),
  nextChallenge: () => set((state) => ({ currentChallengeIndex: state.currentChallengeIndex + 1 })),
  resetGame: () => set({ 
    lives: 10, 
    score: 0, 
    currentChallengeIndex: 0, 
    timeRemaining: Infinity, // Will be set based on level
    isGameActive: false,
    completedChallenges: [],
    userCode: '',
    gameStatus: 'idle'
  }),
  decrementTime: () => set((state) => {
    // Don't decrement infinite time
    if (!isFinite(state.timeRemaining) || state.timeRemaining === Infinity) {
      return state;
    }
    return { timeRemaining: Math.max(0, state.timeRemaining - 1) };
  }),
  setGameActive: (active) => set({ isGameActive: active }),
  setGameStatus: (status) => set({ gameStatus: status }),
  setUserCode: (code) => set({ userCode: code }),
  setCurrentLevel: (level) => set({ currentLevel: level }),
  setTimeRemaining: (time) => set({ timeRemaining: time }),
  addCompletedChallenge: (challengeId) => set((state) => ({
    completedChallenges: [...state.completedChallenges, challengeId]
  }))
}))

