// "How did you hear about us?" on the public forms (audit fix, 24 Dec 2026).
// What the person tells us, in their words. Separate from foundVia, which
// is worked out from the page they came from.
export const HEARD_FROM = [
  'Google search',
  'ChatGPT or another AI assistant',
  'Instagram',
  'LinkedIn',
  'Upwork',
  'A friend or a client',
  'Other',
] as const;

export const HEARD_FROM_LABEL = 'How did you hear about us?';

/** Only one of the listed choices is saved; anything else becomes null. */
export function heardFromValue(v: unknown): string | null {
  return typeof v === 'string' && (HEARD_FROM as readonly string[]).includes(v) ? v : null;
}
