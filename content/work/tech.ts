/* Third parties we can name on a case page, with a logo when one exists
   in public/logos (Simple Icons, CC0). Items without a logo render as a
   text pill. Only ids that the scanner found, or that the work data lists,
   are ever shown. */
export type Tech = { name: string; logo?: string; png?: boolean; pay?: boolean; color?: string; group: "platform" | "app" | "marketing" | "payments" | "stack" };

export const tech: Record<string, Tech> = {
  shopify: { name: "Shopify", logo: "shopify", color: "#7AB55C", group: "platform" },
  liquid: { name: "Liquid", group: "stack" },
  nextjs: { name: "Next.js", logo: "nextdotjs", color: "#000000", group: "platform" },
  react: { name: "React", logo: "react", color: "#61DAFB", group: "stack" },
  typescript: { name: "TypeScript", logo: "typescript", color: "#3178C6", group: "stack" },
  tailwindcss: { name: "Tailwind CSS", logo: "tailwindcss", color: "#06B6D4", group: "stack" },
  flutter: { name: "Flutter", logo: "flutter", color: "#02569B", group: "stack" },
  hono: { name: "Hono", logo: "hono", color: "#E36002", group: "stack" },
  postgresql: { name: "Postgres", logo: "postgresql", color: "#4169E1", group: "stack" },
  supabase: { name: "Supabase", logo: "supabase", color: "#3FCF8E", group: "stack" },
  firebase: { name: "Firebase", logo: "firebase", color: "#DD2C00", group: "stack" },
  turso: { name: "Turso", logo: "turso", png: true, group: "stack" },
  drizzle: { name: "Drizzle", logo: "drizzle", png: true, group: "stack" },
  vercel: { name: "Vercel", logo: "vercel", color: "#000000", group: "platform" },
  sanity: { name: "Sanity", logo: "sanity", color: "#F03E2F", group: "platform" },
  webflow: { name: "Webflow", logo: "webflow", color: "#146EF5", group: "platform" },
  wordpress: { name: "WordPress", logo: "wordpress", color: "#21759B", group: "platform" },
  woocommerce: { name: "WooCommerce", logo: "woocommerce", color: "#96588A", group: "platform" },
  framer: { name: "Framer", logo: "framer", color: "#0055FF", group: "platform" },
  apple: { name: "App Store", logo: "apple", color: "#000000", group: "platform" },
  android: { name: "Google Play", logo: "android", color: "#34A853", group: "platform" },
  figma: { name: "Figma", logo: "figma", color: "#F24E1E", group: "stack" },
  vartaly: { name: "Vartaly", logo: "vartaly", png: true, group: "platform" },
  n8n: { name: "n8n", logo: "n8n", color: "#EA4B71", group: "platform" },
  googlesheets: { name: "Google Sheets", logo: "googlesheets", color: "#34A853", group: "app" },
  googledrive: { name: "Google Drive", logo: "googledrive", color: "#4285F4", group: "app" },
  klaviyo: { name: "Klaviyo", logo: "klaviyo", png: true, group: "marketing" },
  mailchimp: { name: "Mailchimp", logo: "mailchimp", color: "#FFE01B", group: "marketing" },
  omnisend: { name: "Omnisend", logo: "omnisend", png: true, group: "marketing" },
  attentive: { name: "Attentive", logo: "attentive", png: true, group: "marketing" },
  privy: { name: "Privy", logo: "privy", png: true, group: "marketing" },
  meta: { name: "Meta Pixel", logo: "meta", color: "#0467DF", group: "marketing" },
  googleanalytics: { name: "Google Analytics", logo: "googleanalytics", color: "#E37400", group: "marketing" },
  googletagmanager: { name: "Tag Manager", logo: "googletagmanager", color: "#246FDB", group: "marketing" },
  tiktok: { name: "TikTok Pixel", logo: "tiktok", color: "#000000", group: "marketing" },
  pinterest: { name: "Pinterest Tag", logo: "pinterest", color: "#BD081C", group: "marketing" },
  snapchat: { name: "Snap Pixel", logo: "snapchat", color: "#FFFC00", group: "marketing" },
  hotjar: { name: "Hotjar", logo: "hotjar", color: "#FF3C00", group: "marketing" },
  microsoftclarity: { name: "Clarity", logo: "microsoftclarity", png: true, group: "marketing" },
  judgeme: { name: "Judge.me", logo: "judgeme", png: true, group: "app" },
  yotpo: { name: "Yotpo", logo: "yotpo", png: true, group: "app" },
  loox: { name: "Loox", logo: "loox", png: true, group: "app" },
  okendo: { name: "Okendo", logo: "okendo", png: true, group: "app" },
  stamped: { name: "Stamped", logo: "stamped", png: true, group: "app" },
  gorgias: { name: "Gorgias", logo: "gorgias", png: true, group: "app" },
  tidio: { name: "Tidio", logo: "tidio", png: true, group: "app" },
  zendesk: { name: "Zendesk", logo: "zendesk", color: "#03363D", group: "app" },
  intercom: { name: "Intercom", logo: "intercom", color: "#6AFDEF", group: "app" },
  recharge: { name: "Recharge", logo: "recharge", png: true, group: "app" },
  smile: { name: "Smile.io", logo: "smile", png: true, group: "app" },
  pagefly: { name: "PageFly", logo: "pagefly", png: true, group: "app" },
  gempages: { name: "GemPages", logo: "gempages", png: true, group: "app" },
  shogun: { name: "Shogun", logo: "shogun", png: true, group: "app" },
  rebuy: { name: "Rebuy", logo: "rebuy", png: true, group: "app" },
  shopifyinbox: { name: "Shopify Inbox", logo: "shopify", color: "#7AB55C", group: "app" },
  whatsapp: { name: "WhatsApp", logo: "whatsapp", color: "#25D366", group: "app" },
  instagram: { name: "Instagram", logo: "instagram", color: "#FF0069", group: "marketing" },
  razorpay: { name: "Razorpay", logo: "razorpay", color: "#0C2451", group: "payments" },
  stripe: { name: "Stripe", logo: "stripe", color: "#635BFF", group: "payments" },
  paypal: { name: "PayPal", logo: "paypal", pay: true, group: "payments" },
  applepay: { name: "Apple Pay", logo: "applepay", pay: true, group: "payments" },
  googlepay: { name: "Google Pay", logo: "googlepay", pay: true, group: "payments" },
  shoppay: { name: "Shop Pay", logo: "shoppay", pay: true, group: "payments" },
  visa: { name: "Visa", logo: "visa", pay: true, group: "payments" },
  mastercard: { name: "Mastercard", logo: "mastercard", pay: true, group: "payments" },
  americanexpress: { name: "Amex", logo: "americanexpress", pay: true, group: "payments" },
  discover: { name: "Discover", logo: "discover", pay: true, group: "payments" },
  dinersclub: { name: "Diners Club", logo: "dinersclub", pay: true, group: "payments" },
  jcb: { name: "JCB", logo: "jcb", color: "#0B4EA2", group: "payments" },
  unionpay: { name: "UnionPay", logo: "unionpay", pay: true, group: "payments" },
  maestro: { name: "Maestro", logo: "maestro", pay: true, group: "payments" },
  amazonpay: { name: "Amazon Pay", logo: "amazonpay", pay: true, group: "payments" },
  klarna: { name: "Klarna", logo: "klarna", pay: true, group: "payments" },
  afterpay: { name: "Afterpay", logo: "afterpay", color: "#B2FCE4", group: "payments" },
  upi: { name: "UPI", group: "payments" },
  rupay: { name: "RuPay", group: "payments" },
  phonepe: { name: "PhonePe", logo: "phonepe", color: "#5F259F", group: "payments" },
  paytm: { name: "Paytm", logo: "paytm", color: "#20336B", group: "payments" },
  venmo: { name: "Venmo", logo: "venmo", color: "#008CFF", group: "payments" },
  bancontact: { name: "Bancontact", logo: "bancontact", pay: true, group: "payments" },
  ideal: { name: "iDEAL", logo: "ideal", pay: true, group: "payments" },
  sofort: { name: "Sofort", group: "payments" },
  cod: { name: "Cash on delivery", logo: "cod", pay: true, group: "payments" },
  /* the systems side */
  whatsappapi: { name: "WhatsApp Business API", logo: "whatsapp", color: "#25D366", group: "platform" },
  metaads: { name: "Meta Ads", logo: "meta", color: "#0467DF", group: "marketing" },
  capi: { name: "Conversions API", logo: "meta", color: "#0467DF", group: "marketing" },
  leadads: { name: "Meta Lead Ads", logo: "meta", color: "#0467DF", group: "marketing" },
  make: { name: "Make", logo: "make", color: "#6D00CC", group: "platform" },
  openai: { name: "OpenAI", logo: "openai", color: "#000000", group: "stack" },
  anthropic: { name: "Claude", logo: "claude", color: "#D97757", group: "stack" },
  googlegemini: { name: "Gemini", logo: "googlegemini", color: "#8E75B2", group: "stack" },
  googlecalendar: { name: "Google Calendar", logo: "googlecalendar", color: "#4285F4", group: "app" },
  googleplay: { name: "Google Play", logo: "googleplay", color: "#414141", group: "platform" },
  zoho: { name: "Zoho", logo: "zoho", color: "#E42527", group: "app" },
  hubspot: { name: "HubSpot", logo: "hubspot", color: "#FF7A59", group: "app" },
  shiprocket: { name: "Shiprocket", group: "app" },
  delhivery: { name: "Delhivery", group: "app" },
  tally: { name: "Tally", group: "app" },
  petpooja: { name: "Petpooja", group: "app" },
  indiamart: { name: "IndiaMART", group: "marketing" },
};

