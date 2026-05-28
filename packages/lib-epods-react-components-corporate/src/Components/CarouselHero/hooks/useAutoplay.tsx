import { useEffect, useRef } from 'react';
import { UseAutoplayProps } from '../types';

/**
 * useAutoplay
 * Handles the autoplay of the CarouselHero
 */
export const useAutoplay = ({ totalTabs, interval, isPaused, onAdvance }: UseAutoplayProps): void => {
  const intervalRef = useRef<number | null>(null);
  const isPausedRef = useRef(isPaused);
  const onAdvanceRef = useRef(onAdvance);

  const handleClearInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    isPausedRef.current = isPaused;
    onAdvanceRef.current = onAdvance;
  }, [isPaused, onAdvance]);

  useEffect(() => {
    if (!interval || interval <= 0 || totalTabs <= 1) {
      handleClearInterval();
      return;
    }

    intervalRef.current = window.setInterval(() => {
      if (!isPausedRef.current) {
        onAdvanceRef.current();
      }
    }, interval);

    return () => {
      handleClearInterval();
    };
  }, [interval, totalTabs]);
};
