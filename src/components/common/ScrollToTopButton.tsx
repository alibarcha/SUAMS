import React, { useState, useEffect, RefObject } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopButtonProps {
  scrollContainerRef?: RefObject<HTMLElement | null>;
}

export const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({ scrollContainerRef }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const targetElement = scrollContainerRef?.current || window;

    const handleScroll = () => {
      const scrollTop = scrollContainerRef?.current
        ? scrollContainerRef.current.scrollTop
        : window.scrollY;

      if (scrollTop > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    targetElement.addEventListener('scroll', handleScroll, { passive: true });
    return () => targetElement.removeEventListener('scroll', handleScroll);
  }, [scrollContainerRef]);

  const scrollToTop = () => {
    if (scrollContainerRef?.current) {
      scrollContainerRef.current.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to Top"
      className="fixed bottom-22 right-6 z-40 p-3 bg-slate-900/90 dark:bg-slate-800/90 text-white hover:bg-blue-600 dark:hover:bg-blue-600 backdrop-blur-md border border-slate-700/50 shadow-xl rounded-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center group cursor-pointer"
    >
      <ArrowUp className="w-5 h-5 text-slate-200 group-hover:text-white transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
};
