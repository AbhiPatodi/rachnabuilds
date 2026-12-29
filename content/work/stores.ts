/* Portfolio stores for /work (brief: growth-hub/reports/positioning-2026-12-18/2-RACHNA-BUILDS.md).
   Rules: only true facts from the client notes; no prices, no city names, no
   client personal names, no store counts. Stores with a `story` get their own
   page; the rest open the live store until the owner gives one true line.
   Pictures: public/work/<slug>/ (home.webp = full home page, phone.webp,
   phone-product.webp, product.webp). Tech ids: tech-found.json (scanned live). */
import techFound from './tech-found.json';
import { tech } from './tech';

export type Section = { h: string; p?: string[]; list?: string[]; after?: string[] };
export type Store = {
  slug: string;
  name: string;
  url: string;
  sells: string;
  country?: string;
  line?: string;          // one line on what we did (only when true and known)
  lineLink?: { words: string; href: string }; // words inside `line` linked to a service page (shown on /work only)
  when?: string;          // month and year of the work
  homeH: number;          // CSS height of the home capture at 1440 wide (for scroll speed)
  story?: { title: string; description: string; intro: string; sections: Section[] };
};

const found = techFound as Record<string, { tech?: string[]; payments?: string[] }>;
export const techIds = (slug: string) => [...(found[slug]?.tech ?? []), ...(found[slug]?.payments ?? [])];
export const appIds = (slug: string) => (found[slug]?.tech ?? []).filter(id => tech[id]?.group !== 'payments');
export const payIds = (slug: string) => found[slug]?.payments ?? [];
export const scrollSecs = (h: number) => Math.round(Math.min(16, Math.max(5, h / 560)) * 10) / 10;

