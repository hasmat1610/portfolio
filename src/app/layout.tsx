import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hasmat Patel | Senior Frontend Developer & UI Designer | 8.8+ Years Experience",
  description: "I'm Hasmat Patel, a Senior Frontend Developer and UI Designer based in Ahmedabad, Gujarat, India. 8.8+ years of experience crafting responsive, pixel-perfect, and accessible web interfaces in React.js, Next.js, and WordPress.",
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
        <Header />
        <main id="main-content" role="main">
          {children}
        </main>
        <Footer/>
      </body>
    </html>
  );
}
