"use client";

import { useCallback, useState } from "react";
import BS10119ReadinessPopup from "@/components/BS10119ReadinessPopup";
import DiscountWelcomePopup from "@/components/DiscountWelcomePopup";

export default function WelcomePopupCoordinator() {
  const [isReadinessPopupBusy, setIsReadinessPopupBusy] = useState(true);
  const handleReadinessReady = useCallback(
    () => setIsReadinessPopupBusy(false),
    []
  );

  return (
    <>
      <BS10119ReadinessPopup
        onReady={handleReadinessReady}
        onOpenChange={setIsReadinessPopupBusy}
      />
      <DiscountWelcomePopup isReadinessPopupBusy={isReadinessPopupBusy} />
    </>
  );
}
