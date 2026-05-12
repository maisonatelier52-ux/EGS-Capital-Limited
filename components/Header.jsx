'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="top-sectiion">
        <Link href="/" title="EGS Capital Limited">
          <Image src="/images/LOGO EGS W.png" className="logo" alt="LOGO" width={200} height={55} style={{ height: '55px', width: 'auto' }} />
        </Link>
        <div className="category-section">
          <p className="category"><Link href="/" title="link">home</Link></p>
          <p className="category"><Link href="/overview" title="link">Company Overview</Link></p>
          <p className="category"><Link href="/solutions" title="link">Solutions</Link></p>
          <p className="category"><Link href="/leadership" title="link">Leadership</Link></p>
          <p className="category"><Link href="/contact" title="link">Contact Us</Link></p>
        </div>
        <Image
          src="/images/menu.png"
          className="menu"
          alt="menu"
          width={20}
          height={14}
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ cursor: 'pointer' }}
        />
      </div>
      <div className={`category-section b${menuOpen ? ' show' : ''}`}>
        <p className="category"><Link href="/" title="link" onClick={() => setMenuOpen(false)}>home</Link></p>
        <p className="category"><Link href="/overview" title="link" onClick={() => setMenuOpen(false)}>Company Overview</Link></p>
        <p className="category"><Link href="/solutions" title="link" onClick={() => setMenuOpen(false)}>Solutions</Link></p>
        <p className="category"><Link href="/leadership" title="link" onClick={() => setMenuOpen(false)}>Leadership</Link></p>
        <p className="category"><Link href="/contact" title="link" onClick={() => setMenuOpen(false)}>Contact Us</Link></p>
      </div>
    </>
  );
}