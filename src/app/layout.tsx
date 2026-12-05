import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme-provider";
import SmoothScroll from "./components/motion/smooth-scroll";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Hasmat Patel | Senior Frontend & UI Developer | 8.8+ Years Experience",
  description:
    "Portfolio of Hasmat Patel, Senior Frontend & UI Developer with over 8.8 years of experience building React, Next.js, Astro, and WordPress applications with Figma design systems and 90+ PageSpeed scores.",
  keywords: [
    "Hasmat Patel",
    "Senior Frontend Developer",
    "Senior UI Developer",
    "React.js",
    "Next.js",
    "Astro",
    "TypeScript",
    "Tailwind CSS",
    "WordPress",
    "Figma MCP",
    "Design Systems",
    "WCAG Accessibility",
  ],
  authors: [{ name: "Hasmat Patel" }],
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
      suppressHydrationWarning
      className={`${bricolageGrotesque.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] antialiased">
        <ThemeProvider>
          <SmoothScroll>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg)]"
            >
              Skip to main content
            </a>
            <Header />
            <main id="main-content" role="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
