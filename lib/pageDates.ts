/* The day the WORDS on each public page last changed (audit fix, 24 Dec 2026).
   One list feeds the visible "Updated …" line and the sitemap lastmod, so
   the two can never disagree. Taken from the git history of each page's
   text and the change notes in reports/daily-tasks/.

   Move a date ONLY when the words, numbers or prices on that page change.
   A design or code change (layout, styles, hidden code, form fields) does
   not move it. Blog posts are not here: their date is blog_posts.contentUpdatedAt. */

const PAGES: Record<string, string> = {
  '':                     '2026-12-21', // home description: "We fix" (task 6c)
  '/work':                '2026-12-18',
  '/services':            '2026-12-18',
  '/contact':             '2026-12-19', // "Moving from WooCommerce?" box
  '/start':               '2026-12-18', // "No sales calls" line removed
  '/free-audit':          '2026-12-21', // what we need, form privacy line (task 6c)
  '/tools':               '2026-12-21', // free audit = emailed report (task 6c)
  '/tools/cro-checklist': '2026-12-22', // all 50 points on the page
  '/tools/pagespeed':     '2026-12-18',
  '/privacy':             '2026-12-17', // same as the page's own "Last updated"
  '/terms':               '2026-12-21', // same as the page's own "Last updated"
  // Service pages: new big headings on 21 Dec (task 6c).
  '/services/new-shopify-store': '2026-12-29', // real builds table, how long, 3 questions
  '/services/fix-shopify-store': '2026-12-21',
  '/services/move-to-shopify':   '2026-12-31', // what moves table, House of Bling, 3 questions
  '/services/shopify-speed':     '2026-12-21',
  // Work stories: every story's words were last changed on 18 Dec, except:
  '/work/house-of-bling':        '2026-12-21', // the three product counts explained
}
const WORK_STORIES = '2026-12-18'

/** 'YYYY-MM-DD' for a page path, or undefined if we have no true date. */
export function pageDate(path: string): string | undefined {
  if (PAGES[path]) return PAGES[path]
  if (path.startsWith('/work/')) return WORK_STORIES
  return undefined
}

/** The calendar day (India time, where the site is written) of a moment. */
export function dayOf(d: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d)
}

/** '2026-12-24' → '24 December 2026' */
export function longDay(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number)
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December']
  return `${d} ${months[m - 1]} ${y}`
}

/** A post's words date: its last word change, never before it went live. */
export function postDay(p: { contentUpdatedAt: Date; publishedAt: Date | null; createdAt: Date }): string {
  const live = p.publishedAt ?? p.createdAt
  return dayOf(p.contentUpdatedAt > live ? p.contentUpdatedAt : live)
}
