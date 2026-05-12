import PolicyLayout from '@/components/PolicyLayout';
import Link from 'next/link';

export const metadata = {
  title: 'EGS Capital Limited – Terms, Conditions & Policies',
};

export default function TermsPage() {
  return (
    <PolicyLayout>
      <div className="footer-cateagory-section">
        <div className="over-view-top-grid">
          <p className="heading o"><Link href="#">Terms of Use</Link></p>
        </div>
        <p className="second-head b"><Link href="#">Agreement and acceptance of terms</Link></p>
        <p className="text"><Link href="#">These Terms of Use govern your access to and use of any pages or materials made available on EGS | CAPITAL LIMITED&apos;s websites, portals or mobile applications (collectively, the Site). By accessing or using the Site you agree to be bound by these Terms. If you do not agree, you must not use the Site. EGS | CAPITAL LIMITED may update these Terms at any time, and your continued use of the Site constitutes acceptance of the current Terms.</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED may amend, suspend or withdraw the Site (or any part of it) without notice. We reserve the right to restrict access to parts of the Site or to require registration for certain services. These Terms do not modify any client agreement you may have with EGS | CAPITAL LIMITED, and in the event of conflict the client agreement will prevail.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Use of content and intellectual property</Link></p>
        <p className="text"><Link href="#">All text, data, images, graphics, logos, audio visual material and trademarks on the Site are owned by EGS | CAPITAL LIMITED or its licensors. You may view or print pages from the Site for your personal, non commercial use, but you must not reproduce, republish, sell, distribute or modify any part of the Site without our written consent.</Link></p>
        <p className="text"><Link href="#">Except as required by law, you agree not to use any data mining, robots or similar data gathering tools to extract information from the Site. You must not attempt to gain unauthorised access to the Site or interfere with its operation.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">No financial advice or offer</Link></p>
        <p className="text"><Link href="#">The information on this Site is provided for general informational purposes. Nothing on the Site constitutes an offer to buy or sell any financial product, a solicitation to invest, or a recommendation to engage in any transaction. We make no representation that the information is appropriate for use in any jurisdiction. Before making any investment decision you should seek professional advice based on your objectives, financial situation and needs.</Link></p>
        <p className="text"><Link href="#">Past performance of any investment or product is not a reliable indicator of future results. Investment products carry risks (see the Risk Disclosures section), and you may lose all or part of your capital.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Disclaimer and limitation of liability</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED uses reasonable efforts to ensure that the information on the Site is accurate and up to date, but we do not warrant its completeness or accuracy. Information may be subject to change without notice. To the maximum extent permitted by law, EGS | CAPITAL LIMITED and its directors, employees and agents shall not be liable for any loss or damage arising out of your use or reliance on the Site.</Link></p>
        <p className="text"><Link href="#">Nothing in these Terms excludes or limits liability that cannot be excluded under applicable law. If a competent court finds that any provision of these Terms is invalid or unenforceable, the remainder of the Terms will remain in full force and effect.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Third party websites and links</Link></p>
        <p className="text"><Link href="#">The Site may contain links to websites operated by third parties. Such links are provided for convenience only. We do not control and are not responsible for the content or privacy practices of those websites. You access linked websites at your own risk.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Governing law and jurisdiction</Link></p>
        <p className="text"><Link href="#">These Terms are governed by the laws of the DIFC and any applicable Federal laws of the United Arab Emirates. Disputes arising in connection with these Terms shall be subject to the non exclusive jurisdiction of the courts of the DIFC.</Link></p>
      </div>
    </PolicyLayout>
  );
}