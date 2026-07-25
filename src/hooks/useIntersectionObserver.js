import { useEffect, useRef, useState } from 'react';

export function useIntersectionObserver(options = {}) {
  const { triggerOnce = true, threshold = 0.15, rootMargin = '0px', ...rest } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) observer.disconnect();
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin, ...rest }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerOnce, threshold, rootMargin]);

  return { ref, isVisible };
}
