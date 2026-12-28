import { StudioFooter } from './studio/Shell';

/* Inner public pages share the studio footer (18 Dec 2026). */
export default function SiteFooter({ updated }: { updated?: string }) {
  return (
    <div className="c-root c-footband">
      <StudioFooter updated={updated} />
    </div>
  );
}
