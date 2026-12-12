
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import {
  User,
  Store,
  Mail,
  Phone,
  MapPin,
  Hash,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

import { z } from "zod";

import { createClient } from "@/lib/supabase/client";
import { createRetailerProfile } from "@/lib/retailer";
import { ApiError } from "@/lib/api";

const onboardingSchema = z.object({
  owner_name: z.string().trim()
    .min(2, "Enter your full name.")
    .max(100),

  store_name: z.string().trim()
    .min(2, "Enter your store name.")
    .max(150),

  phone: z.string().trim()
    .regex(
      /^[6-9][0-9]{9}$/,
      "Enter a valid 10-digit Indian mobile number."
    ),

  city: z.string().trim()
    .min(2, "Enter your city.")
    .max(100),

  pincode: z.string().trim()
    .regex(
      /^[1-9][0-9]{5}$/,
      "Enter a valid 6-digit pincode."
    ),
});

type FormData = z.infer<typeof onboardingSchema>;

interface OnboardingFormProps {
  email: string;
}

const fields = [
  {
    name: "owner_name",
    label: "Owner name",
    placeholder: "Enter your full name",
    icon: User,
    maxLength: 100,
    autoComplete: "name",
  },
  {
    name: "store_name",
    label: "Store name",
    placeholder: "e.g. Fresh Mart",
    icon: Store,
    maxLength: 150,
    autoComplete: "organization",
  },
  {
    name: "phone",
    label: "Mobile number",
    placeholder: "10-digit mobile number",
    icon: Phone,
    maxLength: 10,
    autoComplete: "tel-national",
  },
  {
    name: "city",
    label: "City",
    placeholder: "e.g. Coimbatore",
    icon: MapPin,
    maxLength: 100,
    autoComplete: "address-level2",
  },
  {
    name: "pincode",
    label: "Pincode",
    placeholder: "e.g. 641001",
    icon: Hash,
    maxLength: 6,
    autoComplete: "postal-code",
  },
] as const;

export function OnboardingForm({
  email,
}: OnboardingFormProps) {
  const router = useRouter();

  const [form, setForm] = useState<FormData>({
    owner_name: "",
    store_name: "",
    phone: "",
    city: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(
    field: keyof FormData,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) return;

    setError("");

    const validation =
      onboardingSchema.safeParse(form);

    if (!validation.success) {
      setError(
        validation.error.issues[0]?.message ??
          "Please check your business details."
      );
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session?.access_token) {
        setError(
          "Your session has expired. Please sign in again."
        );

        await supabase.auth.signOut({
          scope: "local",
        });

        router.replace("/login");
        router.refresh();
        return;
      }

      await createRetailerProfile(
        session.access_token,
        validation.data
      );

      router.replace("/dashboard");
      router.refresh();

    } catch (requestError) {
      if (requestError instanceof ApiError) {
        if (requestError.status === 409) {
          router.replace("/dashboard");
          router.refresh();
          return;
        }

        if (requestError.status === 401) {
          setError(
            "Your session is no longer valid. Please sign in again."
          );

          const supabase = createClient();

          await supabase.auth.signOut({
            scope: "local",
          });

          router.replace("/login");
          router.refresh();
          return;
        }

        setError(requestError.message);
      } else {
        setError(
          "Unable to connect to the server. Please try again."
        );
      }

      setLoading(false);
    }
  }

  const inputClass =
    "h-13 w-full rounded-xl border border-indigo-100 bg-white/80 pl-12 pr-4 text-sm text-brand-dark outline-none transition-all placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-60";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
      aria-busy={loading}
    >
      {/* Account email */}
      <div className="space-y-2">
        <label
          htmlFor="account-email"
          className="text-sm font-semibold text-brand-dark"
        >
          Account email
        </label>

        <div className="relative">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-400" />

          <input
            id="account-email"
            type="email"
            value={email}
            readOnly
            className={`${inputClass} bg-indigo-50/70`}
          />
        </div>

        <p className="flex items-center gap-2 text-xs text-emerald-700">
          <ShieldCheck className="h-4 w-4" />
          Linked to your authenticated account
        </p>
      </div>

      {/* Business information */}
      {fields.map((field) => {
        const numeric =
          field.name === "phone" ||
          field.name === "pincode";

        return (
          <div
            key={field.name}
            className="space-y-2"
          >
            <label
              htmlFor={field.name}
              className="text-sm font-semibold text-brand-dark"
            >
              {field.label}
            </label>

            <div className="relative">
              <field.icon
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-indigo-400"
              />

              <input
                id={field.name}
                name={field.name}
                type={
                  field.name === "phone"
                    ? "tel"
                    : "text"
                }
                inputMode={
                  numeric ? "numeric" : "text"
                }
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                maxLength={field.maxLength}
                value={form[field.name]}
                disabled={loading}
                required
                onChange={(event) =>
                  updateField(
                    field.name,
                    numeric
                      ? event.target.value.replace(
                          /\D/g,
                          ""
                        )
                      : event.target.value
                  )
                }
                className={inputClass}
              />
            </div>
          </div>
        );
      })}

      {/* Error handling */}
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
        className="brand-gradient flex h-13 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" />
            Setting up your workspace...
          </>
        ) : (
          <>
            Complete setup
            <ArrowRight className="h-5 w-5" />
          </>
        )}
      </button>

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        Your business information is linked to your
        account and protected by authenticated access.
      </p>
    </form>
  );
}