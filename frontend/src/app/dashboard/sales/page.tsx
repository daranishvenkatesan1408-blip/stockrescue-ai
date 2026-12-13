import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Boxes, Receipt } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { LogoutButton } from "@/components/auth/logout-button";
import { SalesWorkspace } from "@/components/commerce/sales-workspace";
import { requireRetailerProfile } from "@/lib/supabase/auth";
import { getSalesWorkspace } from "../commerce-actions";

export const metadata: Metadata = {
  title: "Sales",
  description: "Record sales, track revenue and manage stock automatically.",
};

export default async function SalesPage() {
  const { retailer } = await requireRetailerProfile();
  const result = await getSalesWorkspace();

  return (
    <main className="min-h-dvh px-4 py-5 sm:px-8 lg:px-12">
      <header className="glass-navbar mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4">
        <BrandLogo size={40} />
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Link>
          <Link href="/dashboard/inventory" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark">
            <Boxes className="h-4 w-4" /> Inventory
          </Link>
          <LogoutButton />
        </div>
      </header>
      <div className="mx-auto max-w-7xl space-y-6 py-8">
        <section className="animate-fade-up relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-indigo-500 to-violet-600 p-7 text-white shadow-xl shadow-indigo-500/15 sm:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/10" />
          <div className="relative">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-indigo-100">
              <Receipt className="h-5 w-5" /> {retailer.store_name}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Sales Management</h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
              Record sales, automatically deduct eligible stock and track real revenue and gross profit.
            </p>
          </div>
        </section>
        <SalesWorkspace initialData={result.ok ? result.data : { products: [], sales: [] }} initialError={result.ok ? null : result.error} />
        <footer className="py-3 text-center text-xs text-muted-foreground">© 2026 StockRescue AI — Rescue stock. Grow smarter.</footer>
      </div>
    </main>
  );
}
