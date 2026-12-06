import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import { SmoothScroll } from "./components/shared/smooth-scroll";
import { PageLoader } from "./components/shared/page-loader";
import { RouteTransition } from "./components/shared/route-transition";
import { SpeedInsights } from "@vercel/speed-insights/next";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hasmat.vercel.app"),
  title: "Hasmat Patel | Senior Frontend Developer | 8+ Years Experience",
  description: "Hasmat Patel — Senior Frontend Developer based in Ahmedabad, India. 8+ years building responsive, accessible web applications in React, Next.js, and WordPress.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://hasmat.vercel.app/",
    siteName: "Hasmat Patel",
    title: "Hasmat Patel | Senior Frontend Developer",
    description:
      "Senior Frontend Developer based in Ahmedabad, India. 8+ years building responsive web applications in React, Next.js, and WordPress.",
    images: [
      {
        url: "/images/work/showcase/insyd.webp",
        width: 1200,
        height: 675,
        alt: "Hasmat Patel — Senior Frontend Developer & UI Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hasmat Patel | Senior Frontend Developer",
    description:
      "Senior Frontend Developer based in Ahmedabad, India. 8+ years building responsive web applications in React, Next.js, and WordPress.",
    images: ["/images/work/showcase/insyd.webp"],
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
    <html lang="en" suppressHydrationWarning>
      <body className={bricolageGrotesque.className}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:bg-black focus:text-white focus:px-4 focus:py-2 focus:rounded">
          Skip to main content
        </a>
        <PageLoader />
        <SmoothScroll />
        <Header />
        <main id="main-content" role="main">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <Footer/>
        <SpeedInsights />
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
                jobTitle: "Senior Frontend & UI Developer",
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
                sameAs: ["https://www.linkedin.com/in/hasmat-patel/"],
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
