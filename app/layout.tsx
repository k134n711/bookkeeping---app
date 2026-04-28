import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LedgerLite SA",
  description: "Bookkeeping web app for South African small businesses"
};

const navItems = [
  ["Dashboard", "/dashboard"],
  ["Receipts", "/receipts"],
  ["Expenses", "/expenses"],
  ["Income", "/income"],
  ["Invoices", "/invoices"],
  ["Reports", "/reports"],
  ["Settings", "/settings"]
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-slate-200 bg-white">
          <div className="container-page flex items-center justify-between py-4">
            <Link href="/" className="text-lg font-bold text-brand-700">
              LedgerLite SA
            </Link>
            <nav className="hidden gap-4 md:flex">
              {navItems.map(([label, href]) => (
                <Link key={href} href={href} className="text-sm text-slate-700 hover:text-brand-700">
                  {label}
                </Link>
              ))}
            </nav>
            <Link href="/auth" className="btn-secondary">
              Log in
            </Link>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
