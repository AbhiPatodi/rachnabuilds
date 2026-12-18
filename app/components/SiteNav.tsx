import { StudioNav } from './studio/StudioNav';

/* Inner public pages: the studio header on a green band (18 Dec 2026).
   The band also switches the page to the studio colours and fonts
   (see .c-navband rules in studio.css). */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function SiteNav(_props: { whatsappNumber?: string } = {}) {
  return (
    <div className="c-root c-navband" id="siteNav">
      <StudioNav />
    </div>
  );
}
