// One word for how a visitor reached the site: google, chatgpt, instagram…
// No personal details. Used by FoundVia (browser) and by the form routes.
export const VIA_COOKIE = 'rb_via';
const WORDS = ['google', 'bing', 'chatgpt', 'gemini', 'perplexity', 'copilot', 'instagram', 'facebook', 'linkedin', 'upwork', 'other', 'direct'] as const;
export type Via = (typeof WORDS)[number];

// Order matters: gemini.google.com and copilot.microsoft.com come before their parents.
const HOSTS: Array<[RegExp, Via]> = [
  [/(^|\.)(chatgpt\.com|chat\.openai\.com)$/, 'chatgpt'],
  [/(^|\.)(gemini|bard)\.google\.com$/, 'gemini'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/(^|\.)copilot\.(microsoft\.com|com|cloud\.microsoft)$/, 'copilot'],
  [/^(mail|docs|drive|calendar|meet|sites|classroom)\.google\./, 'other'],
  [/(^|\.)google\.[a-z]{2,3}(\.[a-z]{2})?$|^com\.google\.android\.googlequicksearchbox$/, 'google'],
  [/(^|\.)bing\.com$/, 'bing'],
  [/(^|\.)instagram\.com$|^com\.instagram\.android$/, 'instagram'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$|^com\.facebook\.katana$/, 'facebook'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$|^com\.linkedin\.android$/, 'linkedin'],
  [/(^|\.)upwork\.com$/, 'upwork'],
];
const ALIAS: Record<string, Via> = { ig: 'instagram', fb: 'facebook', openai: 'chatgpt' };

function word(v: string): Via | null {
  const s = v.trim().toLowerCase();
  if (s === 'direct' || s === 'other') return null;
  return (WORDS as readonly string[]).includes(s) ? (s as Via) : ALIAS[s] ?? HOSTS.find(([re]) => re.test(s))?.[1] ?? null;
}

/** A label in the link (utm_source) wins over the page they came from. */
export function foundVia(referrer: string, search: string, ownHost: string): Via {
  const tag = new URLSearchParams(search).get('utm_source');
  if (tag?.trim()) return word(tag) ?? 'other';
  if (!referrer) return 'direct';
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    const bare = (h: string) => h.replace(/^www\./, '');
    if (!host || bare(host) === bare(ownHost)) return 'direct';
    return word(host) ?? 'other';
  } catch {
    return 'direct';
  }
}

/** The saved word, or null. Anyone can edit a cookie, so only known words are accepted. */
export function savedVia(req: { cookies: { get(name: string): { value: string } | undefined } }): Via | null {
  const v = req.cookies.get(VIA_COOKIE)?.value;
  return v && (WORDS as readonly string[]).includes(v) ? (v as Via) : null;
}
