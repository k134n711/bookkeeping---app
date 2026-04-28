import { Expense, Income, Receipt } from "./types";

export const mockExpenses: Expense[] = [
  {
    id: "e1",
    business_id: "b1",
    category: "stock",
    supplier: "Makro",
    expense_date: "2026-04-04",
    amount: 3500,
    vat_amount: 456.52,
    notes: "Wholesale inventory"
  }
];

export const mockIncome: Income[] = [
  {
    id: "i1",
    business_id: "b1",
    client_name: "Retail Customer",
    sale_date: "2026-04-07",
    amount: 6800,
    description: "April sales"
  }
];

export const mockReceipts: Receipt[] = [
  {
    id: "r1",
    business_id: "b1",
    file_path: "receipts/b1/apr-stock.jpg",
    supplier_name: "Makro",
    expense_date: "2026-04-04",
    total_amount: 3500,
    vat_amount: 456.52,
    ocr_text: "MAKRO...TOTAL R3500",
    reviewed: true,
    created_at: "2026-04-04T10:00:00Z"
  }
];
