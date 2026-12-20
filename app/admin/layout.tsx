import type { Metadata } from 'next';
import './admin.css';
import Link from 'next/link';
import LogoutButton from './LogoutButton';
import AdminNav from './AdminNav';
import AdminMobileNav from './AdminMobileNav';
import { PushSubscribeButton } from '@/app/components/PushSubscribeButton';
import { ThemeToggle } from '@/app/components/ThemeToggle';
import { currentSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// Private page: never in search results.
export const metadata: Metadata = { robots: { index: false, follow: false } };

const LogoSVG = () => (
  <svg viewBox="0 0 64 72" fill="none" width="28" height="32">
    <rect width="11" height="72" fill="currentColor"/>
    <rect width="42" height="11" fill="currentColor"/>
    <path d="M42 0Q64 0 64 16Q64 32 42 32" stroke="currentColor" strokeWidth="11" fill="none"/>
    <rect y="27" width="38" height="11" fill="currentColor"/>
    <path d="M36 38L64 72" stroke="currentColor" strokeWidth="11" strokeLinecap="square"/>
  </svg>
);

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Reps get a one-item nav (their leads); everyone else the full admin.
  const session = await currentSession();
  const rep = session?.role === 'rep';
  return (
    <div className="admin-layout">
      {/* Desktop sidebar — hidden on mobile via CSS */}
      <aside className="admin-sidebar">
        <Link href={rep ? '/admin/funnel-leads' : '/admin/dashboard'} className="admin-sidebar-logo">
          <span className="admin-sidebar-logo-mark">
            <LogoSVG />
          </span>
          <div className="admin-sidebar-logo-text">
            <span className="brand">Rachna Builds</span>
            <span className="panel">{session?.kind === 'member' ? session.name : 'Admin Panel'}</span>
          </div>
        </Link>

        <AdminNav rep={rep} />

        <div className="admin-sidebar-footer">
          <div style={{ padding: '0 0 8px 0' }}>
            <PushSubscribeButton />
          </div>
          <div style={{ padding: '0 0 8px 0' }}>
            <ThemeToggle className="admin-theme-toggle" />
          </div>
          <LogoutButton />
        </div>
      </aside>

      <main className="admin-main">
        {/* Mobile-only controls — the sidebar (which holds these on desktop) is
            display:none under 768px, so lead alerts were unreachable on phones. */}
        <div className="admin-mobile-actions">
          <div className="ama-push">
            <PushSubscribeButton />
          </div>
          <ThemeToggle className="admin-theme-toggle" />
          <LogoutButton />
        </div>
        {children}
      </main>

      {/* Mobile bottom nav — rendered outside aside so display:none on aside doesn't suppress it */}
      <AdminMobileNav rep={rep} />
    </div>
  );
}
