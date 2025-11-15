import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function Results() {
  const navigate = useNavigate();
  const { score, gameStatus, currentLevel, resetGame } = useGameStore();

  const isWin = gameStatus === 'won';

  const handleRetry = () => {
    resetGame();
    navigate('/game');
  };

  const handleNextLevel = () => {
    resetGame();
    navigate('/levels');
  };

  const handleHome = () => {
    resetGame();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <Card className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mb-6"
          >
            {isWin ? (
              <div className="text-6xl mb-4">🎉</div>
            ) : (
              <div className="text-6xl mb-4">💀</div>
            )}
          </motion.div>

          <motion.h1
            className={`text-4xl md:text-5xl font-bold mb-4 ${
              isWin ? 'text-cyber-cyan' : 'text-cyber-red'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {isWin ? 'Victory!' : 'Game Over'}
          </motion.h1>

          <motion.div
            className="space-y-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="text-2xl">
              <span className="text-cyber-cyan/70">Final Score: </span>
              <span className="font-bold text-cyber-cyan">{score}</span>
            </div>
            <div className="text-lg text-cyber-white/70">
              Level: <span className="capitalize">{currentLevel}</span>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {isWin ? (
              <>
                <Button onClick={handleNextLevel} variant="primary">
                  Next Level
                </Button>
                <Button onClick={handleRetry} variant="secondary">
                  Play Again
                </Button>
              </>
            ) : (
              <>
                <Button onClick={handleRetry} variant="primary">
                  Retry
                </Button>
                <Button onClick={handleHome} variant="secondary">
                  Home
                </Button>
              </>
            )}
          </motion.div>
        </Card>
      </motion.div>
    </div>
  );
}

