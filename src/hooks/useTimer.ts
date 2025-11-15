import { useEffect, useRef } from 'react';

interface UseTimerProps {
  timeRemaining: number;
  isActive: boolean;
  onTick: () => void;
  onTimeout: () => void;
}

export function useTimer({ timeRemaining, isActive, onTick, onTimeout }: UseTimerProps) {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Don't run timer for infinite time
    const isInfinite = !isFinite(timeRemaining) || timeRemaining === Infinity;
    
    if (!isActive || timeRemaining <= 0 || isInfinite) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      
      if (timeRemaining === 0 && !isInfinite) {
        onTimeout();
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      onTick();
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timeRemaining, onTick, onTimeout]);
}

