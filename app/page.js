// 'use client';

// import Link from 'next/link';
// import Image from 'next/image';
// import { useEffect, useRef, useState } from 'react';
// import Header from '@/components/Header';
// import Footer from '@/components/Footer';

// function ImportantNotice() {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const DISMISS_DAYS = 1;
//     const STORAGE_KEY = 'egs_important_notice_dismissed_until';

//     function isDismissed() {
//       try {
//         if (DISMISS_DAYS <= 0) return false;
//         const until = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
//         return until && Date.now() < until;
//       } catch { return false; }
//     }

//     function setDismissed() {
//       try {
//         localStorage.setItem(STORAGE_KEY, String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000));
//       } catch {}
//     }

//     if (isDismissed()) return;

//     const MIN_DELAY = 9000;
//     const perfNow = performance?.now() || 0;
//     const remaining = Math.max(0, MIN_DELAY - perfNow);

//     const timer = setTimeout(() => setVisible(true), remaining);
//     return () => clearTimeout(timer);
//   }, []);

//   const handleClose = () => {
//     setVisible(false);
//     try {
//       localStorage.setItem('egs_important_notice_dismissed_until',
//         String(Date.now() + 1 * 24 * 60 * 60 * 1000));
//     } catch {}
//   };

//   if (!visible) return null;

//   return (
//     <div id="egs-important-notice" className="egs-notice egs-notice--visible" role="dialog" aria-modal="false" aria-labelledby="egs-notice-title">
//       <div className="egs-notice__panel" role="document">
//         <button type="button" className="egs-notice__x" aria-label="Close notice" onClick={handleClose}>×</button>
//         <h2 id="egs-notice-title" className="egs-notice__title">Important Notice Regarding An Unauthorised Website</h2>
//         <div className="egs-notice__body">
//           <p>EGS Capital Limited wishes to inform the public that it has identified an unauthorised website that is impersonating the Firm and is not affiliated with, endorsed by, or connected to EGS Capital Limited.</p>
//           <p>The Firm confirms that its only official website is: <a href="https://www.egscapitalltd.com/" target="_blank" rel="noopener noreferrer">https://www.egscapitalltd.com</a></p>
//           <p>EGS Capital Limited does not operate or maintain any other websites, domains, or online platforms.</p>
//           <p>The Firm does not issue guarantee letters, payout commitments, or financial obligations outside its established contractual, governance, and approval processes, or via unofficial channels.</p>
//           <p>The matter has been reported to the relevant regulatory authority – please refer to the following link: <a href="https://www.dfsa.ae/alerts/egs-capital-limited-impersonated-scam" target="_blank" rel="noopener noreferrer">EGS Capital Limited Impersonated in Scam | DFSA</a></p>
//           <p>Members of the public are advised to exercise caution and to contact the Firm directly through its official website if they have any concerns.</p>
//         </div>
//         <div className="egs-notice__actions">
//           <button type="button" className="egs-notice__btn" onClick={handleClose}>I Understand</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function HomeContent() {
//   const contentRef = useRef(null);

//   useEffect(() => {
//     const video = document.querySelector('.top-video-file video');
//     const content = contentRef.current;
//     let videoEnded = false;
//     let videoStarted = false;

//     document.body.style.overflow = 'hidden';

//     function markVisible(el, extraClass) {
//       if (!el) return;
//       if (extraClass) el.classList.add(extraClass);
//       el.classList.add('visible');
//     }

//     function onVideoEndedFlow() {
//       if (!content) return;
//       content.classList.add('visible');
//       const bgTransitionMs = 1500;
//       let handled = false;

//       function onTransition(e) {
//         if (e.target === content && (e.propertyName === 'opacity' || e.propertyName === 'background-color')) {
//           handled = true;
//           content.removeEventListener('transitionend', onTransition);
//           videoEnded = true;
//           document.body.style.overflow = 'auto';
//         }
//       }
//       content.addEventListener('transitionend', onTransition);
//       setTimeout(() => {
//         if (!handled) { videoEnded = true; document.body.style.overflow = 'auto'; }
//       }, bgTransitionMs + 100);
//     }

