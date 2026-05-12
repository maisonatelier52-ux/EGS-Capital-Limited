import PolicyLayout from '@/components/PolicyLayout';
import Link from 'next/link';

export const metadata = {
  title: 'EGS Capital Limited Cookies Policy & User Experience Info',
};

export default function CookiesPage() {
  return (
    <PolicyLayout>
      <div className="footer-cateagory-section">
        <div className="over-view-top-grid">
          <p className="heading o"><Link href="#">Cookies Policy</Link></p>
        </div>
        <p className="second-head b"><Link href="#">What are cookies?</Link></p>
        <p className="text"><Link href="#">Cookies are small data files that are placed on your device when you visit a website. They are widely used by website owners to make their sites work more efficiently and to provide reporting information. First party cookies are set by EGS | CAPITAL LIMITED; third party cookies are set by other parties (e.g., analytics or advertising providers) and can recognise your device across different websites.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Why we use cookies</Link></p>
        <p className="text"><Link href="#">We use cookies and similar technologies to:</Link></p>
        <ul className="bullet-text">
          <li><span>Ensure the Site functions properly</span> – certain cookies are essential for the operation of our Site and to enable core features (e.g., page navigation and secure login)</li>
          <li><span>Enhance performance and functionality</span> – cookies help us remember your preferences and improve the performance of our Site</li>
          <li><span>Analyse use and improve the Site</span> – we use analytics cookies to understand how visitors interact with our Site and to compile reports</li>
          <li><span>Deliver targeted advertising</span> – we may work with advertising partners to display relevant ads on our Site or on other websites</li>
        </ul>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Cookie consent and control</Link></p>
        <p className="text"><Link href="#">When you first visit our Site, you may see a cookie banner asking for your consent to set non essential cookies. You can choose to accept or reject different categories of cookies through our cookie consent manager. Essential cookies cannot be rejected because they are necessary to provide the services you request. You may also set or amend your web browser controls to manage cookies.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Third party cookies and other technologies</Link></p>
        <p className="text"><Link href="#">Third parties may set cookies on our Site to enable analytics, advertising or other services. These cookies are subject to the third parties&apos; own privacy policies. We may also use web beacons or tracking pixels to monitor how users navigate between pages and whether emails have been opened.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Updates to this policy</Link></p>
        <p className="text"><Link href="#">We may update this Cookies Policy from time to time to reflect changes to the cookies we use or for other operational or legal reasons.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Contact information</Link></p>
        <p className="text"><Link href="#">If you have any questions about our use of cookies, please contact <span className="dark">compliance@egscapitalltd.com.</span></Link></p>
      </div>
    </PolicyLayout>
  );
}