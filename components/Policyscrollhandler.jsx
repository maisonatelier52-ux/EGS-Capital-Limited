'use client';

import { useEffect } from 'react';

export default function PolicyScrollHandler() {
  useEffect(() => {
    const scrollTarget = document.querySelector('.footer-contact-left');
    if (!scrollTarget) return;

    const handleWheel = (e) => {
      const scrollTop = scrollTarget.scrollTop;
      const scrollHeight = scrollTarget.scrollHeight;
      const clientHeight = scrollTarget.clientHeight;
      const atTop = scrollTop <= 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1;

      if (e.deltaY > 0) {
        if (!atBottom) {
          e.preventDefault();
          scrollTarget.scrollTop += e.deltaY;
        }
      }
      if (e.deltaY < 0) {
        if (!atTop) {
          e.preventDefault();
          scrollTarget.scrollTop += e.deltaY;
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  return null;
}