//     if (video && content) {
//       video.addEventListener('canplaythrough', () => {
//         if (!videoStarted) { video.play().catch(() => {}); videoStarted = true; }
//       });
//       video.addEventListener('ended', () => setTimeout(onVideoEndedFlow, 300));
//       setTimeout(() => { if (!videoEnded && !videoStarted) onVideoEndedFlow(); }, 5000);
//     }

//     const observer = new IntersectionObserver((entries, obs) => {
//       entries.forEach(entry => {
//         if (!entry.isIntersecting) return;
//         const el = entry.target;
//         if (content && content.contains(el) && !videoEnded) return;
//         if (el.classList?.contains('body-content-grid')) {
//           el.querySelectorAll('.team-text.b').forEach(n => n.classList.add('fade-zoom-out', 'visible'));
//           el.querySelectorAll('.text.b').forEach(n => n.classList.add('fade-in', 'visible'));
//           obs.unobserve(el); return;
//         }
//         markVisible(el);
//         obs.unobserve(el);
//       });
//     }, { threshold: 0.3 });

//     document.querySelectorAll('.fade-in, .fade-zoom-in, .fade-zoom-out, .body-content-grid')
//       .forEach(el => observer.observe(el));

//     return () => { observer.disconnect(); document.body.style.overflow = 'auto'; };
//   }, []);

//   return (
//     <>
//       <div className="top-video-file">
//         <video autoPlay muted playsInline preload="auto">
//           <source src="/images/file.mp4" type="video/mp4" />
//         </video>
//       </div>

//       <ImportantNotice />

//       <div className="main-content-section" ref={contentRef}>
//         <Header />
//         <div className="third-section">
//           <div className="third-section-bottom">
//             <div className="third-section-bottom-left">
//               <div className="third-section-top">
//                 <h1 style={{ color: 'black', display: 'none' }}>EGS Capital Limited | Global Investment &amp; Advisory Firm</h1>
//                 <h2 className="heading fade-in"><Link href="#" title="link">A New Standard in Institutional Brokerage</Link></h2>
//                 <p className="second-head fade-in"><Link href="#" title="link">Bridging traditional and digital markets - securely, transparently, and under one regulated framework.</Link></p>
//               </div>
//               <p className="text fade-in"><Link href="#" title="link">EGS | CAPITAL LIMITED is a DFSA-regulated Category 3A firm based in the Dubai International Financial Centre (DIFC), empowering institutions, corporates, and professional investors with seamless access to global markets.</Link></p>
//               <p className="text fade-in"><Link href="#" title="link">The firm bridges traditional financial markets and digital assets through a unified, regulated infrastructure - delivering execution, clearing and custody solutions across Equities, Fixed Income, FX, CFDs, Commodities, Structured Products, and Digital Assets with the precision of institutional trading and the agility of modern technology.</Link></p>
//               <p className="text fade-in"><Link href="#" title="link">Supported by a trusted global network of clearing firms, custodians, and liquidity providers, EGS | CAPITAL LIMITED stands at the intersection of innovation, transparency, and trust.</Link></p>
//             </div>
//             <div className="third-section-bottom-right">
//               <Image src="/images/calligraphy.png" className="egs-frame fade-in" alt="calligraphy" width={450} height={400} />
//               <div className="arrow-section">
//                 <div className="overview-row">
//                   <p className="arrow fade-in"><Link href="/overview"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link></p>
//                   <p className="company-overview-text fade-in"><Link href="/overview">COMPANY OVERVIEW</Link></p>
//                   <div className="company-line fade-in"></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="institutional-section">
//         <div className="overlay"></div>
//         <div className="content">
//           <div className="institutional-head-section">
//             <p className="heading b fade-in"><Link href="#" title="link">Institutional Access</Link></p>
//             <p className="heading b fade-in"><Link href="#" title="link">Operational Discipline</Link></p>
//             <p className="heading b fade-in"><Link href="#" title="link">Global Connectivity</Link></p>
//           </div>
//           <div className="institutional-content">
//             <div className="institutional-grid fade-zoom-in">
//               <p className="institutional-grid-head"><Link href="#" title="link">Global Market Execution</Link></p>
//               <p className="text i"><Link href="#" title="link">Seamless access to Securities, Fixed Income, FX, Derivatives, and Commodities—executed through advanced routing technology and intelligent multi-venue optimisation.</Link></p>
//             </div>
//             <div className="institutional-grid fade-zoom-in">
//               <p className="institutional-grid-head"><Link href="#" title="link">Post-Trade &amp; Custody</Link></p>
//               <p className="text i"><Link href="#" title="link">A comprehensive, institutional-grade post-trade framework—delivering efficient settlement, multi-asset reconciliation, and a network of Tier-1 custody solutions tailored to each client&apos;s operational requirements.</Link></p>
//             </div>
//             <div className="institutional-grid fade-zoom-in">
//               <p className="institutional-grid-head"><Link href="#" title="link">Digital Asset Solutions</Link></p>
//               <p className="text i"><Link href="#" title="link">A secure, regulated gateway to digital assets, combining institutional-grade technology, custody, compliance oversight, and a measured approach to innovation.</Link></p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="body-content">
//         <div className="overlay"></div>
//         <div className="capital-section">
//           <div className="capital-section-top">
//             <div>
//               <Link href="/home" title="link"><Image src="/images/LOGO EGS W.png" className="bottom-logo" alt="LOGO" width={180} height={45} /></Link>
//               <p className="team-text c"><Link href="#" title="link">From traditional securities and financing to digital asset markets, EGS | CAPITAL LIMITED provides institutional-grade access through a regulated, secure, and scalable framework. Every solution reflects our commitment to transparency, precision, and client confidence across the full spectrum of global markets.</Link></p>
//             </div>
//             <div className="arrow-section">
//               <div className="overview-row">
//                 <p className="arrow"><Link href="/solutions" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link></p>
//                 <p className="company-overview-text"><Link href="/solutions" title="link">solutions</Link></p>
//                 <div className="company-line b"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="image-section">
//         <Image src="/images/eagle.jpeg" className="section-img" alt="eagle" width={1920} height={1080} />
//       </div>

