"use client";

import { usePathname } from "next/navigation";
import Header from "./header";
import Footer from "./footer";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isV2 = pathname?.startsWith("/v2");

  // Always keep identical Fragment slot shape so <main> & <RouteTransition> stay mounted during V1 <-> V2 switches
  return (
    <>
      {!isV2 && <Header />}
      <main id="main-content" role="main">
        {children}
      </main>
      {!isV2 && <Footer />}
    </>
  );
}
