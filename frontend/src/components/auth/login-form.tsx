
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { z } from "zod";
import { createClient } from "@/lib/supabase/client";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

export function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) return;

    setError("");

    const validation = loginSchema.safeParse({
      email,
      password,
    });

    if (!validation.success) {
      setError(
        validation.error.issues[0]?.message ??
          "Please check your information."
      );
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error: authError } =
        await supabase.auth.signInWithPassword({
          email: validation.data.email,
          password: validation.data.password,
        });

      if (authError) {
        if (authError.code === "email_not_confirmed") {
          setError(
            "Please verify your email address before signing in."
          );
        } else if (
          authError.code === "invalid_credentials"
        ) {
          setError("Incorrect email or password.");
        } else if (authError.status === 429) {
          setError(
            "Too many attempts. Please try again later."
          );
        } else {
          setError(
            "Unable to sign in. Please try again."
          );
        }

        setLoading(false);
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError(
        "Unable to connect to the authentication service. Please try again."
      );
      setLoading(false);
    }
  }

  const inputClass =
    "h-13 w-full rounded-xl border border-indigo-100 bg-white/80 pl-12 pr-4 text-sm text-brand-dark outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-60";

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
        noValidate
        aria-busy={loading}
      >
        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-semibold text-brand-dark"
          >
            Email address
          </label>

          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-400"
            />

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              disabled={loading}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-semibold text-brand-dark"
          >
            Password
          </label>

          <div className="relative">
            <LockKeyhole
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-400"
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              disabled={loading}
              required
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              disabled={loading}
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-indigo-50 hover:text-brand"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="brand-gradient flex h-13 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all hover:shadow-xl hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <LoaderCircle className="h-5 w-5 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>
      </form>

      {/* Signup navigation */}
      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-indigo-100" />

        <span className="text-xs text-muted-foreground">
          New to StockRescue?
        </span>

        <div className="h-px flex-1 bg-indigo-100" />
      </div>

      <Link
        href="/signup"
        className="flex h-12 w-full items-center justify-center rounded-xl border border-indigo-200 bg-white/50 text-sm font-bold text-brand transition-all hover:border-indigo-400 hover:bg-white"
      >
        Create an account
      </Link>
    </div>
  );
}
