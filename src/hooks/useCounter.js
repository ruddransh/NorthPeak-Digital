import { useEffect, useState, useRef } from 'react';

/**
 * Animates a number counter from 0 to `target` over `duration` ms.
 * Uses requestAnimationFrame for silky-smooth performance.
 */
export function useCounter(target, duration = 2000, startCounting = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);
  const startTimeRef = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (!startCounting || started.current) return;
    started.current = true;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Easing: ease-out-expo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, startCounting]);

  return count;
}
