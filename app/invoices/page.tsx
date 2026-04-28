"use client";

import { FormEvent, useState } from "react";
import { jsPDF } from "jspdf";

type Invoice = {
  client: string;
  dueDate: string;
  description: string;
  amount: number;
  vat: number;
  paid: boolean;
};

export default function InvoicesPage() {
  const [invoice, setInvoice] = useState<Invoice>({
    client: "",
    dueDate: "",
    description: "",
    amount: 0,
    vat: 15,
    paid: false
  });
  const [message, setMessage] = useState("");

  function generatePdf() {
    const subtotal = invoice.amount;
    const vatAmount = subtotal * (invoice.vat / 100);
    const total = subtotal + vatAmount;
    const doc = new jsPDF();
    doc.text("Tax Invoice", 14, 20);
    doc.text(`Client: ${invoice.client}`, 14, 30);
    doc.text(`Description: ${invoice.description}`, 14, 38);
    doc.text(`Due date: ${invoice.dueDate}`, 14, 46);
    doc.text(`Subtotal: R${subtotal.toFixed(2)}`, 14, 56);
    doc.text(`VAT (${invoice.vat}%): R${vatAmount.toFixed(2)}`, 14, 64);
    doc.text(`Total: R${total.toFixed(2)}`, 14, 72);
    doc.save(`invoice-${Date.now()}.pdf`);
    setMessage("Invoice PDF generated.");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!invoice.client || !invoice.dueDate || invoice.amount <= 0) {
      setMessage("Please fill in required fields.");
      return;
    }
    setMessage(`Invoice saved as ${invoice.paid ? "paid" : "unpaid"}.`);
  }

  return (
    <div className="container-page space-y-4">
      <h1 className="text-2xl font-bold">Invoices</h1>
      <form className="card grid gap-3 md:grid-cols-2" onSubmit={onSubmit}>
        <div>
          <label className="label">Client details</label>
          <input className="input" value={invoice.client} onChange={(e) => setInvoice({ ...invoice, client: e.target.value })} />
        </div>
        <div>
          <label className="label">Due date</label>
          <input className="input" type="date" value={invoice.dueDate} onChange={(e) => setInvoice({ ...invoice, dueDate: e.target.value })} />
        </div>
        <div>
          <label className="label">Line item description</label>
          <input className="input" value={invoice.description} onChange={(e) => setInvoice({ ...invoice, description: e.target.value })} />
        </div>
        <div>
          <label className="label">Line item amount</label>
          <input className="input" type="number" min="0" step="0.01" value={invoice.amount} onChange={(e) => setInvoice({ ...invoice, amount: Number(e.target.value) })} />
        </div>
        <div>
          <label className="label">VAT %</label>
          <input className="input" type="number" min="0" step="0.01" value={invoice.vat} onChange={(e) => setInvoice({ ...invoice, vat: Number(e.target.value) })} />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={invoice.paid} onChange={(e) => setInvoice({ ...invoice, paid: e.target.checked })} />
          Mark as paid
        </label>
        <div className="md:col-span-2 flex gap-2">
          <button className="btn-primary">Save invoice</button>
          <button type="button" className="btn-secondary" onClick={generatePdf}>
            Generate invoice PDF
          </button>
        </div>
        {message ? <p className="md:col-span-2 text-sm text-slate-600">{message}</p> : null}
      </form>
    </div>
  );
}
