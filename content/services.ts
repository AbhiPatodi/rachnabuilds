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
  /* Section headings in the buyer's words; a page without them keeps the usual four. */
  headings?: { forWho: string; includes: string; steps: string; faq: string };
  /* Real builds shown as a table after "included". Facts only from content/work/stores.ts. */
  builds?: {
    heading: string;
    lead: string;
    rows: { slug: string; store: string; brought: string; built: string; when: string }[];
    after: string;
  };
  howLong?: { heading: string; p: string };
  /* What a move carries over, as a table, with an optional link to read more. */
  moves?: { heading: string; lead: string; rows: { item: string; what: string }[]; link: { href: string; text: string } };
  /* One real build told in a short paragraph, linked to its story. */
  example?: { heading: string; p: string; link: { href: string; text: string } };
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
    intro: 'Rachna Builds builds new Shopify stores from scratch: a custom theme, product and collection pages, payments, shipping and taxes, all built and checked on a phone first. We work from your Figma designs or your design spec, or we plan the pages with you. Three stores we built in 2026 each took three months or less.',
    headings: {
      forWho: 'Who this Shopify store build is for',
      includes: 'What the Shopify store setup includes',
      steps: 'How we build your Shopify store',
      faq: 'Questions about building a Shopify store',
    },
    builds: {
      heading: 'What a build looks like: three real stores',
      lead: 'These are three stores we built in 2026. The details come from the stores’ own case studies.',
      rows: [
        { slug: 'anrib', store: 'Anrib Green World (plant care)', brought: 'A new brand with one product and no store', built: 'A custom theme from scratch with 24 sections, the product, five collections, five pages, a blog with its first two articles, a launch discount code and shipping set-up', when: 'April to June 2026' },
        { slug: 'sage-and-veda', store: 'Sage & Veda (Ayurvedic wellness)', brought: 'A website brief and a 143-slide design spec', built: 'A complete custom theme: a home page with seven sections, a product page the team edits in Shopify, collection pages, a Gifts page and a Journal', when: 'Started April 2026, live in May 2026' },
        { slug: 'the-rising', store: 'The Rising (mineral SPF skincare)', brought: 'Finished Figma designs and a Shopify theme that looked nothing like them', built: 'The designs built page by page: home page (14 sections), Science page (8), About page (6), a product page with a sticky add-to-cart bar, and a cart drawer', when: 'April to May 2026' },
      ],
      after: 'The Rising had no orders from January to April 2026. The first orders came in May, the month our theme went live, and by the end of October the store had taken 400 orders. Between June and October, nine in ten of its visitors were on a phone. These figures come from the store’s Shopify reports. Many things drive a young brand’s sales, so we share them as the store’s results, not as ours alone.',
    },
    howLong: {
      heading: 'How long does a Shopify store build take?',
      p: 'Three stores we built in 2026 each took three months or less. The Rising and Sage & Veda both started in April 2026 and went live in May. Anrib Green World, a full store for a brand that had no website, ran from April to June 2026. The time depends on how many pages the store needs and whether the designs are ready when we start.',
    },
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
      { q: 'Can you build from our Figma designs?', a: 'Yes. Building a brand’s own designs into Shopify, page by page, is a large part of our work. For The Rising we built a 14-section home page and three more pages from the brand’s Figma files, for computer and phone.' },
      { q: 'Will we be able to edit the store ourselves?', a: 'Yes. Content lives in Shopify sections and product data, so you can change text, images and products without a developer.' },
      { q: 'How long does it take to build a Shopify store?', a: 'Three stores we built in 2026 each took three months or less. A store with finished designs is quicker than one where we plan the pages together.' },
      { q: 'What do you need from us to start?', a: 'Your products with photos and prices, your logo and brand colours, and your shipping and return rules. If you have Figma designs or a design spec, send those too.' },
      { q: 'Do you keep working on the store after launch?', a: 'Yes, if you want that. For Sage & Veda we kept going after launch: four new fragrances, a build-your-own-set picker, a gift set and a better cart drawer.' },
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
    intro: 'We move your store to Shopify from WooCommerce, Wix, a spreadsheet or another Shopify account: products, variants, images, prices, stock, pages and redirects for old links. Every product is checked against your source before we switch over.',
    headings: {
      forWho: 'Who this Shopify migration is for',
      includes: 'What we move to Shopify',
      steps: 'How we move your store to Shopify',
      faq: 'Questions about moving to Shopify',
    },
    moves: {
      heading: 'What moves from WooCommerce, and what does not',
      lead: 'These are Shopify’s own limits, from its help pages, read on 31 December 2026. It is better to know them before you pick a date.',
      rows: [
        { item: 'Products and customers', what: 'Can be imported from WooCommerce CSV files, for example with Shopify’s free Store Migration app.' },
        { item: 'Customer passwords', what: 'Cannot be moved.' },
        { item: 'Past orders', what: 'Cannot be imported with a CSV file. A third-party migration app is needed.' },
        { item: 'Product options', what: 'A Shopify product can have at most 3 options, such as size, colour and material.' },
        { item: 'Old links', what: 'Redirected with URL redirects. Addresses that begin with /shop, /cart or /orders cannot be redirected.' },
      ],
      link: { href: '/blog/move-woocommerce-to-shopify-google-traffic', text: 'The step-by-step guide: moving from WooCommerce without losing Google traffic' },
    },
    example: {
      heading: 'A real move: House of Bling',
      p: 'House of Bling, an Indian jewellery brand, kept its whole catalogue in a Google Sheet. We imported 212 products from the sheet, then moved the store to the owner’s own Shopify account: 223 products (the 212, plus 11 that were already in the store), 29 collections, 8 pages, menus, policies and the theme. We set redirects for the old links and connected the domain.',
      link: { href: '/work/house-of-bling', text: 'Read the House of Bling story' },
    },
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
      { q: 'Do customers keep their passwords after the move?', a: 'No. Shopify says customer passwords cannot be migrated, so tell your customers how to sign in to the new store.' },
      { q: 'Can past orders be moved to Shopify?', a: 'Not with a CSV file. Shopify says to use a third-party migration app for past orders.' },
      { q: 'What do you need from us to start a move?', a: 'Your current website address, about how many products you have, and where the catalogue lives: the old platform or a spreadsheet.' },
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
