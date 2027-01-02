import type { Metadata } from 'next';
import Link from 'next/link';
import { breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/app/components/JsonLd';
import PageSpeedClient from './PageSpeedClient';
import SiteNav from '@/app/components/SiteNav';
import SiteFooter from '@/app/components/SiteFooter';
import { pageDate } from '@/lib/pageDates';

export const metadata: Metadata = {
  title: 'Free Shopify Speed Checker | Rachna Builds',
  description: 'Check your Shopify store\'s Google PageSpeed score in seconds. Get your mobile performance score + top 3 fixes — free.',
  alternates: {
    canonical: 'https://rachnabuilds.com/tools/pagespeed',
  },
  openGraph: {
    title: 'Free Shopify Speed Checker',
    description: 'Instant PageSpeed score for your Shopify store + the top 3 things slowing it down.',
    url: 'https://rachnabuilds.com/tools/pagespeed',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Free Shopify Speed Checker — Rachna Builds' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Shopify Speed Checker — Rachna Builds',
    description: 'Instant PageSpeed score for your Shopify store + the top 3 things slowing it down.',
    images: ['/og-image.png'],
  },
};

export default function PageSpeedPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([['Free tools', '/tools'], ['Free Shopify Speed Checker', '/tools/pagespeed']])} />
      <SiteNav />
      <PageSpeedClient />
      <section className="speed-guide">
        <h2>What does this Shopify speed checker test?</h2>
        <p>It runs the address you enter through Google PageSpeed as a phone visit, not a computer visit. You see the performance score out of 100, five loading measures and up to three things to fix first. It tests one page at a time, so test your product page as well as your home page.</p>

        <h2>What is a good Shopify speed score?</h2>
        <p>Google counts a performance score of 90 to 100 as good. The three measures Google calls Core Web Vitals have their own targets.</p>
        <table>
          <thead>
            <tr><th scope="col">Measure</th><th scope="col">What it means</th><th scope="col">Good</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Performance score</th><td>Google&apos;s overall mark for the test</td><td>90 to 100 (0 to 49 is poor)</td></tr>
            <tr><th scope="row">Largest Contentful Paint</th><td>How soon the main picture or text shows</td><td>2.5 seconds or less</td></tr>
            <tr><th scope="row">Cumulative Layout Shift</th><td>How much the page jumps while it loads</td><td>0.1 or less</td></tr>
            <tr><th scope="row">Interaction to Next Paint</th><td>How fast the page answers a tap</td><td>200 milliseconds or less</td></tr>
          </tbody>
        </table>
        <p>A test like this one cannot measure Interaction to Next Paint, because nobody taps the page. It shows Total Blocking Time as a stand-in. Google judges the three Core Web Vitals on real visits, so one test is a guide, not the final word.</p>
        <p>Sources: <a href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" target="_blank" rel="noopener noreferrer">Google on the performance score</a> and <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer">Google on Core Web Vitals</a>.</p>

        <h2>Why does the score change from one test to the next?</h2>
        <p>Conditions change between tests, such as the network and how quickly your store and its apps answer. Run the test a few times and look at the usual result, not the best one.</p>

        <h2>What usually needs work on a slow store?</h2>
        <p>In our <Link href="/services/shopify-speed">Shopify speed work</Link> we look at unused apps and leftover code, image sizes, fonts and theme code. One example: on <Link href="/work/nuwa">Nuwa&apos;s product page</Link> we stopped fonts from blocking the page, loaded the main image at the right size for each screen and cut about 13 MB of images to 631 KB. Google&apos;s mobile speed score went from 68 to 78 and layout shift went from 0.117 to 0, both from PageSpeed reports we saved. The speed work went live in September 2026.</p>
      </section>
      <SiteFooter updated={pageDate('/tools/pagespeed')} />
    </>
  );
}
