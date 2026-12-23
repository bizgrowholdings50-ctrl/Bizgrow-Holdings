"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/Cursor";
import EndorsalScript from "@/components/EndorsalScript";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ReferralTracker from "@/components/ReferralTracker";
import ScorecardSideCta from "@/components/ScorecardSideCta";
import WelcomePopupCoordinator from "@/components/WelcomePopupCoordinator";

const isProduction = process.env.NODE_ENV === "production";

export default function RouteAwareSiteChrome({ children }) {
  const pathname = usePathname();

  if (pathname === "/quotation-accepted") {
    return children;
  }

  return (
    <>
      {isProduction && <EndorsalScript />}
      <ReferralTracker />
      <CustomCursor />
      <div className="relative w-full">
        <SiteHeader />
        <SmoothScroll>{children}</SmoothScroll>
        <Footer />
      </div>
      <WhatsAppWidget />
      <ScorecardSideCta />
      <WelcomePopupCoordinator />
    </>
  );
}
