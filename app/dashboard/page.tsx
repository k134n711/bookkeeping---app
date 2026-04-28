import { EmptyState } from "@/components/empty-state";
import { SummaryCard } from "@/components/summary-card";
import { mockExpenses, mockIncome, mockReceipts } from "@/lib/mock-data";

export default function DashboardPage() {
  const incomeTotal = mockIncome.reduce((sum, i) => sum + i.amount, 0);
  const expenseTotal = mockExpenses.reduce((sum, e) => sum + e.amount, 0);
  const vatPaid = mockExpenses.reduce((sum, e) => sum + e.vat_amount, 0);
  const vatCollected = incomeTotal * 0.15;

  return (
    <div className="container-page space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Monthly income" value={`R${incomeTotal.toFixed(2)}`} />
        <SummaryCard label="Monthly expenses" value={`R${expenseTotal.toFixed(2)}`} />
        <SummaryCard label="Estimated profit" value={`R${(incomeTotal - expenseTotal).toFixed(2)}`} />
        <SummaryCard label="VAT summary" value={`R${(vatCollected - vatPaid).toFixed(2)}`} helper="Collected - Paid" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card">
          <h2 className="text-lg font-semibold">Recent receipts</h2>
          {mockReceipts.length ? (
            <ul className="mt-3 space-y-2 text-sm">
              {mockReceipts.map((receipt) => (
                <li key={receipt.id} className="rounded border border-slate-200 p-2">
                  {receipt.supplier_name} — {receipt.expense_date} — R{receipt.total_amount.toFixed(2)}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No receipts yet" description="Upload your first receipt to get started." />
          )}
        </section>

        <section className="card">
          <h2 className="text-lg font-semibold">Recent invoices</h2>
          <EmptyState title="No invoices yet" description="Create an invoice to track customer payments." />
        </section>
      </div>
    </div>
  );
}
