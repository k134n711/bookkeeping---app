export type VatRate = 0 | 15;

export interface Business {
  id: string;
  owner_id: string;
  name: string;
  registration_number?: string;
  vat_vendor: boolean;
  vat_number?: string;
  contact_email?: string;
  contact_phone?: string;
  created_at: string;
}

export interface Receipt {
  id: string;
  business_id: string;
  file_path: string;
  supplier_name: string;
  expense_date: string;
  total_amount: number;
  vat_amount: number;
  ocr_text: string;
  reviewed: boolean;
  created_at: string;
}

export interface Expense {
  id: string;
  business_id: string;
  receipt_id?: string;
  category: string;
  supplier: string;
  expense_date: string;
  amount: number;
  vat_amount: number;
  notes?: string;
}

export interface Income {
  id: string;
  business_id: string;
  client_name: string;
  sale_date: string;
  amount: number;
  description?: string;
}

export interface Invoice {
  id: string;
  business_id: string;
  client_id: string;
  invoice_number: string;
  issue_date: string;
  due_date: string;
  subtotal: number;
  vat_amount: number;
  total: number;
  status: "paid" | "unpaid";
}
