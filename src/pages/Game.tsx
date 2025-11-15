import { useEffect, useMemo, useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStore } from "../store/gameStore";
import { useGameState } from "../hooks/useGameState";
import { useTimer } from "../hooks/useTimer";
import { getChallengesByLevel } from "../data/challenges";
import GameArena from "../components/game/GameArena";

export default function Game() {
  const navigate = useNavigate();
  const currentLevel = useGameStore((state) => state.currentLevel);
  const currentChallengeIndex = useGameStore(
    (state) => state.currentChallengeIndex
  );
  const setGameActive = useGameStore((state) => state.setGameActive);
  const setTimeRemaining = useGameStore((state) => state.setTimeRemaining);
  const setUserCode = useGameStore((state) => state.setUserCode);
  const setGameStatus = useGameStore((state) => state.setGameStatus);

  const {
    lives,
    timeRemaining,
    isGameActive,
    gameStatus,
    submitAnswer,
    decrementTime,
    setGameActive: setActive,
  } = useGameState();

  const loseLife = useGameStore((state) => state.loseLife);

  const challenges = useMemo(
    () => getChallengesByLevel(currentLevel),
    [currentLevel]
  );
  const currentChallenge = challenges[currentChallengeIndex];
  const [isPaused, setIsPaused] = useState(false);

  // Initialize game - only run when level or challenge index changes
  useEffect(() => {
    console.log("Game initialization:", {
      currentLevel,
      currentChallengeIndex,
      challengesLength: challenges.length,
    });

    // Check if challenges array is empty or index is out of bounds
    if (!challenges || challenges.length === 0) {
      console.error("No challenges found for level:", currentLevel);
      navigate("/levels");
      return;
    }

    if (
      currentChallengeIndex < 0 ||
      currentChallengeIndex >= challenges.length
    ) {
      console.error(
        "Invalid challenge index:",
        currentChallengeIndex,
        "for challenges length:",
        challenges.length
      );
      navigate("/levels");
      return;
    }

    const challenge = challenges[currentChallengeIndex];
    if (!challenge) {
      console.error("Current challenge is undefined");
      navigate("/levels");
      return;
    }

    console.log("Initializing game with challenge:", challenge.id);
    // Initialize game state
    setGameStatus("playing");
    setGameActive(true);
    setActive(true);
    // Set infinite time for basic level, otherwise use challenge time limit
    const timeToSet = currentLevel === "basic" ? Infinity : challenge.timeLimit;
    setTimeRemaining(timeToSet);
    setUserCode(challenge.starterCode);
  }, [
    currentLevel,
    currentChallengeIndex,
    challenges,
    setGameActive,
    setActive,
    setTimeRemaining,
    setUserCode,
    setGameStatus,
    navigate,
  ]);

  // Timer hook
  useTimer({
    timeRemaining,
    isActive: isGameActive && gameStatus === "playing" && !isPaused,
    onTick: decrementTime,
    onTimeout: () => {
      setGameStatus("lost");
      setGameActive(false);
      navigate("/results");
    },
  });

  // Check game status
  useEffect(() => {
    if (gameStatus === "won" || gameStatus === "lost") {
      setGameActive(false);
      navigate("/results");
    }
  }, [gameStatus, setGameActive, navigate]);

  // Check if all challenges completed
  useEffect(() => {
    if (currentChallengeIndex >= challenges.length && lives > 0) {
      setGameStatus("won");
      setGameActive(false);
      navigate("/results");
    }
  }, [
    currentChallengeIndex,
    challenges.length,
    lives,
    setGameStatus,
    setGameActive,
    navigate,
  ]);

  // Show loading state while initializing
  if (!currentChallenge || challenges.length === 0) {
    return (
      <div className="min-h-screen bg-cyber-black flex items-center justify-center">
        <div className="text-cyber-cyan text-xl">Loading game...</div>
      </div>
    );
  }

  const handleComplete = async () => {
    // This is called when user clicks "Next Challenge" in the modal
    // Update score and advance to next challenge
    await submitAnswer(currentChallenge, useGameStore.getState().userCode);
  };

  const handleNextChallenge = () => {
    // Check if this was the last challenge
    if (currentChallengeIndex + 1 >= challenges.length) {
      setGameStatus("won");
      setGameActive(false);
      navigate("/results");
    } else {
      // Challenge will advance automatically via nextChallenge() in submitAnswer
      // Just need to reset the timer and code for the new challenge
      const nextChallenge = challenges[currentChallengeIndex + 1];
      if (nextChallenge) {
        // Set infinite time for basic level, otherwise use challenge time limit
        const timeToSet =
          currentLevel === "basic" ? Infinity : nextChallenge.timeLimit;
        setTimeRemaining(timeToSet);
        setUserCode(nextChallenge.starterCode);
      }
    }
  };

  const handleFail = () => {
    // Lose a life when answer is incorrect
    loseLife();

    // Check if game should end (no lives left)
    // Check the updated lives value from the store
    const updatedLives = useGameStore.getState().lives;
    if (updatedLives <= 0) {
      setGameStatus("lost");
      setGameActive(false);
      // Use setTimeout to ensure state is updated before navigation
      setTimeout(() => {
        navigate("/results");
      }, 100);
    }
  };

  const handleTimeout = () => {
    setGameStatus("lost");
    setGameActive(false);
    navigate("/results");
  };

  const handleCodeChange = useCallback(
    (code: string) => {
      setUserCode(code);
    },
    [setUserCode]
  );

  return (
    <div className="min-h-screen bg-cyber-black">
      <GameArena
        challenge={currentChallenge}
        challengeNumber={currentChallengeIndex + 1}
        totalChallenges={challenges.length}
        lives={lives}
        timeRemaining={timeRemaining}
        onComplete={handleComplete}
        onFail={handleFail}
        onTimeout={handleTimeout}
        onCodeChange={handleCodeChange}
        onNextChallenge={handleNextChallenge}
        onPauseGame={setIsPaused}
        initialCode={currentChallenge.starterCode}
      />
    </div>
  );
}
