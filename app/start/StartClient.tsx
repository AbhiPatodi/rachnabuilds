'use client';

import { useState } from 'react';
import { HEARD_FROM, HEARD_FROM_LABEL } from '@/lib/heardFrom';
import UpdatedLine from '../components/UpdatedLine';
import Link from 'next/link';

// The 4 services on the site. `value` keeps the portal's existing project
// types (lib/portal-config); `service` is the name the visitor picked.
const CLIENT_TYPES = [
  { key: 'new',   value: 'new_build',             service: 'New Shopify store',              label: 'New Shopify store',  desc: 'A store built around your products' },
  { key: 'fix',   value: 'existing_optimisation', service: 'Fix a store that does not sell', label: 'Fix my store',       desc: 'It gets visits but not enough orders' },
  { key: 'move',  value: 'migration',             service: 'Move to Shopify',                label: 'Move to Shopify',    desc: 'From another platform, without losing products or links' },
  { key: 'speed', value: 'existing_optimisation', service: 'Speed work',                     label: 'Speed work',         desc: 'A faster store on phones' },
];

const okPhone = (v: string) => /^[+\d][\d\s().-]*$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15;

const MOVE_FROM = ['WooCommerce', 'WordPress', 'Wix', 'Squarespace', 'Etsy', 'Something else'];

