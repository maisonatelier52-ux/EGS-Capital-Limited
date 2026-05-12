import PolicyLayout from '@/components/PolicyLayout';
import Link from 'next/link';

export const metadata = {
  title: 'EGS Capital Limited — Risk Disclosures & Investment Safety',
};

export default function RiskDisclosuresPage() {
  return (
    <PolicyLayout>
      <div className="footer-cateagory-section">
        <div className="over-view-top-grid">
          <p className="heading o"><Link href="#">Risk Disclosures</Link></p>
        </div>
        <p className="text"><Link href="#">Investing in financial instruments involves risk. The purpose of this section is to highlight the key risks so that clients can make informed decisions. It does not cover every possible risk; clients should ensure they fully understand the nature of each investment and seek independent advice if necessary.</Link></p>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">General investment risks</Link></p>
        <ul className="bullet-text">
          <li><span>Market risk</span> – the value of investments may fluctuate due to changes in market prices, interest rates, exchange rates, political events or economic conditions</li>
          <li><span>Liquidity risk</span> – some securities or crypto tokens may be difficult to buy or sell quickly without a significant change in price</li>
          <li><span>Counterparty risk</span> – losses may arise if a counterparty fails to meet its obligations (e.g., a broker or custodian default)</li>
          <li><span>Leverage risk</span> – using leverage or margin increases your exposure to market movements; losses can exceed the initial capital invested</li>
          <li><span>Currency risk</span> – if your investment is denominated in a currency other than your base currency, movements in exchange rates can affect returns</li>
          <li><span>Operational risk</span> – losses may result from failures in internal processes, technology, or external events</li>
          <li><span>Regulatory and tax risk</span> – changes in laws, regulations or tax rules may adversely affect investments or returns</li>
        </ul>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Crypto asset and derivative risks</Link></p>
        <ul className="bullet-text">
          <li><span>High volatility</span> – crypto tokens and derivatives (e.g., options, futures, CFDs) can experience extreme price volatility</li>
          <li><span>Lack of regulation</span> – some crypto tokens or derivative products may trade on unregulated venues</li>
          <li><span>Technology risk</span> – crypto tokens rely on blockchain technology which may be vulnerable to cyber attack, coding errors or network disruption</li>
          <li><span>Restricted speculative investments</span> – under DFSA rules, firms dealing in certain speculative investments must provide prominent risk warnings when marketing or communicating these products</li>
        </ul>
      </div>
      <div className="footer-cateagory-section">
        <p className="second-head b"><Link href="#">Client responsibility</Link></p>
        <p className="text"><Link href="#">Clients should assess whether an investment is suitable considering their financial situation, risk tolerance and investment objectives. Clients should not rely solely on information provided by EGS | CAPITAL LIMITED; independent professional advice is recommended.</Link></p>
      </div>
    </PolicyLayout>
  );
}