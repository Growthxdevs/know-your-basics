import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { Challenge } from '../../types/challenge';
import CodeEditor from './CodeEditor';
import PreviewPanel from './PreviewPanel';
import LivesCounter from './LivesCounter';
import Timer from './Timer';
import ChallengeHeader from './ChallengeHeader';
import SuccessModal from './SuccessModal';
import Button from '../ui/Button';
import { calculateScore, calculateStars } from '../../utils/helpers';

interface GameArenaProps {
  challenge: Challenge;
  challengeNumber: number;
  totalChallenges: number;
  lives: number;
  timeRemaining: number;
  onComplete: () => void;
  onFail: () => void;
  onTimeout: () => void;
  onCodeChange: (code: string) => void;
  onNextChallenge?: () => void;
  onPauseGame?: (pause: boolean) => void;
  initialCode: string;
}

export default function GameArena({
  challenge,
  challengeNumber,
  totalChallenges,
  lives,
  timeRemaining,
  onComplete,
  onFail,
  onTimeout,
  onCodeChange,
  onNextChallenge,
  onPauseGame,
  initialCode
}: GameArenaProps) {
  const [userCode, setUserCode] = useState(initialCode);
  const [codeToRun, setCodeToRun] = useState(initialCode);
  const [previewKey, setPreviewKey] = useState(0);
  const [isValidating, setIsValidating] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [earnedStars, setEarnedStars] = useState(0);
  const [challengeStartTime, setChallengeStartTime] = useState<number>(Date.now());
  const prevChallengeIdRef = useRef<string>(challenge.id);

  // Update code when challenge changes
  useEffect(() => {
    // Only update if challenge actually changed
    if (prevChallengeIdRef.current !== challenge.id) {
      prevChallengeIdRef.current = challenge.id;
      setUserCode(initialCode);
      setCodeToRun(initialCode);
      setPreviewKey(0); // Reset preview key for new challenge
      setShowSuccessModal(false);
      setChallengeStartTime(Date.now()); // Track when challenge starts
      onCodeChange(initialCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge.id, initialCode]);

  const handleCodeChange = (value: string | undefined) => {
    const code = value || '';
    setUserCode(code);
    onCodeChange(code);
  };

  const handleRunCode = async () => {
    console.log('Run Code clicked, current userCode:', userCode.substring(0, 100));
    // Update the preview with the current code and force remount
    setCodeToRun(userCode);
    setPreviewKey(prev => prev + 1); // Force remount of PreviewPanel
    console.log('codeToRun state set to:', userCode.substring(0, 100));
    
    setIsValidating(true);
    try {
      const { validateSolution } = await import('../../lib/validator');
      const isValid = await validateSolution(challenge, userCode);
      
      if (isValid) {
        // Calculate points and stars before showing modal
        const points = calculateScore(timeRemaining, challenge.timeLimit, challenge.difficulty);
        
        // Calculate stars based on time taken
        let stars = 0;
        if (!isFinite(timeRemaining) || timeRemaining === Infinity) {
          // For infinite time (basic level), calculate based on actual time taken
          const timeTakenSeconds = Math.floor((Date.now() - challengeStartTime) / 1000);
          if (timeTakenSeconds <= 60) {
            stars = 3;
          } else if (timeTakenSeconds <= 120) {
            stars = 2;
          } else {
            stars = 1;
          }
        } else {
          stars = calculateStars(timeRemaining, challenge.timeLimit);
        }
        
        setEarnedPoints(points);
        setEarnedStars(stars);
        setShowSuccessModal(true);
        // Pause the game timer while modal is shown
        if (onPauseGame) {
          onPauseGame(true);
        }
        // Don't call onComplete here - wait for user to click "Next Challenge"
      } else {
        onFail();
      }
    } catch (error) {
      console.error('Validation error:', error);
      onFail();
    } finally {
      setIsValidating(false);
    }
  };

  const handleNextChallenge = () => {
    setShowSuccessModal(false);
    // Resume the game timer
    if (onPauseGame) {
      onPauseGame(false);
    }
    // Call onComplete to update score and advance challenge
    onComplete();
    // Then call parent's handler for any additional logic
    if (onNextChallenge) {
      onNextChallenge();
    }
  };

  const handleGoToLevels = () => {
    setShowSuccessModal(false);
    // Resume the game timer (though we're leaving, it's good practice)
    if (onPauseGame) {
      onPauseGame(false);
    }
    // Navigation will be handled by SuccessModal component
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="container mx-auto px-4 py-6"
    >
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <LivesCounter lives={lives} />
        <ChallengeHeader 
          challenge={challenge} 
          challengeNumber={challengeNumber}
          totalChallenges={totalChallenges}
        />
        <Timer timeRemaining={timeRemaining} onTimeout={onTimeout} />
      </div>

      {/* Main Game Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4" style={{ height: 'calc(100vh - 300px)' }}>
        {/* Code Editor */}
        <div className="bg-cyber-dark rounded-lg overflow-hidden border-2 border-cyber-cyan/30 h-full">
          <CodeEditor
            initialCode={userCode}
            onChange={handleCodeChange}
          />
        </div>

        {/* Preview Panel */}
        <div className="h-full w-full flex flex-col">
          <PreviewPanel
            key={`preview-${challenge.id}-${previewKey}`}
            html={challenge.initialHTML}
            css={challenge.initialCSS}
            code={codeToRun}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <Button
          onClick={handleRunCode}
          disabled={isValidating || showSuccessModal}
          variant="primary"
        >
          {isValidating ? 'Validating...' : 'Run Code'}
        </Button>
      </div>

      {/* Success Modal */}
        <SuccessModal
          isOpen={showSuccessModal}
          challengeNumber={challengeNumber}
          totalChallenges={totalChallenges}
          points={earnedPoints}
          stars={earnedStars}
          onNextChallenge={handleNextChallenge}
          onGoToLevels={handleGoToLevels}
        />
    </motion.div>
  );
}

