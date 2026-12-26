import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface CountUpOptions {
  duration?: number;
  decimals?: number;
  delay?: number;
}

function easeOutCubic(progress: number) {
  return 1 - Math.pow(1 - progress, 3);
}

export function useCountUp(
  target: number,
  active: boolean,
  { duration = 1500, decimals = 0, delay = 0 }: CountUpOptions = {},
) {
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }

    if (!active) {
      setValue(0);
      return;
    }

    let frame = 0;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime - delay;

      if (elapsed < 0) {
        frame = requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min(elapsed / duration, 1);
      setValue(target * easeOutCubic(progress));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, decimals, delay, duration, reducedMotion, target]);

  return value.toFixed(decimals);
}
