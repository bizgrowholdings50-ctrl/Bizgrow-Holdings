import Link from "next/link";
import { Check } from "lucide-react";

export const metadata = {
  title: "Your Call Is Confirmed | BizGrow Holdings",
  description:
    "Your call with BizGrow Holdings is confirmed. Check your email for the calendar invite and meeting link.",
};

export default function ThankYouPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-16 sm:px-6">
      <section className="w-full max-w-2xl rounded-3xl border border-slate-100 bg-white px-6 py-12 text-center shadow-xl shadow-[#12066a]/5 sm:px-12 sm:py-16">
        <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <Check aria-hidden="true" size={34} strokeWidth={3} />
        </div>

        <p className="mb-3 text-xs font-black uppercase tracking-[0.3em] text-[#997819]">
          Booking complete
        </p>
        <h1 className="mb-5 text-3xl font-black tracking-tight text-[#12066a] sm:text-5xl">
          Your Call Is Confirmed!
        </h1>
        <p className="mx-auto mb-9 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
          Thank you for booking with BizGrow Holdings. Please check your email
          for the calendar invite and meeting link.
        </p>

        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#12066a] px-8 py-3 text-sm font-bold text-white transition-colors hover:bg-[#997819] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#997819] focus-visible:ring-offset-2"
        >
          Back to Homepage
        </Link>
      </section>
    </main>
  );
}
