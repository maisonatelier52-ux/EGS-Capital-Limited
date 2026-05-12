import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <div className="footer-section">
      <div className="footer-top">
        <div className="footer-logos">
          <a href="https://www.dfsa.ae/" title="link">
            <Image src="/images/dfsa.avif" alt="DFSA Logo" className="footer-logo" width={120} height={60} style={{ height: '60px', width: 'auto' }} />
          </a>
          <Link href="/home" title="link">
            <Image src="/images/LOGO EGS W.png" alt="EGS Capital Logo" className="footer-logo small" width={120} height={45} style={{ height: '45px', width: 'auto' }} />
          </Link>
        </div>
        <div className="footer-link-section">
          <div className="footer-contact">
            <p className="address">
              <Link href="#" title="link">
                Unit 1011, Level 10, Index Tower, DIFC, PO Box 507028, Dubai, United Arab Emirates
              </Link>
            </p>
            <div>
              <p className="email"><Link href="#" title="link">compliance@egscapitalltd.com</Link></p>
            </div>
            <div>
              <p className="phone"><Link href="#" title="link">+971 (0) 42050907</Link></p>
            </div>
            <a href="https://www.dfsa.ae/" title="link">
              <Image src="/images/dfsa.avif" alt="DFSA Logo" className="footer-logo b" width={80} height={40} />
            </a>
          </div>
          <div className="footer-links">
            <Link href="/terms" title="link">Terms of Use</Link> |
            <Link href="/privacy" title="link">Privacy Policy</Link> |
            <Link href="/cookies" title="link">Cookies Policy</Link> |
            <Link href="/execution" title="link">Best Execution Policy</Link> |
            <Link href="/risk-disclosures" title="link">Risk Disclosures</Link> |
            <Link href="/conflicts" title="link">Conflicts of Interest Policy</Link> |
            <Link href="/complaints" title="link">Complaints Handling Policy</Link>
          </div>
          <p className="footer-note">
            <Link href="#" title="link">
              Should you have any questions about these policies or require further information, please contact us using the details above.
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}