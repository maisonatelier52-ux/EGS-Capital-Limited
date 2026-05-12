import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'EGS Capital Limited Overview & Investment Solutions',
  description: 'Explore EGS Capital Limited\'s overview, providing efficient, transparent, and fully optimized investment solutions tailored to meet the needs of global clients.',
};

export default function OverviewPage() {
  return (
    <div className="over-view-body">
      <Header />
      <div className="top-overview-section">
        <div className="top-overview-section-grid l">
          <div className="over-view-top-grid">
            <h1 style={{ color: 'black', display: 'none' }}>EGS Capital Limited Overview &amp; Investment Solutions</h1>
            <h2 className="heading o"><Link href="#" title="link">Company Overview</Link></h2>
          </div>
          <p className="text"><Link href="#" title="link">EGS | CAPITAL LIMITED is a DIFC-based multi-asset brokerage regulated by the Dubai Financial Services Authority (DFSA) under a Category 3A license with a digital assets endorsement.</Link></p>
          <p className="text"><Link href="#" title="link">The firm offers execution, clearing, custody, and financing solutions across Equities, Fixed Income, FX, CFDs, Commodities and Structured Products, alongside a growing suite of digital asset services.</Link></p>
          <p className="text"><Link href="#" title="link">Serving institutional investors, regulated intermediaries, corporates, and professional clients, EGS | CAPITAL LIMITED combines institutional discipline and technological agility to deliver an execution experience that is efficient, transparent, and scalable.</Link></p>
          <p className="text"><Link href="#" title="link">With a strategic focus on MENA, EMEA, and APAC, the firm is positioned as a regional hub for cross-border trading and multi-jurisdictional client support. Its infrastructure provides straight-through processing, real-time risk visibility, automated reporting, and integrated compliance oversight—all underpinned by Tier-1 connectivity and enterprise-grade cybersecurity.</Link></p>
          <p className="text"><Link href="#" title="link">EGS | CAPITAL LIMITED operates within a governance-led, client-first framework, uniting market expertise, advanced systems, and prudent financial management. Its ethos—responsible growth through precision and partnership—drives its mission to bridge traditional and emerging digital markets through trusted, regulated, and future-ready brokerage services.</Link></p>
          <p className="text"><Link href="#" title="link">Led by professionals from global financial institutions and trading technology firms, EGS | CAPITAL LIMITED continues to expand through strategic alliances, clearing partnerships, and technology integrations that reinforce its position at the intersection of market access, technology, and governance excellence.</Link></p>
        </div>
        <div className="top-overview-section-grid r">
          <Link href="/home" title="link">
            <Image src="/images/logo-icon.avif" className="logo-icon" alt="logo-icon" width={230} height={300} />
          </Link>
        </div>
      </div>
      <div className="bottom-grid-last-section">
        <div className="bottom-last-section-grid l">
          <div className="overview-row">
            <p className="arrow"><Link href="/solutions" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="solutions" width={40} height={20} /></Link></p>
            <p className="company-overview-text"><Link href="/solutions" title="link">Solutions</Link></p>
            <div className="company-line c"></div>
          </div>
        </div>
        <div className="bottom-last-section-grid r">
          <div className="overview-row">
            <p className="arrow"><Link href="/leadership" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="solutions" width={40} height={20} /></Link></p>
            <p className="company-overview-text"><Link href="/leadership" title="link">LEADERSHIP</Link></p>
            <div className="company-line c"></div>
          </div>
        </div>
      </div>
      <div className="overview-bottom-section">
        <div className="bottom-grid">
          <p className="heading o"><Link href="#" title="link">The Vision</Link></p>
          <p className="text"><Link href="#" title="link">EGS | CAPITAL LIMITED aims to redefine institutional brokerage in the region by building a next generation financial markets platform - one that seamlessly connects traditional and digital assets under a single, regulated, and transparent framework.</Link></p>
          <p className="text"><Link href="#" title="link">EGS | CAPITAL LIMITED aspires to be recognized as a trusted partner of choice for global institutions, brokers, and corporates seeking efficient market access, superior technology, and uncompromising governance. Our vision is rooted in three guiding pillars:</Link></p>
          <ul className="bullet-text">
            <li>Integrity and Trust: Upholding the highest regulatory and ethical standards to foster long-term, transparent relationships</li>
            <li>Innovation with Purpose: Leveraging advanced technology and strategic partnerships to enhance efficiency, resilience, and client experience</li>
            <li>Institutional Excellence: Delivering the infrastructure, governance, and client service consistent with a world-class financial intermediary</li>
          </ul>
          <p className="text"><Link href="#" title="link">By combining regulatory strength, operational sophistication, and strategic foresight, EGS | CAPITAL LIMITED aims to help shape the evolution of capital markets in the Middle East and beyond - bridging global opportunity with regional expertise.</Link></p>
        </div>
      </div>
      <Image src="/images/egs.jpeg" className="main-img" alt="egs" width={1920} height={800} />
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
}