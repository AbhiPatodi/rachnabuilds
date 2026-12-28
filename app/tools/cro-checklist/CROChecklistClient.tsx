'use client';

import { useEffect, useState } from 'react';
import { HEARD_FROM, HEARD_FROM_LABEL } from '@/lib/heardFrom';
import Link from 'next/link';
import '../tools.css';
import { CHECKLIST } from '@/lib/croChecklist';

export default function CROChecklistClient() {
  const [unlocked, setUnlocked] = useState(false);
  const [sentTo, setSentTo] = useState('');
  const [linkError, setLinkError] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', storeUrl: '', heardFrom: '' });

  // Unlock only from the emailed link (?lead=&access=) or a cookie it set.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const lead = params.get('lead');
    const access = params.get('access');
    if (lead && access) {
      fetch(`/api/tools/cro-checklist?lead=${encodeURIComponent(lead)}&access=${encodeURIComponent(access)}`)
        .then(r => {
          if (r.ok) setUnlocked(true); else setLinkError(true);
          window.history.replaceState(null, '', window.location.pathname);
        })
        .catch(() => setLinkError(true));
      return;
    }
    if (document.cookie.split('; ').some(c => c === 'checklist_access=1')) setUnlocked(true);
  }, []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggle = (item: string) => {
    setChecked(prev => {
      const next = new Set(prev);
      next.has(item) ? next.delete(item) : next.add(item);
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/tools/cro-checklist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Something went wrong'); return; }
      setSentTo(form.email.trim());
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const totalItems = CHECKLIST.reduce((s, c) => s + c.items.length, 0);
  const score = unlocked ? Math.round((checked.size / totalItems) * 100) : 0;

  return (
    <div className="tool-page">
      <div style={{ height: 72 }} />

      <div className="tool-hero">
        <div className="tool-tag">Free · No sign-up needed to read it</div>
        <h1 className="tool-h1">50-Point Shopify<br />CRO Checklist</h1>
        <p className="tool-sub">
          The exact checklist we run through on every client store audit.<br />
          Covers homepage, product pages, checkout, UX, and trust signals.
        </p>
      </div>

      {/* All 50 points as plain text, in the first HTML (no sign-up needed) */}
      {!unlocked && (
        <div className="checklist-static">
          {CHECKLIST.map(section => (
            <section key={section.heading} className="checklist-section">
              <h2 className="checklist-section-title">{section.heading}</h2>
              <ul className="checklist-static-list">
                {section.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      )}

      {/* Email gate */}
      {!unlocked && sentTo && (
        <div className="checklist-gate">
          <h2>Check your inbox 📬</h2>
          <p>We&apos;ve emailed your link to the interactive checklist to <strong>{sentTo}</strong>. Open the link in that email for the interactive version with a score.</p>
          <p className="tool-privacy">Nothing there in 5 minutes? Check spam or Promotions, or <button type="button" onClick={() => setSentTo('')} style={{ background: 'none', border: 0, padding: 0, color: 'inherit', textDecoration: 'underline', cursor: 'pointer', font: 'inherit' }}>try a different email</button>.</p>
        </div>
      )}

      {!unlocked && !sentTo && (
        <div className="checklist-gate">
          <h2>Want to score your own store?</h2>
          <p>Enter your email and we send you a link to the interactive checklist. Tick each point and see your score out of 50.</p>
          {linkError && <p className="tool-error">That link has expired or isn&apos;t valid. Enter your email to get a fresh one.</p>}
          <form className="checklist-gate-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your name (optional)"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            />
            <input
              type="email"
              placeholder="your@email.com *"
              required
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            />
            <input
              type="text"
              inputMode="url"
              placeholder="Your store link (optional), e.g. yourstore.com"
              value={form.storeUrl}
              onChange={e => setForm(f => ({ ...f, storeUrl: e.target.value }))}
            />
            <label className="checklist-gate-label" htmlFor="checklist-heard">{HEARD_FROM_LABEL}</label>
            <select
              id="checklist-heard"
              value={form.heardFrom}
              onChange={e => setForm(f => ({ ...f, heardFrom: e.target.value }))}
            >
              <option value="">Choose one (optional)</option>
              {HEARD_FROM.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            {error && <p className="tool-error">{error}</p>}
            <button type="submit" className="tool-submit-btn" disabled={loading}>
              {loading ? 'Sending…' : 'Email Me the Link →'}
            </button>
          </form>
          <p className="tool-privacy">No spam. Unsubscribe any time.</p>
        </div>
      )}

      {/* Full checklist */}
      {unlocked && (
        <>
          {/* Progress */}
          <div className="checklist-progress-wrap">
            <div className="checklist-progress-bar">
              <div className="checklist-progress-fill" style={{ width: `${score}%` }} />
            </div>
            <div className="checklist-progress-label">
              <span>{checked.size} / {totalItems} completed</span>
              <span className="checklist-score">{score}% score</span>
            </div>
          </div>

          {score < 70 && (
            <div className="checklist-nudge">
              ⚠️ Your store is likely leaving conversions on the table. <Link href="/free-audit">Get a free audit →</Link>
            </div>
          )}
          {score >= 70 && score < 90 && (
            <div className="checklist-nudge good">
              👍 Good foundation! A few optimisations could push you to the next level.
            </div>
          )}
          {score >= 90 && (
            <div className="checklist-nudge great">
              🎉 Excellent store! You've nailed the fundamentals.
            </div>
          )}

          {CHECKLIST.map(section => (
            <div key={section.category} className="checklist-section">
              <h2 className="checklist-section-title">{section.category}</h2>
              {section.items.map(item => (
                <label key={item} className={`checklist-item${checked.has(item) ? ' checked' : ''}`}>
                  <input
                    type="checkbox"
                    checked={checked.has(item)}
                    onChange={() => toggle(item)}
                  />
                  <span className="checklist-item-text">{item}</span>
                </label>
              ))}
            </div>
          ))}

          <div className="speed-cta" style={{ marginTop: 40 }}>
            <h3>Score below 90%? Let's fix it.</h3>
            <p>Send your store link and we email you a free report naming your own products and pages, with the fixes in order. No obligation.</p>
            <Link href="/free-audit" className="tool-cta-btn">Get My Free Store Audit →</Link>
          </div>
        </>
      )}

      <div style={{ textAlign: 'center', padding: '24px 0 64px' }}>
        <Link href="/tools" style={{ color: 'var(--text-muted)', fontSize: 14 }}>← Back to Free Tools</Link>
      </div>
    </div>
  );
}
