"use client";

import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase-browser";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [vatVendor, setVatVendor] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSignup(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const { data, error: signUpError } = await supabase.auth.signUp({ email, password });
    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    const userId = data.user?.id;
    if (userId && businessName.trim()) {
      const { error: profileError } = await supabase.from("businesses").insert({
        owner_id: userId,
        name: businessName,
        vat_vendor: vatVendor
      });
      if (profileError) {
        setError(profileError.message);
      }
    }

    setMessage("Account created. Check your email to confirm your account.");
    setLoading(false);
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    setMessage("Logged in. Go to dashboard.");
    setLoading(false);
  }

  return (
    <div className="container-page max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">Sign up or log in</h1>
      <p className="text-sm text-slate-600">Create your account and complete your business profile.</p>
      <form className="card space-y-3" onSubmit={handleSignup}>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Password</label>
          <input
            className="input"
            type="password"
            minLength={8}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label className="label">Business name</label>
          <input
            className="input"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={vatVendor} onChange={(e) => setVatVendor(e.target.checked)} />
          VAT registered vendor
        </label>
        <div className="flex gap-2">
          <button className="btn-primary" disabled={loading} type="submit">
            {loading ? "Please wait..." : "Sign up"}
          </button>
          <button className="btn-secondary" disabled={loading} type="button" onClick={handleLogin}>
            Log in
          </button>
        </div>
        {message && <p className="text-sm text-green-700">{message}</p>}
        {error && <p className="text-sm text-red-700">{error}</p>}
      </form>
    </div>
  );
}