export default function StartClient({ updated }: { updated?: string }) {
  const [step, setStep] = useState<'form' | 'done'>('form');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    website: '',
    clientType: '',
    choice: '',
    moveFrom: '',
    message: '',
    heardFrom: '',
  });

  function set(key: string, val: string) {
    setForm(f => ({ ...f, [key]: val }));
  }

  function choose(key: string) {
    const t = CLIENT_TYPES.find(c => c.key === key)!;
    setForm(f => ({ ...f, choice: key, clientType: t.value, moveFrom: key === 'move' ? f.moveFrom : '' }));
  }

  const picked = CLIENT_TYPES.find(c => c.key === form.choice);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.choice) {
      setError('Please fill in your name, email, and what you need.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please check your email address.');
      return;
    }
    if (!okPhone(form.phone)) {
      setError('Please add a phone or WhatsApp number, with the country code.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name, email: form.email, phone: form.phone, businessName: form.businessName, website: form.website,
          clientType: form.clientType,
          heardFrom: form.heardFrom,
          platform: 'shopify',
          message: [
            picked ? `Service: ${picked.service}` : '',
            form.moveFrom ? `Moving from: ${form.moveFrom}` : '',
            form.message.trim(),
          ].filter(Boolean).join('\n'),
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Something went wrong.'); return; }
      setStep('done');
    } catch {
      setError('Could not submit. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <style>{`
        .start-wrap { min-height: 100vh; background: var(--bg); color: var(--text); font-family: var(--body, 'Inter', sans-serif); }
        .start-nav { display: flex; align-items: center; justify-content: space-between; padding: 20px 40px; border-bottom: 1px solid var(--border); }
        .start-logo { font-weight: 800; font-size: 18px; color: var(--accent); text-decoration: none; letter-spacing: -.02em; }
        .start-nav-back { font-size: 13px; color: var(--text-muted); text-decoration: none; }
        .start-nav-back:hover { color: var(--accent); }
        .start-body { max-width: 640px; margin: 0 auto; padding: 60px 24px 80px; }
        .start-eyebrow { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--accent); margin-bottom: 14px; }
        .start-title { font-size: 36px; font-weight: 800; line-height: 1.15; color: var(--text); margin-bottom: 12px; letter-spacing: -.03em; }
        .start-sub { font-size: 15px; color: var(--text-muted); line-height: 1.65; margin-bottom: 44px; }
        .start-label { display: block; font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--text-secondary); margin-bottom: 8px; }
        .start-input { width: 100%; background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 10px; padding: 12px 16px; font-size: 14px; color: var(--text); outline: none; box-sizing: border-box; transition: border-color .15s; }
        .start-input:focus { border-color: var(--accent); }
        .start-input::placeholder { color: var(--text-muted); }
        .start-row { margin-bottom: 22px; }
        .start-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 22px; }
        @media (max-width: 500px) { .start-row-2 { grid-template-columns: 1fr; } }
        .start-type-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 22px; }
        @media (max-width: 500px) { .start-type-grid { grid-template-columns: 1fr; } }
        .start-type-btn { background: var(--bg-elevated); border: 1.5px solid var(--border); border-radius: 10px; padding: 14px 16px; text-align: left; cursor: pointer; transition: all .15s; }
        .start-type-btn:hover { border-color: var(--accent-glow); }
        .start-type-btn.selected { border-color: var(--accent); background: var(--accent-dim); }
        .start-type-name { font-size: 13px; font-weight: 700; color: var(--text); margin-bottom: 3px; }
        .start-type-desc { font-size: 12px; color: var(--text-muted); }
        .start-platform-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }
        .start-platform-btn { background: var(--bg-elevated); border: 1.5px solid var(--border); border-radius: 8px; padding: 8px 16px; font-size: 12px; font-weight: 600; color: var(--text-secondary); cursor: pointer; transition: all .15s; }
        .start-platform-btn:hover { border-color: var(--accent-glow); color: var(--text); }
        .start-platform-btn.selected { border-color: var(--accent); background: var(--accent-dim); color: var(--accent); }
        .start-textarea { resize: vertical; min-height: 100px; }
        .start-error { background: rgba(255,107,107,0.1); border: 1px solid rgba(255,107,107,0.25); border-radius: 8px; padding: 12px 16px; font-size: 13px; color: #FF6B6B; margin-bottom: 20px; }
        .start-submit { width: 100%; padding: 15px; background: var(--accent); color: var(--bg); border: none; border-radius: 10px; font-size: 15px; font-weight: 800; cursor: pointer; letter-spacing: -.01em; transition: opacity .15s; }
        .start-submit:hover:not(:disabled) { opacity: .88; }
        .start-submit:disabled { opacity: .5; cursor: not-allowed; }
        .start-note { font-size: 12px; color: var(--text-muted); text-align: center; margin-top: 16px; }
        /* Done state */
        .start-done { text-align: center; padding: 80px 24px; }
        .start-done-icon { font-size: 56px; margin-bottom: 24px; }
        .start-done-title { font-size: 28px; font-weight: 800; color: var(--accent); margin-bottom: 12px; letter-spacing: -.02em; }
        .start-done-sub { font-size: 15px; color: var(--text-muted); line-height: 1.65; max-width: 440px; margin: 0 auto 32px; }
        .start-done-btn { display: inline-block; padding: 12px 28px; border-radius: 8px; border: 1.5px solid var(--border-hover); color: var(--accent); font-size: 13px; font-weight: 700; text-decoration: none; }
      `}</style>

      <div className="start-wrap">
        <div className="c-root c-navband">
          <header className="c-top">
            <Link href="/" aria-label="Rachna Builds home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/branding/rachna-builds-wordmark-white.svg" alt="Rachna Builds" className="c-logo" />
            </Link>
            <Link href="/" className="c-back">← Back to site</Link>
          </header>
        </div>

        <div className="start-body">
          {step === 'done' ? (
            <div className="start-done">
              <div className="start-done-icon">✅</div>
              <div className="start-done-title">Brief received!</div>
              <div className="start-done-sub">
                Thanks for reaching out. Rachna will review your brief and get back to you within 24 hours with next steps and your client portal access.
              </div>
              <Link href="/" className="start-done-btn">← Back to rachnabuilds.com</Link>
            </div>
          ) : (
            <>
              <div className="start-eyebrow">Get Started</div>
              <h1 className="start-title">Tell me about your project</h1>
              <p className="start-sub">
                Fill in the brief below. I&apos;ll review it and send you portal access within 24 hours.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                {/* Name + Email */}
                <div className="start-row-2">
                  <div>
                    <label className="start-label" htmlFor="start-name">Your Name *</label>
                    <input id="start-name" name="name" autoComplete="name" className="start-input" placeholder="Priya Sharma" value={form.name} onChange={e => set('name', e.target.value)} />
                  </div>
                  <div>
                    <label className="start-label" htmlFor="start-email">Email *</label>
                    <input id="start-email" name="email" autoComplete="email" className="start-input" type="email" placeholder="priya@brand.com" value={form.email} onChange={e => set('email', e.target.value)} />
                  </div>
                </div>

                {/* Phone + Business */}
                <div className="start-row-2">
                  <div>
                    <label className="start-label" htmlFor="start-phone">Phone / WhatsApp *</label>
                    <input id="start-phone" name="phone" type="tel" autoComplete="tel" className="start-input" placeholder="With country code, e.g. +1 555 123 4567" required value={form.phone} onChange={e => set('phone', e.target.value)} />
                  </div>
                  <div>
                    <label className="start-label" htmlFor="start-business">Business / Brand Name</label>
                    <input id="start-business" name="businessName" autoComplete="organization" className="start-input" placeholder="Sage & Veda" value={form.businessName} onChange={e => set('businessName', e.target.value)} />
                  </div>
                </div>

                {/* Website */}
                <div className="start-row">
                  <label className="start-label" htmlFor="start-website">Current Website (if any)</label>
                  <input id="start-website" name="website" autoComplete="url" className="start-input" placeholder="https://yourbrand.com" value={form.website} onChange={e => set('website', e.target.value)} />
                </div>

                {/* What do you need */}
                <div className="start-row">
                  <span className="start-label" id="start-need-label">What do you need? *</span>
                  <div className="start-type-grid" role="group" aria-labelledby="start-need-label">
                    {CLIENT_TYPES.map(t => (
                      <button
                        key={t.key}
                        type="button"
                        aria-pressed={form.choice === t.key}
                        className={`start-type-btn${form.choice === t.key ? ' selected' : ''}`}
                        onClick={() => choose(t.key)}
                      >
                        <div className="start-type-name">{t.label}</div>
                        <div className="start-type-desc">{t.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Where they are moving from */}
                {form.choice === 'move' && (
                  <div className="start-row">
                    <span className="start-label" id="start-platform-label">Moving from</span>
                    <div className="start-platform-grid" role="group" aria-labelledby="start-platform-label">
                      {MOVE_FROM.map(p => (
                        <button
                          key={p}
                          type="button"
                          aria-pressed={form.moveFrom === p}
                          className={`start-platform-btn${form.moveFrom === p ? ' selected' : ''}`}
                          onClick={() => set('moveFrom', p)}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Message */}
                <div className="start-row">
                  <label className="start-label" htmlFor="start-message">Anything else? (optional)</label>
                  <textarea
                    id="start-message"
                    name="message"
                    className="start-input start-textarea"
                    placeholder="Tell me about your brand, goals, timeline, or budget range..."
                    value={form.message}
                    onChange={e => set('message', e.target.value)}
                  />
                </div>

                <div className="start-row">
                  <label className="start-label" htmlFor="start-heard">{HEARD_FROM_LABEL}</label>
                  <select
                    id="start-heard"
                    name="heardFrom"
                    className="start-input"
                    value={form.heardFrom}
                    onChange={e => set('heardFrom', e.target.value)}
                  >
                    <option value="">Choose one (optional)</option>
                    {HEARD_FROM.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                {error && <div className="start-error">{error}</div>}

                <button type="submit" className="start-submit" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send My Brief →'}
                </button>
                <p className="start-note">No spam. Just a focused conversation about your project.</p>
                <UpdatedLine date={updated} className="start-note" />
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}
