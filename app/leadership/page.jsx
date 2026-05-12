import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'EGS Capital Limited Leadership Team & Expert Professionals',
  description: 'Meet the EGS Capital Limited leadership team, delivering expert investment advisory and strategic solutions, backed by extensive global experience and insight.',
};

export default function LeadershipPage() {
  return (
    <div className="over-view-body">
      <Header />
      <div className="leadership-body-section">
        <div className="over-view-top-grid">
          <h1 style={{ color: 'black', display: 'none' }}>EGS Capital Limited Leadership Team &amp; Expert Professionals</h1>
          <h2 className="heading o"><Link href="#" title="link">Leadership</Link></h2>
        </div>
        <div className="leaders-section">
          {/* Craig Rice */}
          <div className="leader-profile-section" id="craig-rice">
            <div className="leader-profile-section-grid l">
              <div className="name-section">
                <p className="name"><Link href="#" title="link">Craig Rice</Link></p>
                <div>
                  <p className="text"><Link href="#" title="link">Senior Executive Officer (SEO) &amp;</Link></p>
                  <p className="text"><Link href="#" title="link">Board Member</Link></p>
                </div>
                <Image src="/images/craig-rice.avif" className="profile-pic m" alt="craig-rice" width={301} height={462} />
              </div>
              <p className="text l"><Link href="#" title="link">Craig Rice serves as the Senior Executive Officer (SEO) &amp; Board Member, leading the firm&apos;s strategic growth, governance, and expansion across global markets. With over 14 years of experience in financial services, including more than a decade in the Middle East, he plays a key role in advancing EGS | CAPITAL LIMITED&apos;s position as a market-leading, regulated, multi-asset brokerage combining institutional discipline with modern technology.</Link></p>
              <p className="text l"><Link href="#" title="link">Before joining EGS | CAPITAL LIMITED, Craig held senior executive roles as Chief Operating Officer at GTN Middle East Financial Services and Lombard Forte Securities, where he led major operational transformations that enhanced efficiency, modernised infrastructure, and strengthened the firms&apos; competitive positioning within the regional markets.</Link></p>
              <p className="text l"><Link href="#" title="link">At EGS | CAPITAL LIMITED, Craig&apos;s leadership is defined by a forward-looking approach that seeks to bridge traditional and digital finance under a unified, transparent, and client focused model.</Link></p>
              <p className="text l"><Link href="#" title="link">He holds an Executive MBA from London Business School and both a B.Sc. and M.Sc. in Computer Science from the University of Warwick, United Kingdom— qualifications that reflect his blend of analytical depth, technological expertise, and strategic leadership</Link></p>
            </div>
            <div className="leader-profile-section-grid r">
              <Image src="/images/craig-rice.avif" className="profile-pic" alt="craig-rice" width={301} height={462} />
            </div>
          </div>
          {/* Ivan Mistretta */}
          <div className="leader-profile-section" id="ivan-mistretta">
            <div className="leader-profile-section-grid l">
              <div className="name-section">
                <p className="name"><Link href="#" title="link">Ivan Mistretta</Link></p>
                <div>
                  <p className="text"><Link href="#" title="link">Board Member and</Link></p>
                  <p className="text"><Link href="#" title="link">Head of FX and Digital Assets</Link></p>
                </div>
                <Image src="/images/ivan.avif" className="profile-pic b-m" alt="ivan" width={255} height={462} />
              </div>
              <p className="text l"><Link href="#" title="link">Ivan Mistretta is a distinguished leader in the financial services sector, boasting profound expertise in both traditional financial markets and the burgeoning realm of digital assets As the Board Member and Head of FX and Digital Assets at EGS | CAPITAL LIMITED, Dubai, Ivan leads strategic initiatives and oversees technology implementations across a diverse spectrum of asset classes.</Link></p>
              <p className="text l"><Link href="#" title="link">His tenure at Britannia Global Markets in the UK was marked by notable achievements, where he led the expansive development of the firm&apos;s FX operations, encompassing multiple business lines and products.</Link></p>
              <p className="text l"><Link href="#" title="link">Additionally, Ivan holds advisory roles that include Advisor to BGM FX and Board Member at Britannia Digital Holdings, reflecting his continued expertise within the industry.</Link></p>
              <p className="text l"><Link href="#" title="link">Ivan graduated with First-Class Honours in Management with Accounting from Royal Holloway, University of London, earning accolades for his academic prowess.</Link></p>
              <p className="text l"><Link href="#" title="link">His analytical acumen, operational leadership, and unwavering commitment to innovation have solidified his reputation as a visionary in financial technology and trading. Ivan is fluent in both English and Italian, enhancing his capability to engage with a global audience and lead with cultural competence.</Link></p>
            </div>
            <div className="leader-profile-section-grid r">
              <Image src="/images/ivan.avif" className="profile-pic b" alt="ivan" width={255} height={462} />
            </div>
          </div>
          {/* Usman Basit */}
          <div className="leader-profile-section" id="usman-basit">
            <div className="leader-profile-section-grid l">
              <div className="name-section">
                <p className="name"><Link href="#" title="link">Usman Basit</Link></p>
                <div>
                  <p className="text"><Link href="#" title="link">Board Member</Link></p>
                </div>
                <Image src="/images/usman.avif" className="profile-pic c-m" alt="usman" width={305} height={462} />
              </div>
              <p className="text l"><Link href="#" title="link">Usman Basit is a Board Member of EGS | CAPITAL LIMITED, and an accomplished, results-driven executive with a proven track record in finance management, business development, strategy, and operations.</Link></p>
              <p className="text l"><Link href="#" title="link">With deep expertise in financial planning and analysis, strategic execution, and risk management, he has consistently served as a trusted advisor to CEOs and Boards—offering actionable insights on both financial and operational matters.</Link></p>
              <p className="text l"><Link href="#" title="link">Usman has held senior executive positions within regulated financial services institutions and has served on the boards of international investment banking and financial advisory firms.</Link></p>
              <p className="text l"><Link href="#" title="link">His experience spans both regulated and non-regulated ventures across key UAE jurisdictions, including the Central Bank of the UAE (CB UAE), Abu Dhabi Global Market (ADGM), Dubai International Financial Centre (DIFC), and the Securities and Commodities Authority (SCA).</Link></p>
              <p className="text l"><Link href="#" title="link">In addition to his leadership roles, Usman brings extensive experience from top-tier accounting firms, where he advised clients across a wide range of industries in audit and assurance, financial consulting, and accounting advisory services.</Link></p>
              <p className="text l"><Link href="#" title="link">He is a Fellow of the Association of Chartered Certified Accountants (FCCA) and holds a Bachelor&apos;s degree in Accounting and Finance.</Link></p>
            </div>
            <div className="leader-profile-section-grid r">
              <Image src="/images/usman.avif" className="profile-pic c" alt="usman" width={305} height={462} />
            </div>
          </div>
          <div className="arrow-section">
            <div className="overview-row">
              <p className="arrow"><Link href="/solutions" title="link"><Image src="/images/right-arrow.png" className="length-arrow" alt="solutions" width={40} height={20} /></Link></p>
              <p className="company-overview-text"><Link href="/solutions" title="link">solutions</Link></p>
              <div className="company-line b"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
}