import { Fira_Sans_Condensed, Urbanist } from 'next/font/google';

/* Studio fonts, loaded once for the whole public site (set on <body> in layout). */
export const studioHead = Fira_Sans_Condensed({ subsets: ['latin'], weight: ['600', '800'], variable: '--c-head' });
export const studioBody = Urbanist({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--c-body' });
export const studioFonts = `${studioHead.variable} ${studioBody.variable}`;
