import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

interface SuccessModalProps {
  isOpen: boolean;
  challengeNumber: number;
  totalChallenges: number;
  points: number;
  stars: number;
  onNextChallenge: () => void;
  onGoToLevels: () => void;
}

export default function SuccessModal({
  isOpen,
  challengeNumber,
  totalChallenges,
  points,
  stars,
  onNextChallenge,
  onGoToLevels,
}: SuccessModalProps) {
  const navigate = useNavigate();
  const isLastChallenge = challengeNumber >= totalChallenges;

  const handleGoToLevels = () => {
    if (onGoToLevels) {
      onGoToLevels();
    } else {
      navigate('/levels');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onNextChallenge}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-cyber-dark border-2 border-cyber-cyan rounded-lg shadow-neon-cyan p-8 max-w-md w-full relative">
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="text-center mb-6"
              >
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-3xl font-bold text-cyber-cyan mb-2">
                  Challenge Complete!
                </h2>
                <p className="text-cyber-white/80">
                  {isLastChallenge
                    ? 'You completed all challenges!'
                    : `Challenge ${challengeNumber} of ${totalChallenges} completed`}
                </p>
              </motion.div>

              {/* Stars */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="text-center mb-6"
              >
                <div className="flex justify-center gap-3 items-center">
                  {[1, 2, 3].map((starNum) => (
                    <motion.div
                      key={starNum}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ 
                        scale: starNum <= stars ? 1 : 0.6,
                        rotate: 0,
                        opacity: starNum <= stars ? 1 : 0.3
                      }}
                      transition={{ 
                        delay: 0.4 + (starNum - 1) * 0.1,
                        type: 'spring',
                        stiffness: 200
                      }}
                      className="relative"
                    >
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                        className="drop-shadow-lg"
                      >
                        {/* Gradient definition */}
                        <defs>
                          <linearGradient id={`starGradient-${starNum}`} x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#ffd700" stopOpacity="1" />
                            <stop offset="50%" stopColor="#ffaa00" stopOpacity="1" />
                            <stop offset="100%" stopColor="#ff8800" stopOpacity="1" />
                          </linearGradient>
                        </defs>
                        {/* Dark outline */}
                        <path
                          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                          fill={starNum <= stars ? "#4a2c5a" : "#2a1a35"}
                          stroke="#1a0f20"
                          strokeWidth="0.5"
                        />
                        {/* Golden fill */}
                        {starNum <= stars && (
                          <path
                            d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                            fill={`url(#starGradient-${starNum})`}
                            opacity="0.9"
                          />
                        )}
                        {/* Highlight */}
                        {starNum <= stars && (
                          <path
                            d="M12 4L14.5 9L20 9.5L16 13.5L17 19L12 16.5L7 19L8 13.5L4 9.5L9.5 9L12 4Z"
                            fill="#fff"
                            opacity="0.3"
                          />
                        )}
                      </svg>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Points */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-center mb-6"
              >
                <div className="text-cyber-cyan/60 text-sm mb-1">Points Earned</div>
                <div className="text-4xl font-bold text-cyber-cyan">{points}</div>
              </motion.div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col gap-3"
              >
                {isLastChallenge ? (
                  <Button
                    onClick={handleGoToLevels}
                    variant="primary"
                    className="w-full"
                  >
                    Back to Levels
                  </Button>
                ) : (
                  <Button
                    onClick={onNextChallenge}
                    variant="primary"
                    className="w-full"
                  >
                    Next Challenge
                  </Button>
                )}
                <Button
                  onClick={handleGoToLevels}
                  variant="secondary"
                  className="w-full"
                >
                  Back to Levels
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

