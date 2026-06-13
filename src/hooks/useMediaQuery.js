import { useState, useEffect } from 'react';
import { siteConfig } from '../config/site.config';

/**
 * Custom hook to detect window size and responsive breakpoints
 * Returns current breakpoint and boolean flags for each breakpoint
 */
export const useMediaQuery = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    let timeoutId = null;

    const handleResize = () => {
      // Debounce resize events
      if (timeoutId) clearTimeout(timeoutId);

      timeoutId = setTimeout(() => {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }, 100);
    };

    window.addEventListener('resize', handleResize);

    // Initial check
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  const { breakpoints } = siteConfig;

  return {
    ...windowSize,
    isMobile: windowSize.width < breakpoints.md,
    isTablet: windowSize.width >= breakpoints.md && windowSize.width < breakpoints.lg,
    isDesktop: windowSize.width >= breakpoints.lg,
    isLargeDesktop: windowSize.width >= breakpoints.xl,
    // Current breakpoint name
    breakpoint:
      windowSize.width < breakpoints.sm ? 'xs' :
      windowSize.width < breakpoints.md ? 'sm' :
      windowSize.width < breakpoints.lg ? 'md' :
      windowSize.width < breakpoints.xl ? 'lg' :
      windowSize.width < breakpoints['2xl'] ? 'xl' : '2xl',
  };
};

export default useMediaQuery;
