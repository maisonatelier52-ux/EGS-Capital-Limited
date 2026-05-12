import PolicyLayout from '@/components/PolicyLayout';
import Link from 'next/link';

export const metadata = {
  title: 'Complaints | EGS Capital Limited — Client Care & Resolution',
};

export default function ComplaintsPage() {
  return (
    <PolicyLayout>
      <div className="footer-cateagory-section">
        <div className="over-view-top-grid">
          <p className="heading o"><Link href="#">Complaints Handling Policy</Link></p>
        </div>
        <p className="second-head b"><Link href="#">Our commitment</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED strives to provide high quality services and to handle complaints in a fair, transparent and timely manner. DFSA guidance notes that firms authorised by the DFSA must have adequate mechanisms to deal with customer complaints, and that clients should try to resolve their dispute by dealing directly with the firm.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">What is a complaint?</Link></p>
        <p className="text"><Link href="#">A complaint is any expression of dissatisfaction by a client or prospective client about the provision of, or failure to provide, a financial service. The DFSA lists examples of misconduct that may lead to complaints, such as selling unsuitable products, making false or misleading representations, failing to act in the best interests of customers, misusing client funds or failing to observe high standards of integrity. Complaints may be made free of charge.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">How to submit a complaint</Link></p>
        <p className="text"><Link href="#">You can submit a complaint to EGS | CAPITAL LIMITED by any reasonable means. We encourage you to submit complaints in writing as this creates a clear record. Complaints should include:</Link></p>
        <ul className="bullet-text">
          <li>Your full name, contact details (address, phone, email) and account number</li>
          <li>A clear description of your complaint, including relevant dates, times and persons involved</li>
          <li>Copies of any relevant correspondence or supporting documents</li>
        </ul>
        <p className="text"><Link href="#">Please send your complaint to <span className="dark">compliance@egscapitalltd.com</span> or by mail to <span className="dark">Complaints Officer, EGS | CAPITAL LIMITED Limited, Unit 1011, Level 10, Index Tower, DIFC, PO Box 507028, Dubai, UAE.</span></Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Our process</Link></p>
        <ul className="bullet-text">
          <li><span>Acknowledgement</span> – We will acknowledge your complaint in writing within five business days of receipt</li>
          <li><span>Investigation</span> – A qualified staff member not directly involved in the matter will investigate your complaint</li>
          <li><span>Response</span> – We aim to provide a final response within 28 days of receiving your complaint</li>
          <li><span>Record keeping</span> – We keep records of complaints and their resolution for at least six years, in line with DFSA record keeping rules</li>
        </ul>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Escalation</Link></p>
        <p className="text"><Link href="#">If you are not satisfied with our response, you may refer your complaint to the DFSA. The DFSA accepts complaints in writing and provides an online complaints form. Before contacting the DFSA you should normally try to resolve the issue with the firm directly.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Confidentiality</Link></p>
        <p className="text"><Link href="#">All complaints are handled in confidence. We will only share information relating to your complaint with those persons within the firm or our regulators who need it to investigate the complaint.</Link></p>
      </div>
    </PolicyLayout>
  );
}