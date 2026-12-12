import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Boxes } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { LogoutButton } from "@/components/auth/logout-button";
import { InventoryWorkspace } from "@/components/inventory/inventory-workspace";
import { requireRetailerProfile } from "@/lib/supabase/auth";
import { getInventoryWorkspace } from "./actions";

export const metadata: Metadata = {
  title: "Inventory",
  description: "Manage your products, stock and expiry dates.",
};

export default async function InventoryPage() {
  const { retailer } = await requireRetailerProfile();

  const result = await getInventoryWorkspace();

  return (
    <main className="min-h-dvh px-4 py-5 sm:px-8 lg:px-12">
      <header className="glass-navbar mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4">
        <BrandLogo size={40} />

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>

          <LogoutButton />
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-6 py-8">
        <section className="animate-fade-up relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-indigo-500 to-violet-600 p-7 text-white shadow-xl shadow-indigo-500/15 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/10"
          />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold">
              <Boxes className="h-4 w-4" />
              {retailer.store_name}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Inventory Management
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
              Manage products, monitor expiry dates, control
              stock levels and rescue inventory before it
              goes to waste.
            </p>
          </div>
        </section>

        <InventoryWorkspace
          initialProducts={
            result.ok ? result.data.products : []
          }
          initialError={
            result.ok ? null : result.error
          }
        />

        <footer className="py-3 text-center text-xs text-muted-foreground">
          © 2026 StockRescue AI — Rescue stock. Grow smarter.
        </footer>
      </div>
    </main>
  );
}