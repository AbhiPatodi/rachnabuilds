// One line near the end of a blog post pointing to the service it is about.
// Keyed by post address. Posts with no close service match get no line.
export type ServiceLine = { before: string; words: string; href: string; after: string };

const fix: ServiceLine = {
  before: 'Want this done for you? See how I ',
  words: 'fix a Shopify store that gets visits but not enough orders',
  href: '/services/fix-shopify-store',
  after: '.',
};
const move: ServiceLine = {
  before: 'Want the move handled for you? See how I ',
  words: 'move a store to Shopify',
  href: '/services/move-to-shopify',
  after: ' without losing products or links.',
};

export const BLOG_SERVICE_LINE: Record<string, ServiceLine> = {
  'shopify-traffic-but-no-sales': fix,
  'shopify-checkout-reached-no-orders': fix,
  'reduce-cart-abandonment-shopify': fix,
  'shopify-conversion-audit-checklist': fix,
  'sticky-add-to-cart-shopify': fix,
  'move-woocommerce-to-shopify-google-traffic': move,
  'woocommerce-vs-shopify-2026': move,
  '7-day-shopify-store-build-process': {
    before: 'Starting a new store? See how I ', words: 'build a new Shopify store', href: '/services/new-shopify-store', after: '.',
  },
  'shopify-speed-benchmarks-2026': {
    before: 'Want your store made faster? See my ', words: 'Shopify speed work', href: '/services/shopify-speed', after: '.',
  },
};
