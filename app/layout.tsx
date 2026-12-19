import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import RouteGuard from "@/components/RouteGuard";
import { InstallBanner } from "@/components/pwa/InstallBanner";
import { PwaServiceWorkerRegister } from "@/components/pwa/PwaServiceWorkerRegister";

const DEFAULT_SITE_URL = "https://directcarehub.aiopenhouseconnect.com";

function resolveSiteUrl(): URL {
  const raw = (process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || "").trim();
  if (raw) {
    const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      return new URL(candidate);
    } catch {
      // Fall back to default site URL if env var is malformed
    }
  }
  return new URL(DEFAULT_SITE_URL);
}

const SITE_URL_OBJ = resolveSiteUrl();
const SITE_URL = SITE_URL_OBJ.origin;

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: true,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: SITE_URL_OBJ,
  title: {
    default: "DirectCare Hub | Self-Managed Attendant Care Automation (CILT & CSIL)",
    template: "%s | DirectCare Hub",
  },
  description:
    "Canadian self-managed attendant care payroll and compliance suite. 100% eligible for Ontario CILT and BC CSIL administrative allowances. Automated CPA 005 EFT, CRA T4/PD7A XML, and 50m geofenced shift tracking.",
  keywords: [
    "DirectCare Hub",
    "SelfCareHub",
    "Ontario CILT Direct Funding",
    "BC CSIL Program",
    "Alberta Self-Managed Care SMC",
    "Attendant Care Payroll Canada",
    "CPA 005 Direct Deposit Generator",
    "CRA T4 XML Internet File Transfer",
    "Service Canada ROE Web v2.0 XML",
    "PSW Geofenced Clock-In",
    "CILT Allocation Burn-Rate Tracker",
  ],
  authors: [{ name: "VertexAgent.io", url: "https://vertexagent.io" }],
  creator: "VertexAgent.io",
  publisher: "DirectCare Hub",
  applicationName: "SelfCareHub",
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "SelfCareHub",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: SITE_URL,
    siteName: "DirectCare Hub",
    title: "DirectCare Hub - Self-Managed Attendant Care & Payroll Automation",
    description:
      "Compliant CPA Standard 005 EFT direct deposits, CRA tax XML exports, and offline 50m geofenced attendant time-tracking for Canadian direct funding recipients.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "DirectCare Hub - SelfCareHub Interface and Compliance Console",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DirectCare Hub | Canadian Direct Funding Care Automation",
    description:
      "Automated payroll, CPA 005 bank files, CRA PD7A/T4 XML, and offline-first geofenced shift verification funded by ministry care allowances.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/favicon-180x180.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

// JSON-LD Structured Entity Graph for Search Engines & AI Crawlers
const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "DirectCare Hub",
      alternateName: ["SelfCareHub", "DirectCareHub Canada"],
      url: SITE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Windows, macOS, iOS, Android",
      description:
        "Specialized Canadian attendant care automation and compliance suite. Fully supports Ontario CILT, British Columbia CSIL, and Alberta SMC programs with automated CPA 005 direct deposits, CRA tax filing, and 50m geofenced shift runbooks.",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "CAD",
        lowPrice: "49.00",
        highPrice: "189.00",
        offerCount: "3",
        offers: [
          {
            "@type": "Offer",
            name: "Self-Manager Basic",
            price: "49.00",
            priceCurrency: "CAD",
            description: "Core scheduling, 50m Haversine GPS geofence, and CRA paystub calculations.",
          },
          {
            "@type": "Offer",
            name: "Compliance & Direct Deposit",
            price: "89.00",
            priceCurrency: "CAD",
            description: "CPA 005 EFT files, Code 201 reversals, CRA PD7A, and CILT burn-rate tracking. 100% ministry allowance eligible.",
          },
          {
            "@type": "Offer",
            name: "Bookkeeper / Agency Pro",
            price: "189.00",
            priceCurrency: "CAD",
            description: "Multi-tenant console for specialized Direct Funding bookkeepers with batch EFT exports.",
          },
        ],
      },
      featureList: [
        "Payments Canada Standard 005 (1464-byte) EFT Direct Deposit generation",
        "CPA Transaction Code 201 payment reversal recalling",
        "CRA Internet File Transfer T4 XML & Form PD7A calculation engine",
        "Service Canada Record of Employment (ROE Web v2.0) XML serialization",
        "50-meter Haversine GPS geofence shift validation",
        "IndexedDB client-side offline storage with auto-replay synchronization",
        "CILT/CSIL quarterly allocation burn-rate variance monitoring",
      ],
      areaServed: [
        { "@type": "AdministrativeArea", name: "Ontario" },
        { "@type": "AdministrativeArea", name: "British Columbia" },
        { "@type": "AdministrativeArea", name: "Alberta" },
      ],
      audience: {
        "@type": "Audience",
        audienceType: "Direct Funding Self-Managers, Attendants/PSWs, and Specialized Independent Living Bookkeepers",
      },
      creator: {
        "@type": "Organization",
        name: "VertexAgent.io",
        url: "https://vertexagent.io",
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "DirectCare Hub",
      url: SITE_URL,
      logo: `${SITE_URL}/favicon-512x512.png`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support & Program Facilitation",
        email: "luc.valade@gmail.com",
        areaServed: "CA",
        availableLanguage: ["English", "French"],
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
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen">
        <AuthProvider>
          <RouteGuard>
            <PwaServiceWorkerRegister />
            <InstallBanner />
            {children}
          </RouteGuard>
        </AuthProvider>
      </body>
    </html>
  );
}
