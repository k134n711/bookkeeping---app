import { jsPDF } from "jspdf";
import { Expense, Income } from "./types";

export function generateMonthlyPdf(month: string, expenses: Expense[], income: Income[]) {
  const doc = new jsPDF();
  const incomeTotal = income.reduce((sum, i) => sum + i.amount, 0);
  const expenseTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const vatPaid = expenses.reduce((sum, e) => sum + e.vat_amount, 0);
  const vatCollected = incomeTotal * 0.15;

  doc.setFontSize(18);
  doc.text(`LedgerLite SA Monthly Report: ${month}`, 14, 20);
  doc.setFontSize(12);
  doc.text(`Income: R${incomeTotal.toFixed(2)}`, 14, 40);
  doc.text(`Expenses: R${expenseTotal.toFixed(2)}`, 14, 48);
  doc.text(`Estimated Profit: R${(incomeTotal - expenseTotal).toFixed(2)}`, 14, 56);
  doc.text(`VAT Collected: R${vatCollected.toFixed(2)}`, 14, 64);
  doc.text(`VAT Paid: R${vatPaid.toFixed(2)}`, 14, 72);

  doc.save(`monthly-report-${month}.pdf`);
}

export function generateCsv(expenses: Expense[], income: Income[]) {
  const rows = [
    ["type", "date", "party", "amount", "vat"],
    ...income.map((row) => ["income", row.sale_date, row.client_name, row.amount, ""]),
    ...expenses.map((row) => ["expense", row.expense_date, row.supplier, row.amount, row.vat_amount])
  ];

  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "bookkeeping-export.csv";
  link.click();
}
