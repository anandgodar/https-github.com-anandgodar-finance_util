import './globals.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#4f46e5',
};

// Optional HTML-tag verification for Search Console / Bing Webmaster Tools.
// Set these in the Vercel project's environment variables (build time); DNS
// verification needs no code at all.
const siteVerification: Metadata['verification'] | undefined =
  process.env.GOOGLE_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION
    ? {
        ...(process.env.GOOGLE_SITE_VERIFICATION && { google: process.env.GOOGLE_SITE_VERIFICATION }),
        ...(process.env.BING_SITE_VERIFICATION && {
          other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
        })
      }
    : undefined;

// Google Consent Mode v2: deny ad/analytics storage by default for visitors in
// the EEA, UK and Switzerland until they answer the consent message (the
// AdSense "European regulations" message updates these signals).
const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE',
  'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'GB', 'CH'
];

export const metadata: Metadata = {
  metadataBase: new URL('https://quantcurb.com'),
  title: {
    default: 'QuantCurb - Free Financial Calculators for Pay, Mortgage & Tax',
    template: '%s | QuantCurb'
  },
  description: 'Free US calculators for take-home pay, taxes, mortgages, debt and retirement, with the formula and the source shown.',
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    url: 'https://quantcurb.com/',
    title: 'QuantCurb - Free Financial Calculators',
    description: 'Free calculators for take-home pay, mortgages, taxes, and investments.',
    siteName: 'QuantCurb',
    locale: 'en_US',
    images: [
      {
        url: 'https://quantcurb.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'QuantCurb: free US financial calculators'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuantCurb - Free Financial Calculators',
    description: 'Free calculators for take-home pay, mortgages, taxes, and investments.',
    images: ['https://quantcurb.com/og-image.png']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  ...(siteVerification && { verification: siteVerification }),
  category: 'finance',
  creator: 'QuantCurb',
  publisher: 'QuantCurb',
  authors: [{ name: 'QuantCurb', url: 'https://quantcurb.com' }],
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  }
};

// Organization Schema for rich search results
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'QuantCurb',
  url: 'https://quantcurb.com',
  logo: 'https://quantcurb.com/logo.png',
  description: 'Free financial calculators for take-home pay, mortgages, taxes, and investments.',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    url: 'https://quantcurb.com/contact-us/'
  }
};

// WebSite Schema
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'QuantCurb',
  url: 'https://quantcurb.com',
  description: 'Free US calculators for take-home pay, taxes, mortgages, debt and retirement.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />

        {/* Consent default: a plain inline script ahead of every Google tag, so it always runs first */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              region: ${JSON.stringify(CONSENT_REGIONS)},
              wait_for_update: 500
            });
          `
          }}
        />

        {/* Google AdSense - plain <script> in <head> so it is present in the static HTML for site verification */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3959097578570952"
          crossOrigin="anonymous"
        />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {/* WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-WSKZ5JNETS" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WSKZ5JNETS');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
