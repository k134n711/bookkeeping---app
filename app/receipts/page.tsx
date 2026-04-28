"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import Tesseract from "tesseract.js";
import { VAT_DEFAULT, expenseCategories } from "@/lib/constants";
import { supabase } from "@/lib/supabase-browser";
import { LoadingState } from "@/components/loading-state";

function parseReceipt(raw: string) {
  const totalMatch = raw.match(/(?:total|amount)\s*[:]?\s*[rR]?\s*(\d+[\.,]\d{2})/i);
  const dateMatch = raw.match(/(\d{4}[\/\-]\d{2}[\/\-]\d{2})/);
  const lines = raw.split("\n").map((line) => line.trim()).filter(Boolean);

  return {
    supplier: lines[0] || "Unknown supplier",
    date: dateMatch?.[1]?.replaceAll("/", "-") || new Date().toISOString().slice(0, 10),
    total: Number(totalMatch?.[1]?.replace(",", ".") || 0),
    vat: 0
  };
}

export default function ReceiptsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [ocrText, setOcrText] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({
    supplier: "",
    date: new Date().toISOString().slice(0, 10),
    total: 0,
    vat: 0,
    category: "other"
  });

  function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    setFile(e.target.files?.[0] || null);
    setError("");
    setSuccess("");
  }

  async function extractText() {
    if (!file) {
      setError("Please upload a receipt image or PDF first.");
      return;
    }

    setExtracting(true);
    setError("");
    setSuccess("");

    try {
      const result = await Tesseract.recognize(file, "eng");
      setOcrText(result.data.text);
      const parsed = parseReceipt(result.data.text);
      const vatAmount = Number((parsed.total * VAT_DEFAULT).toFixed(2));
      setForm({ ...parsed, vat: vatAmount, category: "other" });
    } catch {
      setError("OCR failed. Please try a clearer image.");
    } finally {
      setExtracting(false);
    }
  }

  async function onSave(e: FormEvent) {
    e.preventDefault();
    if (!file) {
      setError("No file selected.");
      return;
    }
    if (!form.supplier || !form.date || form.total <= 0) {
      setError("Please complete supplier, date, and total amount.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You need to log in first.");
      setSaving(false);
      return;
    }

    const { data: business, error: businessError } = await supabase
      .from("businesses")
      .select("id")
      .eq("owner_id", user.id)
      .single();

    if (businessError || !business) {
      setError("Business profile not found. Please complete setup.");
      setSaving(false);
      return;
    }

    const path = `receipts/${business.id}/${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage.from("receipts").upload(path, file, { upsert: false });

    if (uploadError) {
      setError(uploadError.message);
      setSaving(false);
      return;
    }

    const { data: receipt, error: receiptError } = await supabase
      .from("receipts")
      .insert({
        business_id: business.id,
        file_path: path,
        supplier_name: form.supplier,
        expense_date: form.date,
        total_amount: form.total,
        vat_amount: form.vat,
        ocr_text: ocrText,
        reviewed: true
      })
      .select("id")
      .single();

    if (receiptError || !receipt) {
      setError(receiptError?.message || "Failed to save receipt.");
      setSaving(false);
      return;
    }

    const { error: expenseError } = await supabase.from("expenses").insert({
      business_id: business.id,
      receipt_id: receipt.id,
      category: form.category,
      supplier: form.supplier,
      expense_date: form.date,
      amount: form.total,
      vat_amount: form.vat
    });

    if (expenseError) {
      setError(expenseError.message);
      setSaving(false);
      return;
    }

    setSuccess("Receipt and expense saved successfully.");
    setSaving(false);
  }

  return (
    <div className="container-page space-y-4">
      <h1 className="text-2xl font-bold">Upload receipt</h1>
      <p className="text-sm text-slate-600">OCR extraction is always editable before saving.</p>

      <div className="card space-y-3">
        <input className="input" type="file" accept="image/*,.pdf" onChange={onFileChange} />
        <button className="btn-primary" onClick={extractText} disabled={extracting}>
          {extracting ? "Extracting text..." : "Run OCR"}
        </button>
        {extracting ? <LoadingState text="Running OCR on your receipt..." /> : null}
      </div>

      <form className="card grid gap-3 md:grid-cols-2" onSubmit={onSave}>
        <div>
          <label className="label">Supplier</label>
          <input className="input" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} />
        </div>
        <div>
          <label className="label">Date</label>
          <input
            className="input"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Total amount (R)</label>
          <input
            className="input"
            type="number"
            min="0"
            step="0.01"
            value={form.total}
            onChange={(e) => setForm({ ...form, total: Number(e.target.value) })}
          />
        </div>
        <div>
          <label className="label">VAT amount (15% default)</label>
          <input
            className="input"
            type="number"
            min="0"
            step="0.01"
            value={form.vat}
            onChange={(e) => setForm({ ...form, vat: Number(e.target.value) })}
          />
        </div>
        <div>
          <label className="label">Category</label>
          <select
            className="input"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {expenseCategories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="label">OCR text</label>
          <textarea className="input min-h-40" value={ocrText} onChange={(e) => setOcrText(e.target.value)} />
        </div>

        <div className="md:col-span-2 flex items-center gap-3">
          <button className="btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save as expense"}
          </button>
          {success ? <p className="text-sm text-green-700">{success}</p> : null}
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
        </div>
      </form>
    </div>
  );
}
