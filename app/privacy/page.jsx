import PolicyLayout from '@/components/PolicyLayout';
import Link from 'next/link';

export const metadata = {
  title: 'EGS Capital Limited Privacy Policy & Data Protection',
};

export default function PrivacyPage() {
  return (
    <PolicyLayout>
      <div className="footer-cateagory-section">
        <div className="over-view-top-grid">
          <p className="heading o"><Link href="#">Privacy Policy</Link></p>
        </div>
        <p className="second-head b"><Link href="#">Purpose and scope</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED is committed to protecting the personal data of its clients, employees and website visitors. This Privacy Policy explains how we collect, use, disclose and protect personal data in accordance with the DIFC Data Protection Law No. 5 of 2020.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Personal data we collect</Link></p>
        <p className="text"><Link href="#">Depending on your relationship with EGS | CAPITAL LIMITED, we may collect and process:</Link></p>
        <ul className="bullet-text">
          <li><span>Identification and contact information</span> – such as your name, address, telephone number, email and passport or national ID details</li>
          <li><span>Financial and account information</span> – such as bank account details, transaction history and information about your assets and liabilities</li>
          <li><span>Client due diligence data</span> – information we require under anti money laundering laws, including copies of identification documents and proof of address</li>
          <li><span>Professional information</span> – such as employment history and source of funds for know your client purposes</li>
          <li><span>Website usage data</span> – see our Cookies Policy for details on how we collect data via cookies and other technologies</li>
        </ul>
        <p className="text"><Link href="#">We may obtain data directly from you, from third party service providers, from publicly available sources, or from regulators such as the DFSA.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Legal basis and purposes of processing</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED processes personal data where:</Link></p>
        <ul className="bullet-text">
          <li><span>Performance of a contract</span> – to open and administer accounts, execute transactions and provide investment services</li>
          <li><span>Compliance with legal obligations</span> – to satisfy regulatory requirements, including client identification, anti money laundering and counter terrorist financing obligations</li>
          <li><span>Legitimate interests</span> – to manage our business, maintain records, monitor and improve our services and protect our legal rights</li>
          <li><span>Consent</span> – where we rely on your consent to process personal data, you may withdraw your consent at any time</li>
        </ul>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Use and disclosure of personal data</Link></p>
        <p className="text"><Link href="#">We may use and disclose your personal data for the purposes described above, including to:</Link></p>
        <ul className="bullet-text">
          <li>Execute and settle transactions on your behalf and maintain your account records</li>
          <li>Verify your identity and conduct due diligence checks</li>
          <li>Respond to queries and provide customer support</li>
          <li>Comply with requests from regulatory or law enforcement authorities</li>
          <li>Share data with our affiliates or service providers who process data on our behalf under appropriate confidentiality and security arrangements</li>
          <li>Transfer personal data outside the DIFC with appropriate safeguards in accordance with the DIFC Data Protection Law</li>
        </ul>
        <p className="text"><Link href="#">We do not sell personal data. We may disclose aggregated or anonymised data that cannot reasonably identify individuals.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Data retention</Link></p>
        <p className="text"><Link href="#">We retain personal data for as long as necessary to fulfil the purposes for which it was collected and to comply with legal or regulatory requirements. In many cases we are required by DFSA rules to keep records for at least six years.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Security of personal data</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED implements appropriate technical and organisational measures to protect personal data against unauthorised access, accidental loss, alteration or destruction. These measures include encryption, access controls, secure servers and staff training.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Data subject rights</Link></p>
        <p className="text"><Link href="#">Under the DIFC Data Protection Law you have rights to:</Link></p>
        <ul className="bullet-text">
          <li><span>Access your personal data</span> and obtain information about how it is processed</li>
          <li><span>Rectify</span> inaccurate or incomplete data</li>
          <li><span>Erase</span> personal data in certain circumstances (the &quot;right to be forgotten&quot;)</li>
          <li><span>Restrict or object</span> to the processing of your data where legally applicable</li>
          <li><span>Data portability</span> where processing is based on consent or contract</li>
        </ul>
        <p className="text"><Link href="#">To exercise these rights please contact us using the details below. We may require proof of identity before processing your request.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Changes to this policy</Link></p>
        <p className="text"><Link href="#">We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Contact us</Link></p>
        <p className="text"><Link href="#">If you have any questions about this Privacy Policy or our data practices, please write to <span className="dark">Compliance Department, EGS | CAPITAL LIMITED, Unit 1011, Level 10, Index Tower, DIFC, PO Box 507028, Dubai, UAE,</span> or email compliance@egscapitalltd.com. You also have the right to lodge a complaint with the DIFC Commissioner of Data Protection if you believe your data has been processed unlawfully.</Link></p>
      </div>
    </PolicyLayout>
  );
}