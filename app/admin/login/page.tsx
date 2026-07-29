"use client";

import { FormEvent, useState } from "react";
import { createBrowserSupabaseClient } from "../../../lib/supabase/browser";

export default function AdminLoginPage() {
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    const { error } = await createBrowserSupabaseClient().auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) });
    if (error) { setMessage("Sign-in failed. Check your email and password."); setSubmitting(false); return; }
    window.location.assign("/admin");
  }
  return <main className="admin-shell"><section className="admin-login"><p>Private analytics</p><h1>Sign in</h1>{configured ? <form onSubmit={signIn}><label>Email<input name="email" type="email" autoComplete="email" required defaultValue="jluu2525@gmail.com" /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label><button type="submit" disabled={submitting}>{submitting ? "Signing in…" : "Open dashboard"}</button>{message && <p role="alert">{message}</p>}</form> : <p>Supabase has not been connected yet. Add the project values to your environment first.</p>}</section></main>;
}
