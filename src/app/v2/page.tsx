import type { Metadata } from "next";
import { V2AboutExperience } from "../components/v2/v2-about-experience";
import { V2Disciplines } from "../components/v2/v2-disciplines";
import { V2Faq } from "../components/v2/v2-faq";
import { V2Footer } from "../components/v2/v2-footer";
import { V2Header } from "../components/v2/v2-header";
import { V2HeroWheel } from "../components/v2/v2-hero-wheel";
import { V2Process } from "../components/v2/v2-process";
import { V2RecentGrid } from "../components/v2/v2-recent-grid";

export const metadata: Metadata = {
  title: "Hasmat Patel — UI Designer & Frontend Developer",
  description:
    "Personal portfolio of Hasmat Patel — UI Designer & Frontend Developer in Ahmedabad with 8+ years building responsive React.js, Next.js, and custom WordPress interfaces.",
  alternates: {
    canonical: "/v2",
  },
};

export default function Version2Page() {
  return (
    <div className="bg-[#f6f3ec] text-[#161513] min-h-screen">
      <V2Header />
      <V2HeroWheel />
      <V2Disciplines />
      <V2RecentGrid />
      <V2Process />
      <V2AboutExperience />
      <V2Faq />
      <V2Footer />
    </div>
  );
}
