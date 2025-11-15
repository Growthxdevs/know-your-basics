import { motion } from 'framer-motion';

interface LivesCounterProps {
  lives: number;
}

export default function LivesCounter({ lives }: LivesCounterProps) {
  const totalLives = 10;
  
  return (
    <div className="flex items-center gap-2">
      <span className="text-cyber-cyan font-semibold">Lives:</span>
      <div className="flex gap-1 flex-wrap max-w-xs">
        {Array.from({ length: totalLives }, (_, i) => i + 1).map((life) => (
          <motion.div
            key={life}
            animate={life > lives ? { 
              scale: [1, 1.2, 1],
              opacity: [1, 0.3, 0.3],
              color: ['#00ffff', '#ff0055', '#ff0055']
            } : {}}
            transition={{ duration: 0.5 }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={life <= lives ? '#ff0055' : '#333333'}
              className="transition-colors duration-300"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

