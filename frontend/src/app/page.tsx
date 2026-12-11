
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Package,
  CalendarClock,
  TrendingUp,
  Tags,
  ShoppingCart,
  Handshake,
  BarChart3,
  Receipt,
  Sparkles,
  ShieldCheck,
  Leaf,
  Store,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";

const features = [
  {
    title: "Inventory Management",
    description:
      "Organize products, monitor stock levels, and manage individual inventory batches in one place.",
    icon: Package,
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Expiry Risk Prediction",
    description:
      "Identify products approaching expiry and understand which stock may remain unsold.",
    icon: CalendarClock,
    color: "bg-rose-100 text-rose-700",
  },
  {
    title: "Demand Forecasting",
    description:
      "Use historical sales patterns to estimate upcoming product demand and plan ahead.",
    icon: TrendingUp,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Smart Discounts",
    description:
      "Discover suggested discounts for at-risk products while considering costs and profit margins.",
    icon: Tags,
    color: "bg-amber-100 text-amber-700",
  },
  {
    title: "Restocking Recommendations",
    description:
      "Understand when and how much stock to reorder based on demand and available inventory.",
    icon: ShoppingCart,
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    title: "Surplus Stock Matching",
    description:
      "Connect with other retailers who may need your excess stock instead of letting it go to waste.",
    icon: Handshake,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Sales Tracking",
    description:
      "Record daily sales and maintain accurate stock movement and transaction histories.",
    icon: Receipt,
    color: "bg-pink-100 text-pink-700",
  },
  {
    title: "Retail Analytics",
    description:
      "Understand sales trends, inventory performance, and potential waste through clear visual insights.",
    icon: BarChart3,
    color: "bg-indigo-100 text-indigo-700",
  },
];

const workflow = [
  {
    number: "01",
    title: "Add your inventory",
    description:
      "Register products, quantities, batch details, costs, and expiry dates.",
    icon: Package,
  },
  {
    number: "02",
    title: "Track daily sales",
    description:
      "Record transactions and keep your inventory information up to date.",
    icon: Receipt,
  },
  {
    number: "03",
    title: "Discover insights",
    description:
      "Review demand forecasts, expiry risks, and intelligent recommendations.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Take smarter action",
    description:
      "Adjust discounts, plan restocking, or connect with retailers to rescue surplus stock.",
    icon: CheckCircle2,
  },
];

const toolkit = [
  {
    title: "Track your inventory",
    description: "Know what is in stock.",
    icon: Package,
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Identify expiry risks",
    description: "Act before products expire.",
    icon: CalendarClock,
    color: "bg-rose-100 text-rose-700",
  },
  {
    title: "Forecast demand",
    description: "Plan with sales insights.",
    icon: TrendingUp,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Rescue surplus stock",
    description: "Reduce avoidable waste.",
    icon: Handshake,
    color: "bg-emerald-100 text-emerald-700",
  },
];

