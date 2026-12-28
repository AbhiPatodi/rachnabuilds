import type { Metadata } from 'next';
import Link from 'next/link';
import './tools.css';
import SiteNav from '@/app/components/SiteNav';
import SiteFooter from '@/app/components/SiteFooter';
import { pageDate } from '@/lib/pageDates';

export const metadata: Metadata = {
  title: 'Free E-Commerce Tools | Rachna Builds',
  description: 'Free tools for Shopify and WordPress store owners — speed checker, CRO checklist, and personal store audit.',
  alternates: {
    canonical: 'https://rachnabuilds.com/tools',
  },
  openGraph: {
    title: 'Free E-Commerce Tools — Rachna Builds',
    description: 'Free Shopify & WordPress tools — speed checker, CRO checklist, and personal store audit.',
    url: 'https://rachnabuilds.com/tools',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Free E-Commerce Tools — Rachna Builds' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free E-Commerce Tools — Rachna Builds',
    description: 'Free Shopify & WordPress tools — speed checker, CRO checklist, and personal store audit.',
    images: ['/og-image.png'],
  },
};

export default function ToolsPage() {
  return (
    <>
      <SiteNav />
    <div className="tool-page">
      <div style={{ height: 72 }} />

      <div className="tool-hero">
        <div className="tool-tag">Free</div>
        <h1 className="tool-h1">Free E-Commerce Tools</h1>
        <p className="tool-sub">
          Everything you need to diagnose and improve your Shopify or WordPress store&apos;s performance.<br />
          Built by an e-commerce consultant who uses these daily.
        </p>
      </div>

      <div className="tools-grid">
        <Link href="/free-audit" className="tools-card">
          <div className="tools-card-icon">🔍</div>
          <div className="tools-card-badge">Most Popular</div>
          <h2>Free Store Audit</h2>
          <p>
            Send your Shopify or WordPress store link and we email you a free report naming
            your own products and pages, with the fixes in order. No obligation.
          </p>
          <ul className="tools-card-list">
            <li>✓ Checked the way a shopper sees it, on a phone</li>
            <li>✓ Speed + conversion analysis</li>
            <li>✓ Prioritised action list</li>
            <li>✓ Emailed to you, usually within a day</li>
          </ul>
          <div className="tools-card-cta">Request Free Audit →</div>
        </Link>

<Link href="/tools/cro-checklist" className="tools-card">
          <div className="tools-card-icon">📋</div>
          <h2>CRO Checklist</h2>
          <p>
            The exact 50-point checklist used on every client audit. Covers homepage,
            product pages, checkout, navigation, and trust signals.
          </p>
          <ul className="tools-card-list">
            <li>✓ 50 actionable checkpoints</li>
            <li>✓ 5 categories covered</li>
            <li>✓ Interactive — track your score</li>
            <li>✓ Free: enter your email and we send you the checklist</li>
          </ul>
          <div className="tools-card-cta">Get Free Checklist →</div>
        </Link>

<Link href="/tools/pagespeed" className="tools-card tools-card-wide">
          <div className="tools-card-icon">⚡</div>
          <h2>Store Speed Check</h2>
          <p>
            Check how fast your store loads on a phone, using Google&apos;s PageSpeed test,
            and see what slows it down.
          </p>
          <div className="tools-card-cta" style={{ marginTop: 14 }}>Check My Store Speed →</div>
        </Link>
      </div>

      <div className="tools-reading">
        <h2>Free guides</h2>
        <ul>
          <li><Link href="/blog/shopify-apps-stop-working-march-2027">Will your Shopify apps stop working on 1 March 2027?</Link></li>
          <li><Link href="/blog/shopify-traffic-but-no-sales">Shopify store getting traffic but no sales? Check this</Link></li>
          <li><Link href="/free-audit">Check your own store in 15 minutes</Link></li>
        </ul>
      </div>

      <div className="tools-footer-cta">
        <h2>Want us to check your store for you?</h2>
        <p>Send us your store link and we email you a free report, with the fixes in order.</p>
        <Link href="/free-audit" className="tool-cta-btn">Get Free Audit →</Link>
      </div>
    </div>
      <SiteFooter updated={pageDate('/tools')} />
    </>
  );
}
