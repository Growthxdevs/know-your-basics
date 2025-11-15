import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export default function Card({ children, className = '', onClick, hover = false }: CardProps) {
  return (
    <motion.div
      onClick={onClick}
      className={`bg-cyber-dark border-2 border-cyber-cyan/30 rounded-lg p-6 ${className}`}
      whileHover={hover ? { scale: 1.02, borderColor: '#00ffff' } : {}}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

