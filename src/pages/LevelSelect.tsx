import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { LEVELS } from '../utils/constants';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function LevelSelect() {
  const navigate = useNavigate();
  const setCurrentLevel = useGameStore((state) => state.setCurrentLevel);
  const resetGame = useGameStore((state) => state.resetGame);

  const handleLevelSelect = (level: 'basic' | 'intermediate' | 'advanced') => {
    setCurrentLevel(level);
    resetGame();
    navigate('/game');
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto max-w-6xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 neon-text">
          Choose Your Level
        </h1>
        <p className="text-center text-cyber-cyan/70 mb-12 text-lg">
          Select a difficulty level to begin your journey
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(LEVELS).map(([key, level], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card hover className="h-full flex flex-col">
                <div className="flex-1">
                  <h2
                    className="text-2xl font-bold mb-4"
                    style={{ color: level.color }}
                  >
                    {level.name}
                  </h2>
                  <div className="space-y-2 mb-6 text-cyber-white/80">
                    <p>📚 {level.challengesCount} Challenges</p>
                    <p>⏱️ {level.estimatedTime}</p>
                  </div>
                </div>
                <Button
                  onClick={() => handleLevelSelect(key as 'basic' | 'intermediate' | 'advanced')}
                  variant="primary"
                  className="w-full"
                >
                  Start {level.name}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button
            onClick={() => navigate('/')}
            variant="secondary"
          >
            Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

