
import type { Metadata } from "next";
import Link from "next/link";

import {
  AlertCircle,
  ArrowRight,
  UserPlus,
} from "lucide-react";

import { AuthLayout } from "@/components/auth/auth-layout";

export const metadata: Metadata = {
  title: "Verification Unsuccessful",
};

export default function VerificationErrorPage() {
  return (
    <AuthLayout
      title="Verification unsuccessful"
      description="We could not complete your email verification."
    >
      <div className="space-y-6">

        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

          <p>
            Your verification link may have expired,
            already been used, or been opened in a
            different browser.
          </p>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          If your account has already been verified,
          you can sign in normally. Otherwise, try
          registering again or request a fresh
          verification email.
        </p>

        <Link
          href="/login"
          className="brand-gradient flex h-13 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all hover:brightness-105"
        >
          Continue to sign in
          <ArrowRight className="h-5 w-5" />
        </Link>

        <Link
          href="/signup"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white/50 text-sm font-bold text-brand transition-colors hover:bg-white"
        >
          <UserPlus className="h-4 w-4" />
          Back to registration
        </Link>

      </div>
    </AuthLayout>
  );
}