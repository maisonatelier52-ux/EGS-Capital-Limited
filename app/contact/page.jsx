'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => router.push('/home'), 3000);
  };

  return (
    <div className="over-view-body">
      <Header />
      <div className="top-overview-section b">
        <div className="top-overview-section-grid c">
          <div className="over-view-top-grid">
            <h1 style={{ color: 'black', display: 'none' }}>Contact EGS Capital Limited – Global Investment Advisory</h1>
            <h2 className="heading o"><Link href="#" title="link">Contact us</Link></h2>
            <p className="text h"><Link href="#" title="link">For Professional Clients and Market Counterparties only</Link></p>
          </div>

          {!submitted ? (
            <form id="userForm" className="form-section" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="fullName">Name in Full</label>
                <input type="text" id="fullName" name="fullName" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" pattern="^[0-9]{10}$" required />
              </div>
              <div className="form-group">
                <label htmlFor="enquiry" className="enquiry">Enquiry</label>
                <textarea id="enquiry" name="enquiry" maxLength={500} rows={4} required></textarea>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input type="checkbox" id="consent" name="consent" className="check-box-section" required />
                  I confirm that I am a Professional Client / Market Counterparty and agree to the terms.
                </label>
              </div>
              <div className="form-button">
                <button type="submit">Submit</button>
              </div>
            </form>
          ) : (
            <p className="submission-message">Done..!</p>
          )}

          <div>
            <p className="text"><Link href="#" title="link">All submissions are subject to internal review.</Link></p>
            <p className="text"><Link href="#" title="link">Only relevant introductions will receive a response.</Link></p>
          </div>
        </div>

        <div className="footer c">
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
                  <p className="address"><Link href="#" title="link">Unit 1011, Level 10, Index Tower, DIFC, PO Box 507028, Dubai, United Arab Emirates</Link></p>
                  <div><p className="email"><Link href="#" title="link">compliance@egscapitalltd.com</Link></p></div>
                  <div><p className="phone"><Link href="#" title="link">+971 (0) 42050907</Link></p></div>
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
                <p className="footer-note"><Link href="#" title="link">Should you have any questions about these policies or require further information, please contact us using the details above.</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}