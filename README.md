# LedgerLite SA (MVP)

A full-stack bookkeeping web app MVP for South African small businesses, built with Next.js + Tailwind + Supabase.

## Features

- Email/password signup and login with Supabase Auth.
- Business profile setup on signup.
- Receipt upload with OCR extraction using `tesseract.js`.
- Manual review/edit of OCR fields before saving.
- Save receipt proof to Supabase Storage and linked expense record to database.
- Dashboard cards for income, expenses, estimated profit, and VAT summary.
- Monthly report exports to PDF/CSV.
- Additional pages for expenses, income, invoices, reports, settings, privacy, and terms.

## Tech stack

- **Frontend:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS
- **Backend / DB:** Supabase
- **Auth:** Supabase Auth
- **Storage:** Supabase Storage
- **OCR:** Tesseract.js
- **PDF:** jsPDF

## Getting started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> Never expose service role keys in frontend code.

### 3) Set up Supabase database + RLS

1. Open your Supabase project SQL editor.
2. Run `supabase/schema.sql`.
3. Create a storage bucket named `receipts`.
4. Add storage policies so authenticated users only access their business-owned files.

### 4) Run development server

```bash
npm run dev
```

Open http://localhost:3000.

## MVP flow implemented

1. User signs up on `/auth`.
2. User creates business profile during signup.
3. User uploads receipt on `/receipts`.
4. OCR extracts text and attempts supplier/date/total detection.
5. User reviews/edits OCR fields.
6. App uploads receipt file and saves linked receipt + expense rows.
7. User views summary on `/dashboard` and can export monthly report on `/reports`.

## Security and compliance notes

- RLS policies included for business-scoped access control.
- App uses Supabase anon key only on frontend.
- Includes privacy, terms, and tax-advice disclaimer pages.

## Future improvements

- Replace mock data in dashboard/reports with live Supabase queries.
- Add robust OCR parsing for South African receipt formats.
- Add invoice line items UI with DB persistence.
- Add accountant role permissions.
- Add Cypress and unit tests.
