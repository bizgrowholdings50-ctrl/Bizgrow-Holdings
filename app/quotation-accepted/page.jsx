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
          <section className="text-center">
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
              Thank you for accepting our quotation. We&apos;re delighted to
              be working with you!
              <br />
              Our team will be in touch shortly to confirm your preferred
              payment option and send your invoice.
            </p>
          </section>
           </div>

        <div className="flex items-center justify-between gap-3 bg-[#12066a] px-5 py-3 text-[9px] font-bold uppercase tracking-[0.15em] text-white sm:px-10 sm:text-[10px] sm:tracking-[0.22em]">
          <span>UK Registered Agency</span>
          <span>London, UK</span>
        </div>
      </div>
    </main>
  );
}
