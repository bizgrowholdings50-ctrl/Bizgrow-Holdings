function SummitEventDetails() {
  return (
    <>
      <div className="shrink-0 text-xs text-white/90 max-sm:text-[11px]">
        Hosted by <strong>Bizgrow Holdings Ltd</strong>
      </div>
      <div className="shrink-0 text-base text-[#d7b85b]" aria-hidden="true">
        •
      </div>
      <div className="shrink-0 text-xs text-white/90 max-sm:text-[11px]">
        <strong>Security Business Growth Summit 2027</strong> — 50+ UK security
        businesses, one room, one day
      </div>
      <div className="shrink-0 text-base text-[#d7b85b]" aria-hidden="true">
        •
      </div>
      <div className="shrink-0 text-xs text-white/90 max-sm:text-[11px]">
        Wednesday, 27 January 2027 · From 11:00 AM
      </div>
      <div className="shrink-0 text-base text-[#d7b85b]" aria-hidden="true">
        •
      </div>
      <div className="shrink-0 text-xs text-white/90 max-sm:text-[11px]">
        Marsh Way, RM13 8EU
      </div>
    </>
  );
}

export default function SummitAnnouncementMarquee({ isVisible }) {
  return (
    <section
      className={`group fixed inset-x-0 top-0 z-[110] flex h-12 will-change-transform items-center gap-4 overflow-hidden border-b border-white/15 bg-gradient-to-r from-[#12066a] via-[#1d126f] to-[#12066a] px-4 text-white shadow-[0_4px_18px_rgba(18,6,106,0.18)] transition-[transform,opacity] duration-[1000ms] ease-in-out motion-reduce:transition-none max-sm:gap-2 max-sm:px-[.65rem] ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
      }`}
      aria-label="Security Business Growth Summit 2027 announcement"
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <div
        className="min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto motion-reduce:overscroll-x-contain motion-reduce:scrollbar-thin focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
        role="region"
        tabIndex={0}
        aria-label="Summit host, headline, date, and venue"
      >
        <div className="flex w-max animate-summit-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          <div className="flex shrink-0 items-center gap-4 whitespace-nowrap pr-4 max-sm:gap-[.65rem] max-sm:pr-[.65rem]">
            <SummitEventDetails />
          </div>
          <div
            className="flex shrink-0 items-center gap-4 whitespace-nowrap pr-4 max-sm:gap-[.65rem] max-sm:pr-[.65rem] motion-reduce:hidden"
            aria-hidden="true"
          >
            <SummitEventDetails />
          </div>
        </div>
      </div>
      <a
        className="inline-flex min-h-[34px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#f1d98d] bg-white px-4 font-sans text-xs font-bold text-[#12066a] no-underline transition-colors hover:bg-white hover:text-[#997819] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:min-h-8 max-sm:gap-1 max-sm:px-[.65rem] max-sm:text-[11px]"
        href="https://www.eventbrite.com/e/security-business-growth-summit-tickets-2004382039637?aff=ebdsoporgprofile"
        target="_blank"
        rel="noopener noreferrer"
      >
        Get Summit Pass
        <span className="font-sans" aria-hidden="true">
          →
        </span>
      </a>
    </section>
  );
}
