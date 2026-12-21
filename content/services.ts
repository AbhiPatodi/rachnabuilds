/* Service pages (/services, /services/<slug>). Rules: plain true words, no
   prices, no city names, no store counts, proof only from content/work/stores.ts. */

export type Service = {
  slug: string;
  n: string;
  name: string;          // card, menu and buttons
  h1?: string;           // big heading on the page (falls back to name)
  proofLabel?: string;   // heading over the store cards
  short: string;         // one line for cards
  title: string;         // <title>
  description: string;   // meta description
  intro: string;
  forWho: string[];
  includes: { h: string; p: string }[];
  steps: { h: string; p: string }[];
  proof: string[];       // store slugs with a story
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'new-shopify-store',
    h1: 'New Shopify store build',
    n: '01',
    name: 'New Shopify store',
    short: 'A store built around your products, from the theme to the last checkout setting.',
    title: 'New Shopify store build | Rachna Builds',
    description: 'We build Shopify stores from scratch: custom theme, product and collection pages, payments, shipping and phone-first layouts.',
    intro: 'You have products and a brand. We build the Shopify store around them, so it explains what you sell and makes buying easy on a phone.',
    forWho: [
      'New brands opening their first online store',
      'Brands with a design (Figma or a spec) that needs to become a real store',
      'Owners who want a custom theme instead of a template that looks like everyone else',
    ],
    includes: [
      { h: 'Theme and sections', p: 'A custom theme, or a well-chosen one with custom sections, so the store looks like your brand and the team can edit it in Shopify.' },
      { h: 'Product and collection pages', p: 'Pages that answer a shopper’s questions before they ask: what it is, why it works, what others say, and how fast it arrives.' },
      { h: 'Payments, shipping and taxes', p: 'Payment providers, shipping rates, taxes and policy pages set up and tested with a real order flow.' },
      { h: 'Phone-first layouts', p: 'Most visitors arrive on a phone. Every page is built and checked at phone size first.' },
    ],
    steps: [
      { h: 'Plan', p: 'We agree the pages, the sections on each and what the store must do on day one.' },
      { h: 'Build', p: 'We build on a draft theme, so your live store (if you have one) is not touched.' },
      { h: 'Check', p: 'Every page on computer and phone, plus a test order from cart to checkout.' },
      { h: 'Launch and hand over', p: 'We publish with you, then show your team how to edit products, pages and sections.' },
    ],
    proof: ['sage-and-veda', 'anrib', 'the-rising'],
    faq: [
      { q: 'Can you build from our Figma designs?', a: 'Yes. Building a brand’s own designs into Shopify, page by page, is a large part of our work.' },
      { q: 'Will we be able to edit the store ourselves?', a: 'Yes. Content lives in Shopify sections and product data, so you can change text, images and products without a developer.' },
    ],
  },
  {
    slug: 'fix-shopify-store',
    h1: 'Fix a Shopify store that does not sell',
    proofLabel: 'Stores we have worked on',
    n: '02',
    name: 'Fix a store that does not sell',
    short: 'We go through your store the way a shopper does and fix what stops the order.',
    title: 'Fix a Shopify store that does not sell | Rachna Builds',
    description: 'Visitors but few orders? We go through your Shopify store like a shopper and fix the product page, cart, checkout and phone problems that stop sales.',
    intro: 'People visit, but few of them buy. We go through your store the way a shopper does, find what stops the order, and fix it.',
    forWho: [
      'Stores with traffic (often from ads) but few orders',
      'Stores where something feels broken on phones',
      'Owners who added apps over time and lost track of what the store does',
    ],
    includes: [
      { h: 'Product page and cart', p: 'Clear price, delivery and returns; the buy button always in reach; a cart that lets shoppers change their order without leaving the page.' },
      { h: 'Checkout friction', p: 'Payment options, cash-on-delivery rules, discount codes and shipping surprises that make people leave at the last step.' },
      { h: 'Phone problems', p: 'Layouts that break, buttons that are hard to tap, pop-ups that cover the page.' },
      { h: 'Trust and policy pages', p: 'Reviews, contact details and policies a first-time buyer looks for before paying.' },
    ],
    steps: [
      { h: 'Shop the store', p: 'We go from ad or search to order on a phone and a computer, and note every point where a shopper could stop.' },
      { h: 'Agree the list', p: 'You get the list in order of impact, and we agree what to fix first.' },
      { h: 'Fix', p: 'Changes are made on a draft theme and checked before they go live.' },
      { h: 'Check again', p: 'We repeat the shopper walk-through after launch to confirm each fix works.' },
    ],
    proof: ['the-rising', 'labelina', 'nuwa'],
    faq: [
      { q: 'Do you change our live store directly?', a: 'No. We work on a copy of your theme and publish only when you approve.' },
      { q: 'Can you promise more sales?', a: 'No one honestly can. We remove what stops people from buying and show you every change; your results depend on your products, prices and traffic too.' },
    ],
  },
  {
    slug: 'move-to-shopify',
    h1: 'Move your store to Shopify',
    n: '03',
    name: 'Move to Shopify',
    short: 'From WooCommerce, Wix, a spreadsheet or another store, without losing products or links.',
    title: 'Move your store to Shopify | Rachna Builds',
    description: 'We move stores to Shopify from WooCommerce, Wix, spreadsheets or another Shopify account: products, variants, customers, redirects and theme.',
    intro: 'Moving a store is mostly careful work: every product, image, price and old link has to arrive in the right place. We do that work and check it.',
    forWho: [
      'Stores leaving WooCommerce, Wix or another platform',
      'Brands whose catalogue lives in a spreadsheet',
      'Owners moving a store into their own Shopify account',
    ],
    includes: [
      { h: 'Products and variants', p: 'Titles, descriptions, images, prices, stock and variants imported and checked against your source.' },
      { h: 'Customers and orders', p: 'Customer records and order history moved where the platform allows it.' },
      { h: 'Redirects for old links', p: 'Old product and page links sent to the new ones, so search results and shared links keep working.' },
      { h: 'Apps and theme', p: 'Features from the old store rebuilt with Shopify apps or theme code, and the theme moved or rebuilt.' },
    ],
    steps: [
      { h: 'Map', p: 'We list everything that has to move and where each piece will live in Shopify.' },
      { h: 'Import', p: 'Products, collections, pages and menus are imported in batches.' },
      { h: 'Check', p: 'Each product is checked against the source: price, stock, images and variants.' },
      { h: 'Switch over', p: 'Redirects, domain and payments are connected, and the old store is retired.' },
    ],
    proof: ['house-of-bling'],
    faq: [
      { q: 'Will our Google rankings drop?', a: 'Redirects for every old link protect most of the value of your old pages. We set them up before the switch.' },
      { q: 'Can you import from a Google Sheet?', a: 'Yes. We have moved a full catalogue from a sheet, with images, prices and stock checked product by product.' },
    ],
  },
  {
    slug: 'shopify-speed',
    h1: 'Shopify speed optimisation',
    n: '04',
    name: 'Speed work',
    short: 'Slow pages lose orders. We find what slows yours down and remove it.',
    title: 'Shopify speed optimisation | Rachna Builds',
    description: 'We make Shopify stores faster: unused apps and scripts, image sizes, fonts and theme code, with Google PageSpeed tests before and after.',
    intro: 'A slow page loses shoppers before they see your product, especially on phones and from ads. We find what slows your store down and remove it.',
    forWho: [
      'Stores where ad visitors leave before the page loads',
      'Stores with many apps added over the years',
      'Product pages with heavy images or videos',
    ],
    includes: [
      { h: 'Unused apps and scripts', p: 'Leftover code from removed apps and scripts that load on every page whether they are needed or not.' },
      { h: 'Image sizes', p: 'Images served at the right size for each screen, so phones do not download computer-sized files.' },
      { h: 'Fonts and theme code', p: 'Fonts that block the page, and theme code that runs before the shopper sees anything.' },
      { h: 'Before and after test', p: 'Google PageSpeed reports saved before and after, so you can see exactly what changed.' },
    ],
    steps: [
      { h: 'Measure', p: 'Google PageSpeed on your key pages, saved as links you can open yourself.' },
      { h: 'Find', p: 'We trace what each slow part comes from: an app, an image, a font or theme code.' },
      { h: 'Fix', p: 'Fixes go onto a draft theme first and are tested.' },
      { h: 'Measure again', p: 'The same pages are tested after launch and compared with the first reports.' },
    ],
    proof: ['nuwa'],
    faq: [
      { q: 'Will you remove our apps?', a: 'Only with your OK. Often an app can stay and we only stop it loading where it is not needed.' },
      { q: 'Can you guarantee a score?', a: 'No. Scores depend on your apps, images and theme. We show real before and after reports so you can judge the change yourself.' },
    ],
  },
];

export const getService = (slug: string) => services.find(s => s.slug === slug);
