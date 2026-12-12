
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { getRetailerProfile } from "@/lib/retailer";
import { ApiError } from "@/lib/api";

export async function requireAuthenticatedUser() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    redirect("/login");
  }

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (
    sessionError ||
    !session?.access_token ||
    session.user.id !== user.id
  ) {
    redirect("/login");
  }

  return {
    user,
    accessToken: session.access_token,
  };
}

export async function getRetailerContext() {
  const { user, accessToken } =
    await requireAuthenticatedUser();

  try {
    const retailer =
      await getRetailerProfile(accessToken);

    return {
      user,
      retailer,
    };
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.status === 401
    ) {
      redirect("/auth/verification-error");
    }

    throw error;
  }
}

export async function requireRetailerProfile() {
  const context = await getRetailerContext();

  if (!context.retailer) {
    redirect("/onboarding");
  }

  return {
    user: context.user,
    retailer: context.retailer,
  };
}

export async function requireNewRetailer() {
  const context = await getRetailerContext();

  if (context.retailer) {
    redirect("/dashboard");
  }

  return {
    user: context.user,
  };
}
