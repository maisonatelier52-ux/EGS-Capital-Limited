'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

export default function LogoIcon() {
  const logoRef = useRef(null);

  useEffect(() => {
    const section = document.querySelector('.top-overview-section');
    const logo = logoRef.current;
    if (!section || !logo) return;

    function handleScroll() {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      const windowHeight = window.innerHeight;

      if (sectionTop <= 0 && sectionBottom >= windowHeight) {
        logo.classList.add('fixed');
        logo.classList.remove('stopped');
      } else if (sectionBottom < windowHeight) {
        logo.classList.remove('fixed');
        logo.classList.add('stopped');
      } else {
        logo.classList.remove('fixed', 'stopped');
      }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Link href="/home">
      <Image
        ref={logoRef}
        src="/images/logo-icon.avif"
        className="logo-icon"
        alt="logo-icon"
        width={230}
        height={300}
      />
    </Link>
  );
}