"use client";

import { createBrowserSupabaseClient } from "../../lib/supabase/browser";

export function LogoutButton() {
  return <button className="admin-logout" type="button" onClick={async () => { await createBrowserSupabaseClient().auth.signOut(); window.location.assign("/"); }}>Sign out</button>;
}
