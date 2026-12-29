"use client";

import { useState } from "react";
import Script from "next/script";

const calendars = [
  {
    id: "discovery",
    label: "Discovery Call",
    src: "https://api.leadconnectorhq.com/widget/booking/4X6P66qN2TnV0kHur34N",
    iframeId: "4X6P66qN2TnV0kHur34N_1798018282744",
  },
  {
    id: "renewal",
    label: "Renewal & Audit Call",
    src: "https://api.leadconnectorhq.com/widget/booking/95Aq6UK0KoXphHNjXn4d",
    iframeId: "95Aq6UK0KoXphHNjXn4d_1798018309722",
  },
  {
    id: "onboarding",
    label: "Onboarding Kickoff Call",
    src: "https://api.leadconnectorhq.com/widget/booking/CLzWhtuuWXLw31xRkBb2",
    iframeId: "CLzWhtuuWXLw31xRkBb2_1798018341629",
  },
  {
    id: "bs10119",
    label: "BS10119 Leads",
    src: "https://api.leadconnectorhq.com/widget/booking/DbbgXQVxBIKzc5TwwpQI",
    iframeId: "DbbgXQVxBIKzc5TwwpQI_1798445688846",
  },
];

export default function BookingCalendarTabs() {
  const [activeCalendar, setActiveCalendar] = useState("discovery");

  return (
    <>
      <div
        aria-label="Choose a call type"
        className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        role="tablist"
      >
        {calendars.map((calendar) => {
          const isActive = activeCalendar === calendar.id;

          return (
            <button
              key={calendar.id}
              id={`${calendar.id}-tab`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${calendar.id}-panel`}
              onClick={() => setActiveCalendar(calendar.id)}
              className={`rounded-xl border px-5 py-4 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#997819] focus-visible:ring-offset-2 sm:text-base ${
                isActive
                  ? "border-[#12066a] bg-[#12066a] text-white shadow-lg shadow-[#12066a]/15"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#997819] hover:text-[#12066a]"
              }`}
            >
              {calendar.label}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-[#12066a]/5">
        {calendars.map((calendar) => {
          const isActive = activeCalendar === calendar.id;

          return (
            <section
              key={calendar.id}
              id={`${calendar.id}-panel`}
              role="tabpanel"
              aria-labelledby={`${calendar.id}-tab`}
              hidden={!isActive}
              className="min-h-[620px] p-2 sm:min-h-[680px] sm:p-4"
            >
              <iframe
                src={calendar.src}
                allow="payment"
                style={{ width: "100%", border: "none", overflow: "hidden" }}
                scrolling="no"
                id={calendar.iframeId}
                title={calendar.label}
                className="block min-h-[610px] w-full sm:min-h-[660px]"
              />
            </section>
          );
        })}
      </div>

      <Script
        src="https://link.msgsndr.com/js/form_embed.js"
        type="text/javascript"
        strategy="afterInteractive"
      />
    </>
  );
}
