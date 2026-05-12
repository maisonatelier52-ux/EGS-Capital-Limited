'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SolutionsPage() {
  useEffect(() => {
    const section = document.querySelector('.top-overview-section');
    const logo = document.querySelector('.logo-icon');
    if (!section || !logo) return;

    function handleScroll() {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      const windowHeight = window.innerHeight;

      if (sectionTop <= 0 && sectionBottom >= windowHeight) {
        logo.classList.add('fixed'); logo.classList.remove('stopped');
      } else if (sectionBottom < windowHeight) {
        logo.classList.remove('fixed'); logo.classList.add('stopped');
      } else {
        logo.classList.remove('fixed', 'stopped');
      }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    const scrollSection = document.querySelector('.top-overview-section');
    const scrollTarget = document.querySelector('.top-overview-section-grid.l');

    const handleWheel = (e) => {
      if (!scrollTarget) return;
      const atTop = scrollTarget.scrollTop === 0;
      const atBottom = scrollTarget.scrollTop + scrollTarget.clientHeight >= scrollTarget.scrollHeight;
      if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
        e.preventDefault();
        scrollTarget.scrollTop += e.deltaY;
      }
    };

    if (scrollSection) scrollSection.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollSection) scrollSection.removeEventListener('wheel', handleWheel);
    };
  }, []);

  return (
    <div className="over-view-body">
      <Header />
      <div className="top-overview-section">
        <div className="top-overview-section-grid l">
          <div className="over-view-top-grid">
            <p className="heading o"><Link href="#" title="link">SOLUTIONS</Link></p>
          </div>
          <div className="over-view-top-grid">
            <h1 style={{ color: 'black', display: 'none' }}>EGS Capital Limited: Innovative Financial Solutions</h1>
            <h2 className="heading h"><Link href="#" title="link">TRADITIONAL MARKETS</Link></h2>
            <p className="second-head b"><Link href="#" title="link">Redefining market access through institutional structure and technological excellence</Link></p>
            <p className="text"><Link href="#" title="link">EGS | CAPITAL LIMITED provides a one-stop solution for execution and custody across all major US, European and Asian exchanges, via multi-currency accounts, covering:</Link></p>
            <ul className="bullet-text">
              <li><span>Securities and Fixed Income</span>; Global equities, ETFs, Indices, bonds and mutual funds</li>
              <li><span>FX</span>; Deliverable, Spot, NDFs, Forwards</li>
              <li><span>Commodities</span>; Energy, Metals and Agriculture</li>
              <li><span>Derivatives</span>; Futures, Options, CFDs and Swaps</li>
              <li><span>Structured Products</span>; Off-the-shelf and bespoke solutions</li>
              <li><span>Securities Financing</span>; Stock Lending &amp; Borrowing, REPOs, Reverse REPOs</li>
            </ul>
            <p className="text"><Link href="#" title="link">Our sophisticated framework ensures seamless order routing, transparent clearing, and robust post-trade reporting.</Link></p>
            <p className="text"><Link href="#" title="link">We Offer:</Link></p>
            <ul className="bullet-text">
              <li><span>Execution &amp; Clearing</span>: Multi-venue connectivity through global execution and clearing members, offering both low- and high-touch solutions</li>
              <li><span>Custody &amp; Settlement</span>: Client-segregated accounts across a selection of Tier-1 banks</li>
              <li><span>Margin Intermediation</span>: Flexible margin structures with real-time monitoring</li>
              <li><span>Reporting &amp; Reconciliation</span>: Daily VaR, P&amp;L, and many more performance tools via back-office integration</li>
            </ul>
          </div>
          <div className="over-view-top-grid">
            <p className="heading h"><Link href="#" title="link">Digital Asset Solutions</Link></p>
            <p className="second-head b"><Link href="#" title="link">Building the bridge between today&apos;s regulated markets and tomorrow&apos;s decentralised economy, ensuring institutions can participate with confidence, clarity, and control.</Link></p>
            <p className="text"><Link href="#" title="link">EGS | CAPITAL LIMITED provides secure, structured, and fully regulated access to the evolving world of digital assets, with an ongoing effort in exploring solutions for RWAs&apos; tokenization. Built on the same institutional governance, infrastructure, and risk discipline that define our traditional markets platform, we bridge innovation with accountability — delivering digital market access that meets the standards of global finance.</Link></p>
            <p className="text"><Link href="#" title="link">Our services encompass voice and electronic execution across both physical and derivative instruments, institutional-grade custody, and crypto-CFD solutions, supported by continuous development in tokenized securities and real-world asset frameworks.</Link></p>
            <p className="text"><Link href="#" title="link">Whether clients seek to hedge exposure, diversify allocation, or strategically participate in the digital economy, EGS | CAPITAL LIMITED ensures every engagement occurs within a controlled, auditable, and transparent environment — one engineered for security, scalability, and trust.</Link></p>
          </div>
          <div className="over-view-top-grid">
            <div>
              <p className="second-head b"><Link href="#" title="link">Unified Access. Dual Expertise.<br />One Regulated Platform.</Link></p>
            </div>
            <p className="text"><Link href="#" title="link">EGS | CAPITAL LIMITED distinguishes itself as one of the only brokerages to unite traditional markets and digital assets within a single, regulated institutional framework. This unique integration enables clients to trade and manage exposure across traditional and digital instruments—all governed by the same standards of transparency, risk discipline, and operational integrity. By combining both worlds under one roof, EGS | CAPITAL LIMITED delivers a cohesive market experience where technology, governance, and innovation converge, empowering institutions to navigate the full spectrum of global markets with confidence and control – now, and in the future.</Link></p>
            <p className="text">To learn more about our products and solutions, <a href="mailto:compliance@egscapitalltd.com" className="contact">contact us today</a></p>
          </div>
        </div>
        <div className="top-overview-section-grid rlogo">
          <Link href="/home" title="link">
            <Image src="/images/logo-icon.avif" className="logo-icon" alt="logo-icon" width={230} height={300} />
          </Link>
        </div>
      </div>
      <div className="bottom-grid-last-section b">
        <div className="bottom-last-section-grid l"></div>
        <div className="bottom-last-section-grid r">
          <div className="overview-row">
            <p className="arrow"><Link href="/contact" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link></p>
            <p className="company-overview-text"><Link href="/contact" title="link">Contact us</Link></p>
            <div className="company-line c"></div>
          </div>
        </div>
      </div>
      <Image src="/images/egs-outline.jpeg" className="main-img" alt="egs-outline" width={1920} height={800} />
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
}