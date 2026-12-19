import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Space_Mono } from "next/font/google";
import "./globals.css";
import LayoutShell from "./components/layout/layout-shell";
import { SmoothScroll } from "./components/shared/smooth-scroll";
import { PageLoader } from "./components/shared/page-loader";
import { RouteTransition } from "./components/shared/route-transition";
import { VersionSwitcher } from "./components/shared/version-switcher";
import { Analytics } from "@vercel/analytics/next";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hasmat.vercel.app"),
  title: "Hasmat Patel | Senior Frontend Developer | 8+ Years Experience",
  description:
    "Hasmat Patel — Senior Frontend Developer based in Ahmedabad, India. 8+ years building responsive, accessible web applications in React, Next.js, and WordPress.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://hasmat.vercel.app/",
    siteName: "Hasmat Patel",
    title: "Hasmat Patel | Senior Frontend Developer",
    description:
      "Senior Frontend Developer based in Ahmedabad, India. 8+ years building responsive, accessible web applications in React, Next.js, and WordPress.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasmat Patel | Senior Frontend Developer",
    description:
      "Senior Frontend Developer based in Ahmedabad, India. 8+ years building responsive, accessible web applications in React, Next.js, and WordPress.",
  },
  keywords: [
    "Hasmat Patel",
    "UI Developer",
    "Frontend Developer",
    "UI/UX Designer",
    "React.js",
    "Next.js",
    "HTML5 CSS3",
    "Tailwind CSS",
    "Bootstrap",
    "Responsive Web Design",
    "Web Accessibility",
    "Performance Optimization",
    "Portfolio"
  ],
  authors: [
    { name: "Hasmat Patel" }
  ],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${instrumentSerif.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body className={bricolageGrotesque.className}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-black focus:text-white focus:px-4 focus:py-2 focus:rounded">
          Skip to main content
        </a>
        <PageLoader />
        <SmoothScroll />
        <LayoutShell>
          <RouteTransition>{children}</RouteTransition>
        </LayoutShell>
        <VersionSwitcher />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              url: "https://hasmat.vercel.app/",
              name: "Hasmat Patel",
              author: {
                "@type": "Person",
                name: "Hasmat Patel",
                url: "https://hasmat.vercel.app/",
                jobTitle: "Senior Frontend Developer",
                worksFor: {
                  "@type": "Organization",
                  name: "ManekTech",
                },
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Ahmedabad",
                  addressRegion: "Gujarat",
                  addressCountry: "IN",
                },
                sameAs: [
                  "https://github.com/hasmat1610",
                  "https://www.linkedin.com/in/hasmat-patel/",
                ],
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
