
import type { ReactNode } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  PackageCheck,
  TrendingUp,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
}

const features = [
  {
    icon: PackageCheck,
    title: "Rescue your inventory",
    description:
      "Identify expiry risks and reduce avoidable stock waste.",
    color: "bg-violet-100 text-violet-700",
  },
  {
    icon: TrendingUp,
    title: "Make smarter decisions",
    description:
      "Turn inventory and sales information into actionable insights.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: ShieldCheck,
    title: "Your private workspace",
    description:
      "Access your own retailer profile and business information.",
    color: "bg-emerald-100 text-emerald-700",
  },
];

export function AuthLayout({
  children,
  title,
  description,
}: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden px-4 py-6 sm:px-8 lg:px-12">

      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-violet-300/30 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-pink-300/30 blur-3xl"
      />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4">
        <BrandLogo size={42} />

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-white/80 bg-white/50 px-4 py-2.5 text-sm font-semibold text-brand-dark transition-colors hover:bg-white/90"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </header>

      {/* Main authentication section */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 py-10 lg:grid-cols-2 lg:gap-20">

        {/* Brand introduction */}
        <section className="animate-fade-up hidden lg:block">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/60 px-4 py-2 text-sm font-semibold text-brand">
            <Sparkles className="h-4 w-4" />
            Intelligent retail management
          </div>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-brand-dark xl:text-6xl">
            Rescue stock.
            <br />
            <span className="gradient-text">
              Grow smarter.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            A smarter way for local retailers to manage
            inventory, reduce waste, and build a more
            sustainable business.
          </p>

          <div className="mt-9 space-y-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="glass-card flex items-start gap-4 p-4"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${feature.color}`}
                >
                  <feature.icon className="h-6 w-6" />
                </div>

                <div>
                  <h2 className="font-bold text-brand-dark">
                    {feature.title}
                  </h2>

                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Authentication card */}
        <section className="animate-fade-up mx-auto w-full max-w-lg">

          <div className="glass-card rounded-3xl p-6 shadow-xl shadow-indigo-950/5 sm:p-10">

            <div className="mb-8">

              <div className="brand-gradient mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg shadow-indigo-500/20">
                <PackageCheck className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-brand-dark">
                {title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>

            {children}

          </div>

          <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
            StockRescue AI — Intelligent inventory.
            Sustainable retail.
          </p>

        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-white/60 pt-5 text-xs text-muted-foreground">

        <p>© 2026 StockRescue AI.</p>

        <Link
          href="/about"
          className="font-medium transition-colors hover:text-brand"
        >
          About StockRescue AI
        </Link>

      </footer>
    </main>
  );
}
