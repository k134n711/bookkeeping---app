"use client";

import { mockExpenses, mockIncome } from "@/lib/mock-data";
import { generateCsv, generateMonthlyPdf } from "@/lib/report-utils";

export default function ReportsPage() {
  const incomeTotal = mockIncome.reduce((sum, row) => sum + row.amount, 0);
  const expenseTotal = mockExpenses.reduce((sum, row) => sum + row.amount, 0);
  const vatPaid = mockExpenses.reduce((sum, row) => sum + row.vat_amount, 0);
  const vatCollected = incomeTotal * 0.15;

  return (
    <div className="container-page space-y-4">
      <h1 className="text-2xl font-bold">Reports</h1>
      <section className="card grid gap-4 md:grid-cols-2">
        <article>
          <h2 className="font-semibold">Monthly profit and loss</h2>
          <p className="text-sm text-slate-600">Income: R{incomeTotal.toFixed(2)}</p>
          <p className="text-sm text-slate-600">Expenses: R{expenseTotal.toFixed(2)}</p>
          <p className="text-sm text-slate-700">Profit: R{(incomeTotal - expenseTotal).toFixed(2)}</p>
        </article>
        <article>
          <h2 className="font-semibold">VAT summary</h2>
          <p className="text-sm text-slate-600">VAT collected: R{vatCollected.toFixed(2)}</p>
          <p className="text-sm text-slate-600">VAT paid: R{vatPaid.toFixed(2)}</p>
        </article>
      </section>

      <section className="card">
        <h2 className="font-semibold">Export reports</h2>
        <div className="mt-3 flex gap-2">
          <button className="btn-primary" onClick={() => generateMonthlyPdf("2026-04", mockExpenses, mockIncome)}>
            Export PDF
          </button>
          <button className="btn-secondary" onClick={() => generateCsv(mockExpenses, mockIncome)}>
            Export CSV
          </button>
        </div>
      </section>
    </div>
  );
}
