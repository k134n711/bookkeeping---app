"use client";

import { FormEvent, useMemo, useState } from "react";
import { mockIncome } from "@/lib/mock-data";

export default function IncomePage() {
  const [rows, setRows] = useState(mockIncome);
  const [form, setForm] = useState({ client_name: "", sale_date: "", amount: 0, description: "" });

  const total = useMemo(() => rows.reduce((sum, row) => sum + row.amount, 0), [rows]);

  function addRow(e: FormEvent) {
    e.preventDefault();
    if (!form.client_name || !form.sale_date || form.amount <= 0) return;

    setRows((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        business_id: "b1",
        client_name: form.client_name,
        sale_date: form.sale_date,
        amount: form.amount,
        description: form.description
      }
    ]);
    setForm({ client_name: "", sale_date: "", amount: 0, description: "" });
  }

  return (
    <div className="container-page space-y-4">
      <h1 className="text-2xl font-bold">Income</h1>
      <section className="card">
        <h2 className="text-lg font-semibold">Record sales/income</h2>
        <form className="mt-3 grid gap-3 md:grid-cols-4" onSubmit={addRow}>
          <input className="input" placeholder="Client" value={form.client_name} onChange={(e) => setForm({ ...form, client_name: e.target.value })} />
          <input className="input" type="date" value={form.sale_date} onChange={(e) => setForm({ ...form, sale_date: e.target.value })} />
          <input className="input" type="number" step="0.01" min="0" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} />
          <input className="input" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button className="btn-primary md:col-span-4">Save income</button>
        </form>
      </section>

      <section className="card">
        <p className="text-sm text-slate-600">Monthly income total</p>
        <p className="text-2xl font-bold">R{total.toFixed(2)}</p>
      </section>
    </div>
  );
}
