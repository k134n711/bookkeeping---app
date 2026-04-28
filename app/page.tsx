import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="container-page space-y-10">
      <section className="grid gap-8 rounded-2xl bg-gradient-to-r from-brand-700 to-brand-500 p-8 text-white md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold">Simple bookkeeping for South African small businesses</h1>
          <p className="mt-4 text-brand-50">
            Upload receipts, track expenses and income, send invoices, and prepare VAT-friendly monthly reports in one place.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="rounded-lg bg-white px-4 py-2 font-semibold text-brand-700" href="/auth">
              Get started
            </Link>
            <a className="rounded-lg border border-white px-4 py-2 font-semibold" href="mailto:demo@ledgerlite.co.za">
              Book a demo
            </a>
          </div>
        </div>
        <ul className="space-y-3 text-sm">
          <li>✅ VAT default set to 15% (editable)</li>
          <li>✅ OCR receipt extraction with manual review</li>
          <li>✅ Secure document storage via Supabase</li>
          <li>✅ Downloadable monthly PDF and CSV reports</li>
        </ul>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="card">
          <h2 className="text-lg font-semibold">Starter</h2>
          <p className="mt-2 text-3xl font-bold">R199/mo</p>
          <p className="mt-3 text-sm text-slate-600">For solo businesses getting organised.</p>
        </article>
        <article className="card">
          <h2 className="text-lg font-semibold">Growth</h2>
          <p className="mt-2 text-3xl font-bold">R399/mo</p>
          <p className="mt-3 text-sm text-slate-600">More invoices, team support, priority help.</p>
        </article>
        <article className="card">
          <h2 className="text-lg font-semibold">Advisor</h2>
          <p className="mt-2 text-3xl font-bold">Custom</p>
          <p className="mt-3 text-sm text-slate-600">For accounting/bookkeeping firms managing clients.</p>
        </article>
      </section>

      <footer className="text-xs text-slate-500">
        Disclaimer: This app provides bookkeeping support and does not replace professional tax advice.
      </footer>
    </div>
  );
}