export const stores: Store[] = [
  /* ---------- stores with their own page ---------- */
  {
    slug: 'sage-and-veda', name: 'Sage & Veda', url: 'https://sageandveda.com', sells: 'Ayurvedic wellness', country: 'US',
    line: 'A full custom Shopify theme, built from a 143-slide design spec.', when: 'April to November 2026', homeH: 7000,
    story: {
      title: 'Sage & Veda: a custom Shopify theme for an Ayurvedic brand',
      description: 'How we built a full custom Shopify theme for Sage & Veda, an Ayurvedic wellness brand in the US, from a 143-slide design spec.',
      intro: 'Sage & Veda is an Ayurvedic, adaptogen-led wellness brand in the US. It sells face and hair care, fragrances and candles.',
      sections: [
        { h: 'What the owner came with', p: [
          'The brand had a clear look in mind and a long brief to match: a website brief and a 143-slide design spec covering every page. The job was to turn that spec into a real Shopify store.',
        ] },
        { h: 'What we did', p: [
          'We built a complete custom theme, named for the brand, rather than restyling a ready-made one. It went live in May 2026.',
        ], list: [
          'A home page with seven sections, built to the spec',
          'A product page driven by product data, so the team edits content in Shopify, not in code',
          'Collection pages, a Gifts page, About and mood pages, and a branded password page',
          'A Journal with a modular article layout, so each post can be laid out differently',
          'Product and FAQ data for Google, so search results can show richer details',
        ] },
        { h: 'After launch', p: [
          'The work did not stop at launch. From October we added four new fragrances, a build-your-own-set picker, a scent gift set, and upgrades to the cart drawer so shoppers can see and change their order without leaving the page.',
          'The theme running on sageandveda.com today is the one we built.',
        ] },
        { h: 'What changed', p: [
          'The brand’s store now follows its design spec page by page, and product content is edited in Shopify itself.',
        ] },
      ],
    },
  },
  {
    slug: 'nuwa', name: 'Nuwa', url: 'https://hellonuwa.com', sells: 'Wellness supplements', country: 'UK',
    line: 'Theme work across the store, then a speed project for the product page.', when: 'June to September 2026', homeH: 7000,
    story: {
      title: 'Nuwa: theme work and a faster product page',
      description: 'How we improved Nuwa’s Shopify theme and made the product page faster for this UK wellness supplements brand.',
      intro: 'Nuwa is a UK brand that sells daily wellness supplements.',
      sections: [
        { h: 'What the owner came with', p: [
          'The store ran on a custom theme with its own sections, and parts of it did not work the way the brand needed: a broken contact page, a journal that could not be filtered, and layouts that broke on phones. Later, after running ads, the owner saw a big drop-off and told us the page was still too heavy.',
        ] },
        { h: 'What we did', list: [
          'Fixed the contact page and added tag filters and pages to the journal',
          'Added a sticky header and a sticky add-to-cart bar, so the buy button is always in reach',
          'Built a subscribe-and-save option into the cart drawer',
          'Set up a colour system for the theme, plus flip cards and other sections',
          'Fixed phone layouts across the home page, product page and the Science and Our Story pages',
        ], after: [
          'Then we ran a speed project on the product page. We stopped fonts from blocking the page, loaded the main image at the right size for each screen, and cut about 13 MB of images down to 631 KB.',
        ] },
        { h: 'What changed', p: [
          'Google’s mobile speed score for the live product page went from 68 to 78, and layout shift (the page jumping while it loads) went from 0.117 to 0. Both are from Google PageSpeed reports we saved.',
          'The theme with our changes went live in July 2026, and the speed work went live in September.',
        ] },
      ],
    },
  },
  {
    slug: 'the-rising', name: 'The Rising', url: 'https://therisingspf.com', sells: 'Mineral SPF skincare',
    line: 'Built the brand’s Figma designs into its Shopify theme, desktop and phone.', when: 'April to May 2026', homeH: 7000,
    story: {
      title: 'The Rising: Figma designs built into Shopify',
      description: 'How we built The Rising’s Figma designs into its Shopify theme for this luxury mineral SPF skincare brand, on desktop and phone.',
      intro: 'The Rising is a young brand that sells luxury mineral SPF skincare.',
      sections: [
        { h: 'What the owner came with', p: [
          'The brand had finished designs in Figma, but its Shopify theme looked nothing like them. The owner needed the store to match the designs closely, on computers and on phones.',
        ] },
        { h: 'What we did', p: [
          'We built the designs into the existing theme, page by page:',
        ], list: [
          'Home page: 14 sections',
          'Science page: 8 sections, About page: 6 sections, and a "No List" page',
          'The product page, with a scrolling product gallery and a sticky add-to-cart bar',
          'A cart drawer, so shoppers stay on the page when they add something',
          'Scroll and hero animations, number counters, and a review pop-up using Judge.me',
        ] },
        { h: 'Launch', p: [
          'Our working theme became the live theme in May 2026.',
        ] },
        { h: 'What happened next', p: [
          'The store had no orders from January to April. The first orders came in May, the month our theme went live, and by the end of October it had taken 400 orders. Between June and October, 1.36% of visitors placed an order, and nine in ten visitors were on a phone. These figures come from the store’s Shopify reports.',
          'Many things drive a young brand’s sales, so we share these as the store’s results, not as ours alone. What we can say is that the store the owner launched with is the one we built to the designs.',
        ] },
      ],
    },
  },
  {
    slug: 'labelina', name: 'Labelina', url: 'https://www.labelina.in', sells: 'Women’s Indo-western fashion', country: 'India',
    line: 'Payments, checkout and shipping set-up, then sale launches.', when: 'October to November 2026', homeH: 6732,
    story: {
      title: 'Labelina: checkout, payments and sales for a fashion label',
      description: 'How we set up payments, cash-on-delivery protection, shipping and seasonal sales for Labelina, an Indian women’s fashion label on Shopify.',
      intro: 'Labelina is an Indian label that makes women’s Indo-western clothing to order.',
      sections: [
        { h: 'What the owner came with', p: [
          'The owner needed the store to run smoothly day to day: take payments safely, protect against fake cash-on-delivery orders, ship without manual work, and run seasonal sales without breaking prices.',
        ] },
        { h: 'What we did', list: [
          'Set up Razorpay with a one-page checkout',
          'Cash-on-delivery protection: an OTP check, and a 20% advance on cash orders',
          'Shipping through Shiprocket, and the store’s policy pages',
          'A 10% Diwali sale on 50 products, live from 9 October to 13 November',
          'A Black Friday sale of 15% on all 59 active products, with banners',
          'New products added in bulk, and a short training video for the team',
        ] },
        { h: 'What changed', p: [
          'The store’s average order went from ₹4,458 in May to ₹8,193 in October 2026, and monthly orders went from 23 in April to 87 in July. These figures come from the store’s Shopify reports. Sales have many causes, so we share them as the store’s results, not ours alone.',
        ] },
      ],
    },
  },
  {
    slug: 'anrib', name: 'Anrib Green World', url: 'https://anrib.com', sells: 'Plant care', country: 'India',
    line: 'A full store build with a custom theme for a new brand’s first product.', when: 'April to June 2026', homeH: 7000,
    lineLink: { words: 'full store build', href: '/services/new-shopify-store' },
    story: {
      title: 'Anrib Green World: a full Shopify store for a new plant-care brand',
      description: 'How we built Anrib Green World’s Shopify store from scratch, with a custom theme, for an Indian plant-care brand’s first product.',
      intro: 'Anrib Green World is an Indian brand that makes a biodegradable conditioner for potting soil.',
      sections: [
        { h: 'What the owner came with', p: [
          'A new brand with one product and no store. The owner needed a shop that explains the product and sells it.',
        ] },
        { h: 'What we did', p: [
          'This was a full build. We made a custom theme from scratch with 24 sections, designed to explain the product before asking for the sale:',
        ], list: [
          'Before-and-after and comparison sections that show what the product does',
          'A video reel gallery, a cart drawer and a WhatsApp button',
          'The product, five collections, five pages and the menus',
          'A Gardening Guide blog with its first two articles',
          'A launch discount code and shipping set-up',
          'Sharing previews and product data for Google, and images that load at the right size on every screen',
        ] },
        { h: 'What changed', p: [
          'The brand went from no website to a working store that explains the product, takes orders and has a blog to grow from.',
        ] },
      ],
    },
  },
  {
    slug: 'house-of-bling', name: 'House of Bling', url: 'https://thehouseofbling.in', sells: 'Jewellery', country: 'India',
    line: 'Imported the catalogue from a spreadsheet and moved the whole store to the owner’s account.', when: 'October 2026', homeH: 7000,
    story: {
      title: 'House of Bling: a jewellery catalogue moved into Shopify',
      description: 'How we imported House of Bling’s jewellery catalogue from a spreadsheet and moved the whole store to the owner’s own Shopify account.',
      intro: 'House of Bling is an Indian jewellery brand.',
      sections: [
        { h: 'What the owner came with', p: [
          'The whole catalogue lived in a Google Sheet. Then the owner opened their own Shopify account, so everything we had set up had to move across without losing anything.',
        ] },
        { h: 'What we did', list: [
          'Imported 212 products from the sheet, each with three images',
          'Moved the store to the owner’s account: 223 products, 29 collections, 8 pages, menus, policies, 123 theme images and the theme itself',
          'Applied the owner’s latest sheet: 208 products with prices and stock, each one checked against the sheet',
          'Merged duplicate products, set redirects for the old links, and connected the domain',
        ] },
        { h: 'What changed', p: [
          'The owner now runs the store on their own account, with a catalogue that matches her sheet product for product.',
          'Why there are three product counts: the 223 moved included 11 products that were already in the store before our import of 212, and the latest sheet showed four charms twice (front and back photos of the same charm), so each pair became one product, leaving 208.',
        ] },
      ],
    },
  },

  /* ---------- cards only: open the live store ---------- */
  { slug: 'ynny', name: 'YNNY', url: 'https://www.ynny.co.uk', sells: 'Skincare', country: 'UK', homeH: 7000 },
  { slug: 'sinhali', name: 'Sinhali', url: 'https://sinhali.in', sells: 'Fashion', country: 'India', homeH: 4453 },
  { slug: 'lokansh', name: 'LOKĀNSH', url: 'https://lokansh.shop', sells: 'Clothing in natural materials', country: 'India', homeH: 7000 },
  { slug: 'staud', name: 'STAUD', url: 'https://staud.clothing', sells: 'Fashion and handbags', country: 'US', homeH: 3051 },
  { slug: 'gold-bjj', name: 'Gold BJJ', url: 'https://goldbjj.com', sells: 'Jiu-jitsu gear', country: 'US', homeH: 2584 },
  { slug: 'welevate', name: 'Welevate', url: 'https://welevateclub.com', sells: 'Sleep and breathing', homeH: 7000 },
  { slug: 'cellumove', name: 'CelluMove', url: 'https://cellumove.de', sells: 'Body care', country: 'Germany', homeH: 7000 },
  { slug: 'vitality-cycles', name: 'Vitality Cycles', url: 'https://vitalitycycles.com', sells: 'Supplements', country: 'US', homeH: 4200 },
  { slug: 'vinco', name: 'Vinco Supplements', url: 'https://vincosupplements.co.uk', sells: 'Supplements', country: 'UK', homeH: 7000 },
  { slug: 'revahealth', name: 'RevaHealth', url: 'https://revahealth.co.uk', sells: 'Longevity supplements', country: 'UK', homeH: 7000 },
  { slug: 'sadm-shiny', name: 'SadM Shiny', url: 'https://www.sadmshinybeauty.com', sells: 'Makeup brushes', country: 'US', homeH: 7000 },
  { slug: 'sl-finest-food', name: 'SL Finest Food', url: 'https://www.slfinestfood.com', sells: 'Premium food', homeH: 6010 },
  { slug: 'vovia-bags', name: 'Vovia Bags', url: 'https://voviabags.com', sells: 'Vegan bags', homeH: 6108 },
  { slug: 'erweit', name: 'Erweit Nutrition', url: 'https://www.erweitnutrition.com', sells: 'Wellness supplements', country: 'India', homeH: 7000 },
  { slug: 'honest-roots', name: 'The Honest Roots', url: 'https://thehonestroots.in', sells: 'Supplements', country: 'India', homeH: 7000 },
  { slug: 'ruphe19', name: 'Ruphe19 NatureNest', url: 'https://ruphe19naturenest.com', sells: 'Ayurveda and superfoods', country: 'India', homeH: 7000 },
  { slug: 'be-healthy-food', name: 'Be Healthy', url: 'https://behealthyfood.in', sells: 'Food', country: 'India', homeH: 7000 },
];

// Display order: best-looking stores first (owner, 18 Dec 2026). Anything not
// listed keeps its place after these.
const FRONT = [
  'sage-and-veda', 'the-rising', 'house-of-bling', 'anrib', 'labelina', 'nuwa',
  'staud', 'lokansh', 'sinhali', 'vovia-bags', 'ynny', 'welevate', 'cellumove', 'gold-bjj',
];
const rank = (slug: string) => { const i = FRONT.indexOf(slug); return i < 0 ? FRONT.length : i; };
stores.sort((a, b) => rank(a.slug) - rank(b.slug));

export const storyStores = stores.filter(s => s.story);
export const getStore = (slug: string) => stores.find(s => s.slug === slug);
