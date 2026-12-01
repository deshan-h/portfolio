import { useState, useEffect } from 'react';
import { sectionToNavMap, trackedSectionIds } from '../config/navigation';

/**
 * Tracks active navigation anchor via IntersectionObserver and scroll position.
 */
export function useActiveSection() {
  const [activeSection, setActiveSection] = useState('#about');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const elements = trackedSectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const visibleSections = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleSections.set(entry.target.id, entry.isIntersecting);
        });

        for (let i = trackedSectionIds.length - 1; i >= 0; i--) {
          const id = trackedSectionIds[i];
          if (visibleSections.get(id)) {
            const navTarget = sectionToNavMap[id];
            if (navTarget) {
              setActiveSection(navTarget);
              break;
            }
          }
        }
      },
      {
        root: null,
        rootMargin: '-80px 0px -40% 0px',
        threshold: 0
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      if (window.scrollY < 80) {
        setActiveSection('#about');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        setActiveSection('#contact');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return { activeSection, setActiveSection, isScrolled };
}
