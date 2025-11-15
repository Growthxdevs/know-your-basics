import { motion } from 'framer-motion';
import { formatTime } from '../../utils/helpers';

interface TimerProps {
  timeRemaining: number;
  onTimeout?: () => void;
}

export default function Timer({ timeRemaining, onTimeout }: TimerProps) {
  const isInfinite = !isFinite(timeRemaining) || timeRemaining === Infinity;
  const isLowTime = !isInfinite && timeRemaining < 30;
  const isCritical = !isInfinite && timeRemaining < 10;

  if (!isInfinite && timeRemaining === 0 && onTimeout) {
    onTimeout();
  }

  return (
    <motion.div
      className={`flex items-center gap-2 font-mono font-bold ${
        isCritical ? 'text-cyber-red' : isLowTime ? 'text-yellow-400' : 'text-cyber-cyan'
      }`}
      animate={isCritical ? {
        scale: [1, 1.1, 1],
      } : {}}
      transition={{ duration: 0.5, repeat: isCritical ? Infinity : 0 }}
    >
      <span>⏱️</span>
      <span className="text-xl">{formatTime(timeRemaining)}</span>
    </motion.div>
  );
}

