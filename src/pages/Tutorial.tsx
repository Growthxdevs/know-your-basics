import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Tutorial() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto max-w-4xl"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 neon-text">
          How to Play
        </h1>

        <div className="space-y-6 mb-8">
          <Card>
            <h2 className="text-2xl font-bold text-cyber-cyan mb-3">🎯 Objective</h2>
            <p className="text-cyber-white/80">
              Complete coding challenges by writing JavaScript code that manipulates DOM elements.
              Each challenge has a specific goal you need to achieve.
            </p>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-cyber-cyan mb-3">⚡ Gameplay</h2>
            <ul className="space-y-2 text-cyber-white/80 list-disc list-inside">
              <li>Read the challenge description carefully</li>
              <li>Write your code in the editor on the left</li>
              <li>See the live preview on the right</li>
              <li>Click "Run Code" to validate your solution</li>
              <li>You have 10 lives - lose one for each incorrect answer</li>
              <li>Basic level has infinite time, other levels have time limits</li>
            </ul>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-cyber-cyan mb-3">🏆 Scoring</h2>
            <p className="text-cyber-white/80">
              You earn points based on:
            </p>
            <ul className="space-y-2 text-cyber-white/80 list-disc list-inside mt-2">
              <li>Base points for completing the challenge</li>
              <li>Time bonus for finishing quickly</li>
              <li>Difficulty multiplier (Advanced challenges give more points)</li>
            </ul>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-cyber-cyan mb-3">💡 Tips</h2>
            <ul className="space-y-2 text-cyber-white/80 list-disc list-inside">
              <li>Use the preview panel to see your changes in real-time</li>
              <li>Read error messages carefully if your code doesn't work</li>
              <li>Think about the challenge requirements before coding</li>
              <li>Test your code before submitting</li>
            </ul>
          </Card>
        </div>

        <div className="text-center">
          <Button onClick={() => navigate('/levels')} variant="primary" className="text-lg px-8 py-4">
            Start Playing
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

