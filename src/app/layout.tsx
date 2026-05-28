import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tryveloz.ai"),
  title: {
    default: "Veloz | AI Visibility for Growth Stage Brands",
    template: "%s | Veloz",
  },
  description:
    "Your buyers research for weeks before they buy. AI is now the filter that picks the shortlist. Veloz builds the content system that gets your brand recommended by ChatGPT, Google AI Overviews, Claude, and Perplexity.",
  keywords: [
    "AI visibility",
    "AEO",
    "AI search optimization",
    "answer engine optimization",
    "content systems",
    "growth systems",
    "AI recommendations",
    "ChatGPT visibility",
    "AI visibility for growth stage brands",
    "B2B SaaS marketing",
  ],
  authors: [{ name: "Veloz", url: "https://tryveloz.ai" }],
  creator: "Veloz",
  publisher: "Veloz",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  alternates: {
    canonical: "https://tryveloz.ai",
  },
  openGraph: {
    title: "Veloz | AI Visibility for Growth Stage Brands",
    description:
      "Your buyers research for weeks before they buy. AI is now the filter that picks the shortlist. Veloz builds the content system that gets your brand recommended by ChatGPT, Google AI Overviews, Claude, and Perplexity.",
    url: "https://tryveloz.ai",
    siteName: "Veloz",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veloz | AI Visibility for Growth Stage Brands",
    description:
      "Your buyers research for weeks before they buy. AI is now the filter that picks the shortlist. Veloz builds the content system that gets your brand recommended by ChatGPT, Google AI Overviews, Claude, and Perplexity.",
    creator: "@tryveloz",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/* ─── JSON-LD Structured Data ─── */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Veloz",
  url: "https://tryveloz.ai",
  logo: "https://tryveloz.ai/logo-light.png",
  description:
    "AI visibility and content systems for growth stage brands. We build the content engine that gets your brand recommended by ChatGPT, Google AI Overviews, Claude, and Perplexity.",
  email: "brian@tryveloz.ai",
  founder: {
    "@type": "Person",
    name: "Brian Colivet",
  },
  sameAs: ["https://www.linkedin.com/company/veloz-site/"],
  contactPoint: {
    "@type": "ContactPoint",
    email: "brian@tryveloz.ai",
    contactType: "sales",
    availableLanguage: "English",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Veloz",
  alternateName: ["Veloz AI", "TryVeloz"],
  url: "https://tryveloz.ai",
  description:
    "AI visibility and content systems for growth stage brands. We build the content engine that gets your brand recommended by ChatGPT, Google AI Overviews, Claude, and Perplexity.",
  publisher: {
    "@type": "Organization",
    name: "Veloz",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI Visibility and Growth Systems",
  provider: {
    "@type": "Organization",
    name: "Veloz",
    url: "https://tryveloz.ai",
  },
  description:
    "Done for you content systems that get growth stage brands recommended by AI search platforms including ChatGPT, Claude, Perplexity, and Google AI Overviews.",
  serviceType: "Marketing Services",
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Veloz Engagements",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Brand Visibility Sprint",
        description:
          "A focused audit, competitive analysis, and action plan. Delivered in 14 days.",
        price: "5796",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "5796",
          priceCurrency: "USD",
          unitText: "one-off",
        },
      },
      {
        "@type": "Offer",
        name: "Growth System",
        description:
          "Your compounding content and visibility engine with AI visibility strategy, AEO content production, and monthly reporting.",
        price: "6968",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: "6968",
          priceCurrency: "USD",
          unitText: "month",
          referenceQuantity: {
            "@type": "QuantitativeValue",
            value: "1",
            unitCode: "MON",
          },
        },
      },
      {
        "@type": "Offer",
        name: "Embedded Growth",
        description:
          "Everything in the Growth System with deeper integration, dedicated content team, custom workflows, and weekly strategy reviews.",
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What kind of companies do you work with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work with growth stage brands in high trust categories, from B2B SaaS to automotive, financial services, healthcare, and real estate. These are markets where buyers research for weeks and the right content at the right moment determines the sale.",
      },
    },
    {
      "@type": "Question",
      name: "What is AI visibility and why does it matter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AI visibility refers to how your brand and content appear in AI-powered search and recommendation systems like ChatGPT, Claude, Perplexity, and Google AI Overviews. As more buyers use these tools to research and evaluate software, being discoverable and accurately represented in AI responses is becoming as important as traditional SEO.",
      },
    },
    {
      "@type": "Question",
      name: "How is this different from a traditional content agency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Traditional agencies produce content. We build systems. That means strategy, editorial infrastructure, workflows, and content that is specifically optimized to perform across both traditional search and AI environments. The result is a compounding asset, not a set of deliverables that expire.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to see results?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Brand Visibility Sprint delivers a complete audit and action plan within 14 days. For ongoing Growth System engagements, most clients see measurable improvements in AI visibility within the first 60 to 90 days, with compounding gains over time as the system matures.",
      },
    },
    {
      "@type": "Question",
      name: "Do you require long-term contracts?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. All engagements are month-to-month. We believe in earning your business every month through results, not locking you into long-term commitments.",
      },
    },
    {
      "@type": "Question",
      name: "What does the onboarding process look like?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We start with a strategy call to understand your goals, competitive landscape, and current content infrastructure. From there, we build your brand foundation, map your content architecture, and begin executing within the first two weeks.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2PSLPWFW4N"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2PSLPWFW4N');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
