interface ProgressBarProps {
  progress: number; // 0-100
  className?: string;
  color?: 'cyan' | 'red';
}

export default function ProgressBar({ progress, className = '', color = 'cyan' }: ProgressBarProps) {
  const colorClass = color === 'cyan' ? 'bg-cyber-cyan' : 'bg-cyber-red';
  const glowClass = color === 'cyan' ? 'shadow-neon-cyan' : 'shadow-neon-red';
  
  return (
    <div className={`w-full h-2 bg-cyber-dark rounded-full overflow-hidden ${className}`}>
      <div
        className={`h-full ${colorClass} ${glowClass} transition-all duration-300`}
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}