//       <div className="bottom-section">
//         <div className="overlay"></div>
//         <div className="body-content-grid">
//           <p className="team-text"><Link href="#" title="link">Our team <span>integrates</span> market expertise, technology insight, and governance discipline within a conservative, client-first ethos.</Link></p>
//           <div className="arrow-section">
//             <div className="overview-row">
//               <p className="arrow"><Link href="/leadership" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link></p>
//               <p className="company-overview-text"><Link href="/leadership" title="link">LEADERSHIP</Link></p>
//               <div className="company-line b"></div>
//             </div>
//           </div>
//         </div>
//         <div className="body-content-grid d">
//           <p className="team-text d"><Link href="#" title="link">Whether you&apos;re an institution, corporate, or professional investor, our team is ready to assist. Contact EGS | CAPITAL LIMITED to explore tailored solutions built on transparency, precision, and trust.</Link></p>
//           <div className="arrow-section">
//             <div className="overview-row">
//               <p className="arrow"><Link href="/contact" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link></p>
//               <p className="company-overview-text"><Link href="/contact" title="link">Contact Us</Link></p>
//               <div className="company-line b"></div>
//             </div>
//           </div>
//         </div>
//         <Image src="/images/egs-capital.png" className="main-img" alt="egs-capital" width={1920} height={800} />
//       </div>

//       <div className="bottom-section b">
//         <div className="footer">
//           <Footer />
//         </div>
//       </div>
//     </>
//   );
// }

// export default function IndexPage() {
//   return <HomeContent />;
// }
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

function ImportantNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const DISMISS_DAYS = 1;
    const STORAGE_KEY = 'egs_important_notice_dismissed_until';

    function isDismissed() {
      try {
        if (DISMISS_DAYS <= 0) return false;
        const until = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
        return until && Date.now() < until;
      } catch { return false; }
    }

    if (isDismissed()) return;

    const MIN_DELAY = 9000;
    const perfNow = performance?.now() || 0;
    const remaining = Math.max(0, MIN_DELAY - perfNow);
    const timer = setTimeout(() => setVisible(true), remaining);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setVisible(false);
    try {
      localStorage.setItem(
        'egs_important_notice_dismissed_until',
        String(Date.now() + 1 * 24 * 60 * 60 * 1000)
      );
    } catch {}
  };

  if (!visible) return null;

  return (
    <div
      id="egs-important-notice"
      className="egs-notice egs-notice--visible"
      role="dialog"
      aria-modal="false"
      aria-labelledby="egs-notice-title"
    >
      <div className="egs-notice__panel" role="document">
        <button type="button" className="egs-notice__x" aria-label="Close notice" onClick={handleClose}>×</button>
        <h2 id="egs-notice-title" className="egs-notice__title">
          Important Notice Regarding An Unauthorised Website
        </h2>
        <div className="egs-notice__body">
          <p>EGS Capital Limited wishes to inform the public that it has identified an unauthorised website that is impersonating the Firm and is not affiliated with, endorsed by, or connected to EGS Capital Limited.</p>
          <p>The Firm confirms that its only official website is: <a href="https://www.egscapitalltd.com/" target="_blank" rel="noopener noreferrer">https://www.egscapitalltd.com</a></p>
          <p>EGS Capital Limited does not operate or maintain any other websites, domains, or online platforms.</p>
          <p>The Firm does not issue guarantee letters, payout commitments, or financial obligations outside its established contractual, governance, and approval processes, or via unofficial channels.</p>
          <p>The matter has been reported to the relevant regulatory authority – please refer to the following link: <a href="https://www.dfsa.ae/alerts/egs-capital-limited-impersonated-scam" target="_blank" rel="noopener noreferrer">EGS Capital Limited Impersonated in Scam | DFSA</a></p>
          <p>Members of the public are advised to exercise caution and to contact the Firm directly through its official website if they have any concerns.</p>
        </div>
        <div className="egs-notice__actions">
          <button type="button" className="egs-notice__btn" onClick={handleClose}>I Understand</button>
        </div>
      </div>
    </div>
  );
}