/* data stack names ("Shopify", "iOS") to tech ids; names without an entry come back as "text:<name>" */
const alias: Record<string, string> = { postgres: "postgresql", ios: "apple", android: "googleplay" };
export function stackToIds(stack: string[]): string[] {
  const byName = Object.fromEntries(Object.entries(tech).map(([id, t]) => [t.name.toLowerCase(), id]));
  return stack.map((n) => alias[n.toLowerCase()] ?? byName[n.toLowerCase()] ?? `text:${n}`);
}

/* the few logos a work tile shows: platform and stack only, max four */
export function tileTech(ids: string[], max = 4): [string, Tech][] {
  return pickTech(ids).filter(([, t]) => t.group === "platform" || t.group === "stack").slice(0, max);
}

/* ids worth showing on a case page, in a sensible order; noise like Google Fonts is left out */
const hide = new Set(["googlefonts", "cloudflare"]);
const order: Tech["group"][] = ["platform", "stack", "app", "marketing", "payments"];
/* same, but keeps the ones without a logo as text pills, in the order given */
export function pickAll(ids: string[]): [string, Tech][] {
  const seen = new Set<string>();
  return ids.filter((id) => tech[id] && !seen.has(id) && seen.add(id)).map((id) => [id, tech[id]] as [string, Tech]);
}
export function pickTech(ids: string[]): [string, Tech][] {
  const seen = new Set<string>();
  return ids
    .filter((id) => tech[id] && tech[id].logo && !hide.has(id) && !seen.has(id) && seen.add(id))
    .map((id) => [id, tech[id]] as [string, Tech])
    .sort((a, b) => order.indexOf(a[1].group) - order.indexOf(b[1].group));
}
