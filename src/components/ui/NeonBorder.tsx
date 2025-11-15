import { ReactNode } from 'react';

interface NeonBorderProps {
  children: ReactNode;
  className?: string;
  color?: 'cyan' | 'red';
}

export default function NeonBorder({ children, className = '', color = 'cyan' }: NeonBorderProps) {
  const colorClass = color === 'cyan' ? 'border-cyber-cyan shadow-neon-cyan' : 'border-cyber-red shadow-neon-red';
  
  return (
    <div className={`relative ${className}`} style={{ height: '100%' }}>
      <div className={`absolute inset-0 ${color === 'cyan' ? 'bg-cyber-cyan/20' : 'bg-cyber-red/20'} blur-xl`} />
      <div className={`relative border-2 ${colorClass} rounded-lg h-full`}>
        {children}
      </div>
    </div>
  );
}

