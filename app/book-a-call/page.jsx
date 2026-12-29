import BookingCalendarTabs from "./BookingCalendarTabs";

export const metadata = {
  title: "Book a Call | BizGrow Holdings",
  description:
    "Choose a discovery, renewal and audit, onboarding kickoff, or BS10119 consultation call with BizGrow Holdings.",
};

export default function BookACallPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-20 mt-20 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#997819]">
            Let&apos;s talk
          </p>
          <h1 className="mb-5 text-4xl font-black tracking-tight text-[#12066a] sm:text-5xl md:text-6xl">
            Book a Call
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Choose the call that best fits your needs and find a time that works
            for you.
          </p>
        </header>

        <BookingCalendarTabs />
      </div>
    </main>
  );
}
