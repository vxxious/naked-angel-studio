import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as
  string | undefined;
let client: SupabaseClient | null = null;

export function getCustomerAuth() {
  if (!url || !key || typeof window === "undefined") return null;
  client ??= createClient(url, key, { auth: { flowType: "pkce" } });
  return client.auth;
}

export async function isGoogleSignInEnabled() {
  if (!url || !key) return false;
  const response = await fetch(`${url.replace(/\/$/, "")}/auth/v1/settings`, {
    headers: { apikey: key },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Could not check sign-in providers");
  const settings: { external?: { google?: boolean } } = await response.json();
  return settings.external?.google === true;
}
