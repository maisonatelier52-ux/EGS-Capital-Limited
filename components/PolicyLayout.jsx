'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect } from 'react';
import Header from '@/components/Header';
import PolicyFooter from '@/components/PolicyFooter';

export default function PolicyLayout({ children }) {
  useEffect(() => {
    const section = document.querySelector('.top-overview-section');
    const logo = document.querySelector('.logo-icon');

    function handleScroll() {
      if (!section || !logo) return;
      const rect = section.getBoundingClientRect();
      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        logo.classList.add('fixed'); logo.classList.remove('stopped');
      } else if (rect.bottom < window.innerHeight) {
        logo.classList.remove('fixed'); logo.classList.add('stopped');
      } else {
        logo.classList.remove('fixed', 'stopped');
      }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    const scrollTarget = document.querySelector('.footer-contact-left');
    const handleWheel = (e) => {
      if (!scrollTarget) return;
      const atTop = scrollTarget.scrollTop <= 0;
      const atBottom = scrollTarget.scrollTop + scrollTarget.clientHeight >= scrollTarget.scrollHeight - 1;
      if (e.deltaY > 0 && !atBottom) { e.preventDefault(); scrollTarget.scrollTop += e.deltaY; }
      if (e.deltaY < 0 && !atTop) { e.preventDefault(); scrollTarget.scrollTop += e.deltaY; }
    };
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return (
    <div className="over-view-body">
      <Header />
      <div className="footer-content">
        <div className="footer-contact-left">
          {children}
        </div>
        <div className="footer-contact-right">
          <Link href="/home">
            <Image src="/images/logo-icon.avif" className="logo-icon" alt="logo-icon" width={230} height={300} />
          </Link>
        </div>
      </div>
      <PolicyFooter />
    </div>
  );
}