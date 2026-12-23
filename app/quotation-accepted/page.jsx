import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Quotation Accepted | BizGrow Holdings",
  description:
    "Thank you for accepting your quotation. BizGrow Holdings looks forward to supporting you all the way to certification.",
  robots: {
    index: false,
    follow: false,
  },
};

const getQueryValue = (value, fallback = "") => {
  if (typeof value !== "string") return fallback;
  return value.trim().slice(0, 160) || fallback;
};

export default async function QuotationAcceptedPage({ searchParams }) {
  const params = await searchParams;
  const name = getQueryValue(params?.name);
  const company = getQueryValue(params?.company);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 mt-26 text-slate-800 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white shadow-[0_24px_70px_rgba(18,6,106,0.10)]">
        <header className="flex items-center justify-between gap-4 px-5 py-5 sm:px-10 sm:py-6">
          
          <span className="mx-auto text-[10px] font-black uppercase tracking-[0.16em] text-[#997819] sm:text-xs sm:tracking-[0.24em]">
            Quotation Accepted
          </span>
        </header>

        <div className="h-[3px] bg-gradient-to-r from-[#12066a] via-[#12066a] to-[#997819]" />

        <div className="px-5 py-9 sm:px-10 sm:py-12">
          <section className="mb-9 text-center sm:mb-11">
            <p className="mb-3 text-[10px] font-black uppercase tracking-[0.3em] text-[#997819] sm:text-xs">
              Welcome Aboard
            </p>
            <h1 className="mb-4 text-3xl font-black leading-tight tracking-tight text-[#12066a] sm:text-5xl">
              Thank you for choosing{" "}
              <span className="text-[#997819]">BizGrow</span>
            </h1>
            {(name || company) && (
              <p className="mb-3 text-sm font-semibold text-[#12066a] sm:text-base">
                Welcome{name ? `, ${name}` : ""}
                {company ? ` — ${company}` : ""}.
              </p>
            )}
            <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Thank you for accepting your quotation. We&apos;re delighted to
              be working with you and look forward to supporting you all the
              way to certification.
            </p>
          </section>

          <section
            aria-label="Quotation summary"
            className="mb-10 grid grid-cols-2 overflow-hidden rounded-2xl bg-[#12066a] text-white sm:mb-12"
          >
            <div className="min-w-0 px-4 py-5 sm:px-8 sm:py-7">
              <p className="mb-2 text-[9px] font-black uppercase tracking-[0.18em] text-[#d6b75f] sm:text-[10px] sm:tracking-[0.25em]">
                Certifications
              </p>
              <p className="break-words text-sm font-bold leading-relaxed sm:text-lg">
                Applicable accreditation / certification scope as confirmed in
                your quotation.
              </p>
            </div>
            <div className="min-w-0 border-l border-white/15 px-4 py-5 sm:px-8 sm:py-7">
              <p className="mb-2 text-[9px] font-black uppercase tracking-[0.18em] text-[#d6b75f] sm:text-[10px] sm:tracking-[0.25em]">
                Investment
              </p>
              <p className="break-words text-sm font-bold leading-relaxed sm:text-lg">
                Confirmed in your quotation (exclusive of VAT unless stated
                otherwise).
              </p>
            </div>
          </section>

          <section className="mb-9 sm:mb-11">
            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#997819]">
              What Happens Next
            </p>
            <h2 className="mb-5 text-2xl font-black tracking-tight text-[#12066a] sm:text-3xl">
              Your next steps
            </h2>

            <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-4 sm:px-7">
              <article className="flex gap-4 py-5 sm:gap-5 sm:py-6">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#997819] text-sm font-black text-white">
                  1
                </span>
                <div>
                  <h3 className="mb-1 text-base font-bold text-[#12066a] sm:text-lg">
                    Payment and Invoice
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">
                    Our team will be in touch shortly to confirm your preferred
                    payment option and send your invoice.
                  </p>
                </div>
              </article>

              <article className="flex gap-4 py-5 sm:gap-5 sm:py-6">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#997819] text-sm font-black text-white">
                  2
                </span>
                <div>
                  <h3 className="mb-1 text-base font-bold text-[#12066a] sm:text-lg">
                    Your Onboarding Meeting
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">
                    Once payment is confirmed, we&apos;ll invite you to book
                    your onboarding meeting, where we agree your project plan,
                    timeline and milestones.
                  </p>
                </div>
              </article>

              <article className="flex gap-4 py-5 sm:gap-5 sm:py-6">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#997819] text-sm font-black text-white">
                  3
                </span>
                <div>
                  <h3 className="mb-1 text-base font-bold text-[#12066a] sm:text-lg">
                    Your Dedicated Project Manager
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">
                    You&apos;ll be introduced to your named project manager
                    and added to a WhatsApp project group for quick updates and
                    document requests.
                  </p>
                </div>
              </article>
            </div>
          </section>

          <footer className="border-t border-slate-100">
            <p className="mb-5 text-sm leading-6 text-slate-600">
              If you have any questions in the meantime, please contact our
              team and we&apos;ll be happy to help.
            </p>
            <div className="mb-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#12066a]/20 px-6 py-2.5 text-sm font-bold text-[#12066a] transition-colors hover:border-[#12066a] hover:bg-[#12066a] hover:text-white"
              >
                Back to Home
              </Link>
              <Link
                href="/book-a-call"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#997819]/40 px-6 py-2.5 text-sm font-bold text-[#997819] transition-colors hover:border-[#997819] hover:bg-[#997819] hover:text-white"
              >
                Book a Call
              </Link>
            </div>
          
          </footer>
        </div>

        <div className="flex items-center justify-between gap-3 bg-[#12066a] px-5 py-3 text-[9px] font-bold uppercase tracking-[0.15em] text-white sm:px-10 sm:text-[10px] sm:tracking-[0.22em]">
          <span>UK Registered Agency</span>
          <span>London, UK</span>
        </div>
      </div>
    </main>
  );
}