const benefits = [
  {
    title: "Designed for local retailers",
    description:
      "A practical platform built around everyday small-business inventory challenges.",
    icon: Store,
  },
  {
    title: "Reduce avoidable waste",
    description:
      "Make informed decisions before valuable products become unsellable.",
    icon: Leaf,
  },
  {
    title: "Stay in control",
    description:
      "Review recommendations and make the final business decisions yourself.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <>
      <PublicNavbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">

        {/* Hero section */}

        <section className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-28">

          <div className="animate-fade-up">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/60 px-4 py-2 text-xs font-semibold text-brand shadow-sm sm:text-sm">
              <Sparkles size={15} />
              Intelligent Retail Management
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-brand-dark sm:text-6xl xl:text-7xl">
              Rescue stock.
              <span className="gradient-text block">
                Grow smarter.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              Turn everyday inventory challenges into
              smarter business decisions. Predict demand,
              reduce expiry waste, manage surplus stock,
              and protect your retail business with
              intelligent insights.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="#features"
                className="brand-gradient inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold shadow-lg transition-shadow hover:shadow-xl"
              >
                Explore Features
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/90 bg-white/65 px-6 py-4 text-sm font-semibold text-brand-dark shadow-sm transition-colors hover:bg-white"
              >
                About Us
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-muted-foreground sm:text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-emerald-600"
                />
                Retailer-focused
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-emerald-600"
                />
                Data-driven decisions
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2
                  size={16}
                  className="text-emerald-600"
                />
                Sustainable commerce
              </span>
            </div>
          </div>

          {/* Conceptual feature overview */}

          <div className="glass-card animate-fade-up relative p-6 sm:p-8">
            <div className="mb-7 flex items-center gap-4">
              <div className="brand-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-md">
                <Sparkles size={24} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-brand-dark">
                  Your smarter retail toolkit
                </h2>

                <p className="mt-1 text-xs text-muted-foreground">
                  Discover what StockRescue AI can help you do.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {toolkit.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="glass-interactive flex items-center gap-4 rounded-2xl border border-white/80 bg-white/60 p-4"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-brand-dark">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl bg-indigo-50/80 p-4 text-xs font-medium leading-5 text-indigo-700">
              <Leaf size={18} className="shrink-0" />
              Better inventory decisions. Less avoidable waste.
            </div>
          </div>
        </section>

        {/* Benefits section */}

        <section
          aria-label="Platform benefits"
          className="grid gap-4 md:grid-cols-3"
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="glass-card glass-interactive flex items-start gap-4 p-5 sm:p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-brand">
                  <Icon size={22} />
                </div>

                <div>
                  <h2 className="text-sm font-bold text-brand-dark">
                    {benefit.title}
                  </h2>

                  <p className="mt-2 text-xs leading-6 text-muted-foreground sm:text-sm">
                    {benefit.description}
                  </p>
                </div>
              </article>
            );
          })}
        </section>

        {/* Features section */}

        <section
          id="features"
          className="scroll-mt-28 py-20 sm:py-28"
        >
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Powerful Features
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Everything your store needs.
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
              From everyday inventory tracking to intelligent
              recommendations, StockRescue AI brings essential
              retail tools together in one platform.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="glass-card glass-interactive p-6"
                >
                  <div
                    className={`mb-5 flex h-13 w-13 items-center justify-center rounded-2xl ${feature.color}`}
                  >
                    <Icon size={25} />
                  </div>

                  <h3 className="text-base font-bold leading-6 text-brand-dark">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* How it works */}

        <section
          id="how-it-works"
          className="scroll-mt-28 pb-20 sm:pb-28"
        >
          <div className="glass-card p-6 sm:p-10 lg:p-12">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Simple Workflow
              </span>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                Smarter retail in four steps.
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Transform your daily inventory data into
                practical business decisions.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map((step, index) => {
                const Icon = step.icon;

                return (
                  <article
                    key={step.number}
                    className="relative rounded-2xl border border-white/90 bg-white/60 p-6"
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <div className="brand-gradient flex h-12 w-12 items-center justify-center rounded-xl">
                        <Icon size={23} />
                      </div>

                      <span className="text-2xl font-extrabold text-indigo-300">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-brand-dark">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {step.description}
                    </p>

                    {index < workflow.length - 1 && (
                      <ChevronRight
                        size={20}
                        aria-hidden="true"
                        className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-indigo-400 lg:block"
                      />
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* About call to action */}

        <section className="glass-card relative overflow-hidden p-8 text-center sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-violet-300/30 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-blue-300/40 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-brand">
              <Store size={28} />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Built for local businesses.
              <span className="gradient-text mt-1 block">
                Designed for a smarter future.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
              Discover our mission, the challenges we aim to
              solve, and how StockRescue AI helps retailers
              make more informed inventory decisions.
            </p>

            <Link
              href="/about"
              className="brand-gradient mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold shadow-md transition-shadow hover:shadow-lg"
            >
              Learn About StockRescue AI
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <PublicFooter />
    </>
  );
}
