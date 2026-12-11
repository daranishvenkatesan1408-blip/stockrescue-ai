import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Activity } from "lucide-react";

import { SystemStatus } from "@/components/system/system-status";

export const metadata: Metadata = {
  title: "System Status",
  description:
    "Check the live availability of StockRescue AI services.",
};

export default function StatusPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col justify-center px-5 py-12 sm:px-8">

      <Link
        href="/"
        className="mb-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand transition hover:opacity-75"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="mb-8">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/50 px-4 py-2 text-sm font-medium text-brand">
          <Activity className="h-4 w-4" />
          Live Connectivity
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-5xl">
          System Status
        </h1>

        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Check the current availability of StockRescue AI
          services. Refresh the status to verify the latest
          connection to our backend and cloud database.
        </p>

      </div>

      <SystemStatus />

      <p className="mt-6 text-center text-xs text-muted-foreground">
        StockRescue AI — Rescue stock. Grow smarter.
      </p>

    </main>
  );
}