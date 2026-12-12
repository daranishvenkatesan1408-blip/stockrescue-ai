
import { NextRequest, NextResponse } from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);

  const code = requestUrl.searchParams.get("code");

  if (code) {
    try {
      const supabase = await createClient();

      const { error } =
        await supabase.auth.exchangeCodeForSession(code);

      if (!error) {
        return NextResponse.redirect(
          new URL("/dashboard", requestUrl.origin)
        );
      }
    } catch {
      // Redirect safely if session exchange fails.
    }
  }

  return NextResponse.redirect(
    new URL("/auth/verification-error", requestUrl.origin)
  );
}