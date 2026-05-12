import Link from 'next/link';
import Image from 'next/image';

export default function PolicyFooter() {
  return (
    <div className="top-overview-section b">
      <div className="footer f">
        <div className="footer-section">
          <div className="footer-top">
            <div className="footer-logos">
              <a href="https://www.dfsa.ae/">
                <Image src="/images/dfsa.avif" alt="DFSA Logo" className="footer-logo" width={120} height={60} style={{ height: '60px', width: 'auto' }} />
              </a>
              <Link href="/home">
                <Image src="/images/LOGO EGS W.png" alt="EGS Capital Logo" className="footer-logo small" width={120} height={45} style={{ height: '45px', width: 'auto' }} />
              </Link>
            </div>
            <div className="footer-link-section">
              <div className="footer-contact">
                <p className="address">
                  <Link href="#">Unit 1011, Level 10, Index Tower, DIFC, PO Box 507028, Dubai, United Arab Emirates</Link>
                </p>
                <div>
                  <p className="email"><Link href="#">compliance@egscapitalltd.com</Link></p>
                </div>
                <div>
                  <p className="phone"><Link href="#">+971 (0) 42050907</Link></p>
                </div>
                <a href="https://www.dfsa.ae/">
                  <Image src="/images/dfsa.avif" alt="DFSA Logo" className="footer-logo b" width={80} height={40} />
                </a>
              </div>
              <div className="footer-links">
                <Link href="/terms">Terms of Use</Link> |
                <Link href="/privacy">Privacy Policy</Link> |
                <Link href="/cookies">Cookies Policy</Link> |
                <Link href="/execution">Best Execution Policy</Link> |
                <Link href="/risk-disclosures">Risk Disclosures</Link> |
                <Link href="/conflicts">Conflicts of Interest Policy</Link> |
                <Link href="/complaints">Complaints Handling Policy</Link>
              </div>
              <p className="footer-note">
                <Link href="#">Should you have any questions about these policies or require further information, please contact us using the details above.</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}