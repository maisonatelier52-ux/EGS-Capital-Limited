import PolicyLayout from '@/components/PolicyLayout';
import Link from 'next/link';

export const metadata = {
  title: 'EGS Capital Limited — Best Execution & Client Solutions',
};

export default function ExecutionPage() {
  return (
    <PolicyLayout>
      <div className="footer-cateagory-section">
        <div className="over-view-top-grid">
          <p className="heading o"><Link href="#">Best Execution Policy</Link></p>
        </div>
        <p className="second-head b"><Link href="#">Purpose</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED is committed to acting in the best interests of its clients when executing orders. This policy summarises how we seek to obtain the best possible result when executing client transactions in financial instruments and crypto tokens. Under COB 6.4, when an authorised firm agrees or decides to execute any transaction with or for a client, it must provide best execution.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Scope</Link></p>
        <p className="text"><Link href="#">This policy applies whenever EGS | CAPITAL LIMITED executes client orders in the financial instruments for which the firm is authorised. It covers our activities as an agent for clients; EGS | CAPITAL LIMITED does not operate a proprietary trading book or act as a fund manager, and therefore best execution obligations only arise in relation to client orders.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Best execution factors</Link></p>
        <p className="text"><Link href="#">When providing best execution, we take reasonable care to determine the best overall price available for the relevant instrument under prevailing market conditions. In determining best execution, we may consider factors such as:</Link></p>
        <ul className="bullet-text">
          <li><span>Price and costs</span> – the price of the instrument and any related execution costs, including commissions, mark ups, mark downs and fees</li>
          <li><span>Speed and likelihood of execution and settlement</span> – the ability of the venue or broker to execute the order quickly and to settle on the expected terms</li>
          <li><span>Size and nature of the order</span> – the size of the client&apos;s order relative to normal market volumes and whether partial execution might occur</li>
          <li><span>Market impact</span> – the potential effect of the order on market prices</li>
          <li><span>Other relevant factors</span> – including any specific instructions from the client and the availability of alternative trading venues</li>
        </ul>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Execution venues and brokers</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED may execute orders on regulated markets, multilateral trading facilities, organised trading facilities, systematic internalisers, or through third party brokers or custodians. We select venues and brokers that we believe will provide the best overall result for our clients.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Client instructions</Link></p>
        <p className="text"><Link href="#">If a client gives specific instructions regarding the execution of an order, we will follow those instructions. However, where aspects of the execution remain under our control, we will apply this policy to achieve best execution.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Aggregation and allocation</Link></p>
        <p className="text"><Link href="#">EGS | CAPITAL LIMITED may, where permitted, aggregate a client order with orders of other clients if it is unlikely that the aggregation will operate to the disadvantage of any client. After execution, aggregated orders will be allocated promptly and fairly on a pro rata basis.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Monitoring and review</Link></p>
        <p className="text"><Link href="#">We will monitor the effectiveness of our best execution arrangements and review this policy periodically or whenever a material change occurs that may affect our ability to provide best execution. Significant updates will be made available on our website.</Link></p>
      </div>
    </PolicyLayout>
  );
}