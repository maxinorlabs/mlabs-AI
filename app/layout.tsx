import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import Script from 'next/script';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import 'lenis/dist/lenis.css';
import { METADATA_BASE, SITE_URL, buildSiteUrl } from '@/lib/site';import './globals.css';

// Firebase Hosting's CDN honours s-maxage; without this, pages are cached for a year and deploys never show up.
export const revalidate = 300;

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const faviconUrl =
  '/images/true-north-v1.webp';
const googleAnalyticsId = 'G-W4B4Z3JZLC';
const gtmId = 'GTM-NKV82HD9';

export const metadata: Metadata = {
  metadataBase: METADATA_BASE,
  title: {
    default: "Maxinor: India's Operator-Led AI Venture Studio",
    template: '%s | Maxinor',
  },
  description: "Former CXOs from Microsoft, ZEE5, Future Group and ITC help founders build, scale and raise. AI-first venture building and milestone-linked capital.",
  keywords: ['operator-led venture studio', 'AI-native', 'agentic AI', 'venture building', 'go-to-market (GTM)', 'product-market fit', 'unit economics', 'capital-efficient growth', 'Series A readiness', 'fractional CXO', 'embedded finance', 'quick commerce', 'D2C', 'B2B SaaS', 'Bharat', 'digital public infrastructure', 'venture studio India', 'Maxinor'],
  authors: [{ name: 'Maxinor', url: SITE_URL }],
  creator: 'Maxinor',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Maxinor',
    title: "Maxinor: India's Operator-Led AI Venture Studio",
    description: "Former CXOs from Microsoft, ZEE5, Future Group and ITC help founders build, scale and raise. AI-first venture building and milestone-linked capital.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: "Maxinor: India's Operator-Led AI Venture Studio" }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Maxinor: India's Operator-Led AI Venture Studio",
    description: "Former CXOs from Microsoft, ZEE5, Future Group and ITC help founders build, scale and raise. AI-first venture building and milestone-linked capital.",
    images: ['/opengraph-image'],
  },
  icons: {
    icon: faviconUrl,
    shortcut: faviconUrl,
    apple: faviconUrl,
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Maxinor',
  alternateName: 'Maxinor Venture Studio',
  url: SITE_URL,
  logo: buildSiteUrl(faviconUrl),
  description: "India's first operator-led AI venture studio. We build, scale, and back startups, SMEs, and corporates through hands-on execution, not just capital.",
  foundingDate: '2023',
  areaServed: 'IN',
  email: 'mango@mlabs.co.in',
  telephone: '+91-98119-96965',
  sameAs: [
    'https://www.linkedin.com/company/maxinor',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'mango@mlabs.co.in',
    telephone: '+91-98119-96965',
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: 'English',
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Maxinor',
  url: SITE_URL,
  description: "India's first operator-led AI venture studio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-warm-white text-navy antialiased selection:bg-brand selection:text-warm-white flex min-h-screen flex-col`}
        suppressHydrationWarning
      >
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
        {/* Google Analytics (keep alongside GTM) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${googleAnalyticsId}');
          `}
        </Script>
        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <SmoothScroll />
        <MotionProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
