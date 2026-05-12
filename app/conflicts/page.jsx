import PolicyLayout from '@/components/PolicyLayout';
import Link from 'next/link';

export const metadata = {
  title: 'Conflicts of Interest Policy – EGS Capital Limited',
};

export default function ConflictsPage() {
  return (
    <PolicyLayout>
      <div className="footer-cateagory-section">
        <div className="over-view-top-grid">
          <p className="heading o"><Link href="#">Conflicts of Interest Policy</Link></p>
        </div>
        <p className="second-head b"><Link href="#">Introduction</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED recognises that conflicts of interest can arise when providing investment services. We have an obligation to act fairly and in the best interests of our clients and to identify, prevent or manage conflicts. The DFSA Conduct of Business rules require firms that are aware of a conflict or potential conflict of interest to take steps to prevent or manage it, including establishing Chinese walls, disclosing the conflict to clients or adopting a policy of independence.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Identification of conflicts</Link></p>
        <p className="text"><Link href="#">Conflicts may arise between:</Link></p>
        <ul className="bullet-text">
          <li>EGS | CAPITAL LIMITED and a client (for example, where we receive commissions or fees from third party providers in relation to services we facilitate)</li>
          <li>Different clients of EGS | CAPITAL LIMITED (for example, when executing orders in the same instrument for multiple clients)</li>
          <li>Employees&apos; personal interests and client interests</li>
          <li>Our various business activities (for example, investment advisory services versus research dissemination)</li>
        </ul>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Managing conflicts</Link></p>
        <p className="text"><Link href="#">Where we identify a conflict or potential conflict, we will implement:</Link></p>
        <ul className="bullet-text">
          <li><span>Information barriers (Chinese walls)</span> – restrict the flow of information between different business units or individuals so that decisions are made independently</li>
          <li><span>Disclosures</span> – inform the client of the nature of the conflict in writing, either generally or in relation to a specific transaction</li>
        </ul>
        <p className="text"><Link href="#">If we cannot prevent or manage a conflict satisfactorily, we will decline to act for the client.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Inducements and commissions</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED maintains policies and controls to ensure that we and our employees do not offer, solicit or accept inducements (such as commissions, benefits or gifts) that could conflict with our duties to clients. Where applicable, we will inform clients about such inducements and, upon request, provide more detailed information.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Soft dollar arrangements</Link></p>
        <p className="text"><Link href="#">We may enter into soft dollar arrangements under which we receive research or execution services from brokers in exchange for directing trades to them. We will only do so if the goods or services received are reasonably expected to assist us in providing investment services to clients and the arrangement is documented in writing.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Monitoring and review</Link></p>
        <p className="text"><Link href="#">We review our conflicts management arrangements regularly and update this policy as necessary. Employees receive training on conflicts of interest and are required to disclose any potential conflicts to Compliance.</Link></p>
      </div>
    </PolicyLayout>
  );
}