'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { HEARD_FROM, HEARD_FROM_LABEL } from '@/lib/heardFrom';
import Link from 'next/link';
import '../tools/tools.css';


const REVENUE_OPTIONS = [
  'Just starting out (< $1K/mo)',
  '$1K – $5K / month',
  '$5K – $20K / month',
  '$20K – $50K / month',
  '$50K+ / month',
];

export default function FreeAuditClient({ children }: { children?: ReactNode }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', storeUrl: '', revenue: '', heardFrom: '' });
  // Prefill from the exit-intent popup (?email=)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = q.get('name');
    if (n && n.trim()) setForm((f) => ({ ...f, name: n.trim().slice(0, 120) }));
    const e = q.get('email');
    if (e && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) setForm((f) => ({ ...f, email: e.slice(0, 200) }));
  }, []);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/free-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Something went wrong'); return; }
      setDone(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tool-page">
      {/* Nav spacer */}
      <div style={{ height: 72 }} />

      <div className="tool-hero">
        <div className="tool-tag">Free · No Obligation</div>
        <h1 className="tool-h1">Free Shopify<br />Conversion Audit</h1>
        <p className="tool-sub">
          Getting traffic but not enough sales? We run a full conversion audit of your store —
          the way a real shopper experiences it, on a phone, from first visit to checkout —
          and email you a free report naming your actual products and pages, usually within a day.<br />
          No obligation. Just what&apos;s costing you sales.
        </p>
      </div>

      {/* Benefits */}
      <div className="audit-benefits">
        <div className="audit-benefit">
          <div className="audit-benefit-icon">🔍</div>
          <div className="audit-benefit-title">Your Store, Not a Template</div>
          <div className="audit-benefit-desc">Every finding names your real products and pages — never a generic checklist.</div>
        </div>
        <div className="audit-benefit">
          <div className="audit-benefit-icon">📋</div>
          <div className="audit-benefit-title">Specific Action Items</div>
          <div className="audit-benefit-desc">Prioritised list of exactly what to fix and why, based on your store.</div>
        </div>
        <div className="audit-benefit">
          <div className="audit-benefit-icon">⚡</div>
          <div className="audit-benefit-title">Speed + Conversion Check</div>
          <div className="audit-benefit-desc">PageSpeed score, CRO gaps, mobile UX issues — the full picture.</div>
        </div>
      </div>

      {/* Form or thank you */}
      <div className="tool-form-wrap">
        {done ? (
          <div className="audit-thankyou">
            <div className="audit-thankyou-icon">🔍</div>
            <h2>Your audit is running!</h2>
            <p>
              We're going through your store right now — the way a real shopper does, on a phone,
              from first visit to checkout. Your report link will be emailed to{' '}
              <strong>{form.email}</strong>, usually <strong>within a day</strong>.
            </p>
            <p style={{ marginTop: 12, fontSize: 14, opacity: 0.7 }}>
              While you wait — check your store's speed score:
            </p>
            <Link href="/tools/pagespeed" className="tool-cta-btn" style={{ marginTop: 12, display: 'inline-block' }}>
              Check My Store Speed →
            </Link>
          </div>
        ) : (
          <form className="audit-form" onSubmit={handleSubmit}>
            <h2 className="audit-form-title">Request Your Free Audit</h2>
            <p className="audit-form-sub">Takes 2 minutes. No login or store access needed.</p>

            <div className="tool-field-row">
              <div className="tool-field">
                <label htmlFor="audit-name">Your Name *</label>
                <input id="audit-name" name="name" autoComplete="name" type="text" placeholder="Jane Smith" required value={form.name} onChange={e => set('name', e.target.value)} />
              </div>
              <div className="tool-field">
                <label htmlFor="audit-email">Email Address *</label>
                <input id="audit-email" name="email" autoComplete="email" type="email" placeholder="jane@yourstore.com" required value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
            </div>

            <div className="tool-field">
              <label htmlFor="audit-phone">Phone / WhatsApp *</label>
              <input id="audit-phone" name="phone" autoComplete="tel" type="tel" placeholder="With country code, e.g. +1 555 123 4567" required value={form.phone} onChange={e => set('phone', e.target.value)} />
            </div>

            <div className="tool-field">
              <label htmlFor="audit-store">Store URL *</label>
              <input id="audit-store" name="storeUrl" autoComplete="url" type="text" inputMode="url" autoCapitalize="none" spellCheck={false} placeholder="yourstore.com" required value={form.storeUrl} onChange={e => set('storeUrl', e.target.value)} />
            </div>

            <div className="tool-field">
              <label htmlFor="audit-revenue">Monthly Revenue</label>
              <select id="audit-revenue" name="revenue" value={form.revenue} onChange={e => set('revenue', e.target.value)}>
                <option value="">Select range (optional)</option>
                {REVENUE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            <div className="tool-field">
              <label htmlFor="audit-heard">{HEARD_FROM_LABEL}</label>
              <select id="audit-heard" name="heardFrom" value={form.heardFrom} onChange={e => set('heardFrom', e.target.value)}>
                <option value="">Choose one (optional)</option>
                {HEARD_FROM.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            {error && <p className="tool-error">{error}</p>}

            <button type="submit" className="tool-submit-btn" disabled={loading}>
              {loading ? 'Submitting…' : 'Request My Free Audit →'}
            </button>

            <p className="tool-privacy">
              No spam. We use your details to send your audit and, as our <a href="/privacy">privacy policy</a> explains, to measure which of our ads and pages work.
            </p>
          </form>
        )}
      </div>

      {/* Social proof */}
      <div className="audit-proof">
        <p className="audit-proof-label">Trusted by store owners across</p>
        <div className="audit-proof-countries">🇮🇳 India &nbsp;·&nbsp; 🇬🇧 UK &nbsp;·&nbsp; 🇫🇷 France &nbsp;·&nbsp; 🇺🇸 USA &nbsp;·&nbsp; 🇦🇺 Australia</div>
      </div>

      {children}

      <div style={{ textAlign: 'center', padding: '24px 0 64px' }}>
        <Link href="/tools" style={{ color: 'var(--text-muted)', fontSize: 14 }}>← Back to Free Tools</Link>
      </div>
    </div>
  );
}
