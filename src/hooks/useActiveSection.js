import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently crossing the upper part of the viewport,
 * or null while the hero (everything above the first section) is in view.
 */
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const hero = document.getElementById('top');
    if (!elements.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id === 'top' ? null : entry.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    if (hero) observer.observe(hero);
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
