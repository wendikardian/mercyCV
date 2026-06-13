import { useState, useEffect } from 'react';

/**
 * Custom hook to detect scroll position and direction
 * Useful for header hide/show behavior on scroll
 */
export const useScroll = (threshold = 50) => {
  const [scrollState, setScrollState] = useState({
    scrollY: 0,
    scrollDirection: 'up',
    isScrolled: false,
    isAtTop: true,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateScrollState = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY ? 'down' : 'up';

      setScrollState({
        scrollY: currentScrollY,
        scrollDirection: direction,
        isScrolled: currentScrollY > threshold,
        isAtTop: currentScrollY < 10,
      });

      lastScrollY = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Initial check
    updateScrollState();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return scrollState;
};

export default useScroll;
