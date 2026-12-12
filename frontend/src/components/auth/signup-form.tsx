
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
  MailCheck,
  ShieldCheck,
} from "lucide-react";

import { z } from "zod";
import { createClient } from "@/lib/supabase/client";

const signupSchema = z
  .object({
    email: z
      .string()
      .trim()
      .email("Enter a valid email address."),

    password: z
      .string()
      .min(8, "Password must contain at least 8 characters."),

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password."),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Passwords do not match.",
      path: ["confirmPassword"],
    }
  );

export function SignupForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) return;

    setError("");

    const validation = signupSchema.safeParse({
      email,
      password,
      confirmPassword,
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

      const { data, error: authError } =
        await supabase.auth.signUp({
          email: validation.data.email,
          password: validation.data.password,

          options: {
            emailRedirectTo:
              `${window.location.origin}/auth/callback`,
          },
        });

      if (authError) {
        if (authError.status === 429) {
          setError(
            "Too many requests. Please wait before trying again."
          );
        } else if (authError.code === "weak_password") {
          setError(
            "Please choose a stronger password."
          );
        } else if (
          authError.code === "signup_disabled"
        ) {
          setError(
            "Account registration is currently unavailable."
          );
        } else {
          setError(
            "Unable to create your account. Please check your information and try again."
          );
        }

        return;
      }

      if (data.session) {
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      setEmail(validation.data.email);
      setPassword("");
      setConfirmPassword("");
      setSubmitted(true);
    } catch {
      setError(
        "Unable to connect to the authentication service. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "h-13 w-full rounded-xl border border-indigo-100 bg-white/80 pl-12 pr-4 text-sm text-brand-dark outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-60";

  if (submitted) {
    return (
      <div
        className="animate-fade-up space-y-6 text-center"
        role="status"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-600">
          <MailCheck className="h-10 w-10" />
        </div>

        <div>
          <h3 className="text-2xl font-bold text-brand-dark">
            Check your inbox
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            If your email is eligible for registration,
            you will receive a verification link at:
          </p>

          <p className="mt-3 break-all rounded-xl bg-indigo-50 p-3 text-sm font-semibold text-brand">
            {email}
          </p>
        </div>

        <div className="rounded-xl border border-indigo-100 bg-white/60 p-4 text-left text-sm leading-relaxed text-muted-foreground">
          Open the verification link in your email to
          activate your account. Check your spam folder
          if the email does not arrive. If you already
          have an account, sign in instead.
        </div>

        <Link
          href="/login"
          className="brand-gradient flex h-13 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all hover:brightness-105"
        >
          Continue to sign in
          <ArrowRight className="h-5 w-5" />
        </Link>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setError("");
          }}
          className="text-sm font-semibold text-brand hover:underline"
        >
          Use a different email address
        </button>
      </div>
    );
  }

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
            htmlFor="signup-email"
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
              id="signup-email"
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
            htmlFor="signup-password"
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
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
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
              disabled={loading}
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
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

          <p
            className={`flex items-center gap-2 text-xs ${
              password.length >= 8
                ? "text-emerald-600"
                : "text-muted-foreground"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            At least 8 characters
          </p>
        </div>

        {/* Confirm password */}
        <div className="space-y-2">
          <label
            htmlFor="confirm-password"
            className="text-sm font-semibold text-brand-dark"
          >
            Confirm password
          </label>

          <div className="relative">
            <LockKeyhole
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-400"
            />

            <input
              id="confirm-password"
              name="confirmPassword"
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              disabled={loading}
              required
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                setShowConfirmPassword(
                  (previous) => !previous
                )
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirmation password"
                  : "Show confirmation password"
              }
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-indigo-50 hover:text-brand"
            >
              {showConfirmPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Error */}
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
              Creating account...
            </>
          ) : (
            <>
              Create my account
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>
      </form>

      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-indigo-100" />

        <span className="text-xs text-muted-foreground">
          Already registered?
        </span>

        <div className="h-px flex-1 bg-indigo-100" />
      </div>

      <Link
        href="/login"
        className="flex h-12 w-full items-center justify-center rounded-xl border border-indigo-200 bg-white/50 text-sm font-bold text-brand transition-all hover:border-indigo-400 hover:bg-white"
      >
        Sign in to your account
      </Link>
    </div>
  );
}