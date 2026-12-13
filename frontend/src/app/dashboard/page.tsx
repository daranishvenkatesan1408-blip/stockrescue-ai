import type { Metadata } from "next";
import Link from "next/link";

import {
  Store,
  User,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Boxes,
  Receipt,
  AlertTriangle,
} from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { LogoutButton } from "@/components/auth/logout-button";
import { requireRetailerProfile } from "@/lib/supabase/auth";
import { DashboardAnalytics } from "@/components/commerce/dashboard-analytics";
import { getDashboardWorkspace } from "./commerce-actions";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your StockRescue AI retailer workspace.",
};

export default async function DashboardPage() {
  const { retailer } = await requireRetailerProfile();
  const dashboard = await getDashboardWorkspace();

  const joinedDate = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(retailer.created_at));

  const profileDetails = [
    {
      icon: User,
      label: "Owner name",
      value: retailer.owner_name,
      color: "bg-violet-100 text-violet-700",
    },
    {
      icon: Store,
      label: "Store name",
      value: retailer.store_name,
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      icon: Mail,
      label: "Account email",
      value: retailer.email,
      color: "bg-blue-100 text-blue-700",
    },
    {
      icon: Phone,
      label: "Mobile number",
      value: retailer.phone,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      icon: MapPin,
      label: "Store location",
      value: `${retailer.city} - ${retailer.pincode}`,
      color: "bg-pink-100 text-pink-700",
    },
    {
      icon: CalendarDays,
      label: "Member since",
      value: joinedDate,
      color: "bg-amber-100 text-amber-700",
    },
  ];

  return (
    <main className="min-h-dvh px-4 py-5 sm:px-8 lg:px-12">
      <header className="glass-navbar mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4">
        <BrandLogo size={40} />

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/dashboard/inventory"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            <Boxes className="h-4 w-4" />
            Inventory
          </Link>

          <Link
            href="/dashboard/sales"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            <Receipt className="h-4 w-4" />
            Sales
          </Link>

          <Link
            href="/about"
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-brand"
          >
            About
          </Link>

          <LogoutButton />
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-7 py-8">
        <section className="animate-fade-up relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-indigo-500 to-violet-600 p-7 text-white shadow-xl shadow-indigo-500/15 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-32 h-64 w-64 rounded-full bg-white/10"
          />

          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold">
              <Sparkles className="h-4 w-4" />
              Your retail workspace
            </div>

            <h1 className="break-words text-3xl font-extrabold tracking-tight sm:text-4xl">
              Welcome, {retailer.owner_name}!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
              Your workspace for {retailer.store_name} is
              ready. Start your journey towards smarter
              inventory management and sustainable retail.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-sm font-medium">
                <CheckCircle2 className="h-5 w-5" />
                Store setup completed
              </div>

              <Link
                href="/dashboard/inventory"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                <Boxes className="h-5 w-5" />
                Manage inventory
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard/sales"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Receipt className="h-5 w-5" />
                Record sale
              </Link>
            </div>
          </div>
        </section>

        {dashboard.ok ? (
          <DashboardAnalytics data={dashboard.data} />
        ) : (
          <section className="glass-card p-6">
            <div role="alert" className="flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-amber-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <h2 className="font-bold">Business data unavailable</h2>
                <p className="mt-1 text-sm">{dashboard.error}</p>
                <p className="mt-1 text-xs">Reload this page to try again. Inventory and sales navigation remain available.</p>
              </div>
            </div>
          </section>
        )}

        <section className="glass-card animate-fade-up p-6 sm:p-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-brand-dark">
                Your business profile
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Your registered retailer information.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4" />
              Authenticated account
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profileDetails.map((detail) => (
              <div
                key={detail.label}
                className="rounded-2xl border border-white/90 bg-white/65 p-5"
              >
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${detail.color}`}
                >
                  <detail.icon className="h-6 w-6" />
                </div>

                <p className="text-xs font-medium text-muted-foreground">
                  {detail.label}
                </p>

                <p className="mt-2 break-words text-sm font-bold text-brand-dark">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card animate-fade-up flex flex-wrap items-center justify-between gap-5 p-6">
          <div className="flex items-start gap-4">
            <div className="brand-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
              <Store className="h-6 w-6" />
            </div>

            <div>
              <h2 className="font-bold text-brand-dark">
                Discover StockRescue AI
              </h2>

              <p className="mt-1 max-w-lg text-sm leading-relaxed text-muted-foreground">
                Learn how StockRescue AI helps retailers
                reduce waste and make better inventory
                decisions.
              </p>
            </div>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white/70 px-4 py-3 text-sm font-semibold text-brand transition-colors hover:bg-white"
          >
            Learn more
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>

        <footer className="py-3 text-center text-xs text-muted-foreground">
          © 2026 StockRescue AI — Rescue stock. Grow smarter.
        </footer>
      </div>
    </main>
  );
}