function HomeContent() {
  const pageContentRef = useRef(null);

  useEffect(() => {
    const videoWrapper = document.querySelector('.top-video-file');
    const video = videoWrapper?.querySelector('video');
    const pageContent = pageContentRef.current;

    // ── Decide whether to play the video ────────────────────────────────
    // Play on  → (1) genuine first visit   (2) browser refresh/reload
    // Skip on  → Next.js client-side navigation (logo, back button, links)
    //
    // How it works:
    //   navType === 'reload'   → user hit F5 / Ctrl+R  → always play
    //   no sessionStorage flag → first visit in this tab → play & set flag
    //   flag exists + no reload → came back via client nav → skip instantly
    // ────────────────────────────────────────────────────────────────────
    const SESSION_KEY = 'egs_intro_played';

    const navType =
      typeof performance !== 'undefined'
        ? (performance?.getEntriesByType?.('navigation')?.[0]?.type ?? 'navigate')
        : 'navigate';

    const isReload = navType === 'reload';
    const hasPlayedBefore = (() => {
      try { return !!sessionStorage.getItem(SESSION_KEY); } catch { return false; }
    })();

    const shouldPlayVideo = isReload || !hasPlayedBefore;

    // ── Shared: reveal content + start scroll animations ─────────────────
    function revealContent() {
      if (pageContent) {
        pageContent.classList.add('visible');
        const mainSection = pageContent.querySelector('.main-content-section');
        if (mainSection) mainSection.classList.add('visible');
      }
      document.body.style.overflow = 'auto';
      setupScrollAnimations();
    }

    function setupScrollAnimations() {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;

            if (el.classList?.contains('body-content-grid')) {
              el.querySelectorAll('.team-text.b').forEach((n) =>
                n.classList.add('fade-zoom-out', 'visible')
              );
              el.querySelectorAll('.text.b').forEach((n) =>
                n.classList.add('fade-in', 'visible')
              );
              obs.unobserve(el);
              return;
            }

            el.classList.add('visible');
            obs.unobserve(el);
          });
        },
        { threshold: 0.3 }
      );

      document
        .querySelectorAll('.fade-in, .fade-zoom-in, .fade-zoom-out, .body-content-grid')
        .forEach((el) => observer.observe(el));
    }

    // ── PATH A: skip video — client-side navigation ──────────────────────
    if (!shouldPlayVideo) {
      if (videoWrapper) videoWrapper.style.display = 'none';
      revealContent();
      return;
    }

    // ── PATH B: play video — fresh load or browser refresh ───────────────
    document.body.style.overflow = 'hidden';
    let revealed = false;

    function revealPage() {
      if (revealed) return;
      revealed = true;

      // Remember that the intro has played for this browser session
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch {}

      // Fade video out
      if (videoWrapper) videoWrapper.classList.add('video-fade-out');

      // After the CSS transition finishes, hide video and show page
      setTimeout(() => {
        if (videoWrapper) videoWrapper.style.display = 'none';
        revealContent();
      }, 900);
    }

    if (video) {
      video.addEventListener('canplaythrough', () => {
        video.play().catch(() => {});
      }, { once: true });

      video.addEventListener('ended', () => revealPage(), { once: true });

      // Safety fallback — never leave user stuck
      const fallbackTimer = setTimeout(revealPage, 12000);

      return () => {
        clearTimeout(fallbackTimer);
        document.body.style.overflow = 'auto';
      };
    } else {
      // No video element — reveal immediately
      revealPage();
    }

    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  return (
    <>
      {/* ── Fullscreen intro video ── */}
      <div className="top-video-file">
        <video autoPlay muted playsInline preload="auto">
          <source src="/images/file.mp4" type="video/mp4" />
        </video>
      </div>

      {/* ── All page content — hidden until video ends ── */}
      <div className="page-content" ref={pageContentRef}>
        <ImportantNotice />

        {/* Hero / navigation */}
        <div className="main-content-section">
          <Header />
          <div className="third-section">
            <div className="third-section-bottom">
              <div className="third-section-bottom-left">
                <div className="third-section-top">
                  <h1 style={{ color: 'black', display: 'none' }}>
                    EGS Capital Limited | Global Investment &amp; Advisory Firm
                  </h1>
                  <h2 className="heading fade-in">
                    <Link href="#" title="link">A New Standard in Institutional Brokerage</Link>
                  </h2>
                  <p className="second-head fade-in">
                    <Link href="#" title="link">Bridging traditional and digital markets - securely, transparently, and under one regulated framework.</Link>
                  </p>
                </div>
                <p className="text fade-in">
                  <Link href="#" title="link">EGS | CAPITAL LIMITED is a DFSA-regulated Category 3A firm based in the Dubai International Financial Centre (DIFC), empowering institutions, corporates, and professional investors with seamless access to global markets.</Link>
                </p>
                <p className="text fade-in">
                  <Link href="#" title="link">The firm bridges traditional financial markets and digital assets through a unified, regulated infrastructure - delivering execution, clearing and custody solutions across Equities, Fixed Income, FX, CFDs, Commodities, Structured Products, and Digital Assets with the precision of institutional trading and the agility of modern technology.</Link>
                </p>
                <p className="text fade-in">
                  <Link href="#" title="link">Supported by a trusted global network of clearing firms, custodians, and liquidity providers, EGS | CAPITAL LIMITED stands at the intersection of innovation, transparency, and trust.</Link>
                </p>
              </div>
              <div className="third-section-bottom-right">
                <Image src="/images/calligraphy.png" className="egs-frame fade-in" alt="calligraphy" width={450} height={400} />
                <div className="arrow-section">
                  <div className="overview-row">
                    <p className="arrow fade-in">
                      <Link href="/overview"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link>
                    </p>
                    <p className="company-overview-text fade-in"><Link href="/overview">COMPANY OVERVIEW</Link></p>
                    <div className="company-line fade-in"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Institutional section */}
        <div className="institutional-section">
          <div className="overlay"></div>
          <div className="content">
            <div className="institutional-head-section">
              <p className="heading b fade-in"><Link href="#" title="link">Institutional Access</Link></p>
              <p className="heading b fade-in"><Link href="#" title="link">Operational Discipline</Link></p>
              <p className="heading b fade-in"><Link href="#" title="link">Global Connectivity</Link></p>
            </div>
            <div className="institutional-content">
              <div className="institutional-grid fade-zoom-in">
                <p className="institutional-grid-head"><Link href="#" title="link">Global Market Execution</Link></p>
                <p className="text i"><Link href="#" title="link">Seamless access to Securities, Fixed Income, FX, Derivatives, and Commodities—executed through advanced routing technology and intelligent multi-venue optimisation.</Link></p>
              </div>
              <div className="institutional-grid fade-zoom-in">
                <p className="institutional-grid-head"><Link href="#" title="link">Post-Trade &amp; Custody</Link></p>
                <p className="text i"><Link href="#" title="link">A comprehensive, institutional-grade post-trade framework—delivering efficient settlement, multi-asset reconciliation, and a network of Tier-1 custody solutions tailored to each client&apos;s operational requirements.</Link></p>
              </div>
              <div className="institutional-grid fade-zoom-in">
                <p className="institutional-grid-head"><Link href="#" title="link">Digital Asset Solutions</Link></p>
                <p className="text i"><Link href="#" title="link">A secure, regulated gateway to digital assets, combining institutional-grade technology, custody, compliance oversight, and a measured approach to innovation.</Link></p>
              </div>
            </div>
          </div>
        </div>

        {/* Body content */}
        <div className="body-content">
          <div className="overlay"></div>
          <div className="capital-section">
            <div className="capital-section-top">
              <div>
                <Link href="/home" title="link">
                  <Image src="/images/LOGO EGS W.png" className="bottom-logo" alt="LOGO" width={180} height={45} />
                </Link>
                <p className="team-text c">
                  <Link href="#" title="link">From traditional securities and financing to digital asset markets, EGS | CAPITAL LIMITED provides institutional-grade access through a regulated, secure, and scalable framework. Every solution reflects our commitment to transparency, precision, and client confidence across the full spectrum of global markets.</Link>
                </p>
              </div>
              <div className="arrow-section">
                <div className="overview-row">
                  <p className="arrow"><Link href="/solutions" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link></p>
                  <p className="company-overview-text"><Link href="/solutions" title="link">solutions</Link></p>
                  <div className="company-line b"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width image */}
        <div className="image-section">
          <Image src="/images/eagle.jpeg" className="section-img" alt="eagle" width={1920} height={1080} />
        </div>

        {/* Bottom sections */}
        <div className="bottom-section">
          <div className="overlay"></div>
          <div className="body-content-grid">
            <p className="team-text">
              <Link href="#" title="link">Our team <span>integrates</span> market expertise, technology insight, and governance discipline within a conservative, client-first ethos.</Link>
            </p>
            <div className="arrow-section">
              <div className="overview-row">
                <p className="arrow"><Link href="/leadership" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link></p>
                <p className="company-overview-text"><Link href="/leadership" title="link">LEADERSHIP</Link></p>
                <div className="company-line b"></div>
              </div>
            </div>
          </div>
          <div className="body-content-grid d">
            <p className="team-text d">
              <Link href="#" title="link">Whether you&apos;re an institution, corporate, or professional investor, our team is ready to assist. Contact EGS | CAPITAL LIMITED to explore tailored solutions built on transparency, precision, and trust.</Link>
            </p>
            <div className="arrow-section">
              <div className="overview-row">
                <p className="arrow"><Link href="/contact" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="right-arrow" width={40} height={20} /></Link></p>
                <p className="company-overview-text"><Link href="/contact" title="link">Contact Us</Link></p>
                <div className="company-line b"></div>
              </div>
            </div>
          </div>
          <Image src="/images/egs-capital.png" className="main-img" alt="egs-capital" width={1920} height={800} />
        </div>

        {/* Footer */}
        <div className="bottom-section b">
          <div className="footer">
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
}

export default function IndexPage() {
  return <HomeContent />;
}