/**
 * useScrollToTop Hook
 * Automatically scroll to top when route changes
 */

'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function useScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // Scroll to top smoothly
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [pathname]);
}

/**
 * useScroll Hook
 * Track scroll position
 */

import { useState, useCallback } from 'react';

export function useScroll(threshold: number = 0) {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    const scrolled = window.scrollY > threshold;
    setIsScrolled(scrolled);
  }, [threshold]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return isScrolled;
}

/**
 * useScrollDirection Hook
 * Determine scroll direction (up/down)
 */

type ScrollDirection = 'up' | 'down' | null;

export function useScrollDirection() {
  const [direction, setDirection] = useState<ScrollDirection>(null);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY > lastY) {
        setDirection('down');
      } else {
        setDirection('up');
      }

      setLastY(currentY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastY]);

  return direction;
}

/**
 * useScrollLock Hook
 * Lock scroll (useful for modals)
 */

export function useScrollLock() {
  const lock = useCallback(() => {
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }, []);

  const unlock = useCallback(() => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }, []);

  useEffect(() => {
    return () => {
      unlock();
    };
  }, [unlock]);

  return { lock, unlock };
}
