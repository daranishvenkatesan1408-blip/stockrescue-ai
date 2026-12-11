
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Target,
  Eye,
  Package,
  CalendarClock,
  TrendingUp,
  Tags,
  Handshake,
  ShoppingCart,
  BarChart3,
  Receipt,
  Store,
  Leaf,
  BrainCircuit,
  ShieldCheck,
  UserRoundPlus,
  ChevronDown,
  CircleHelp,
  CheckCircle2,
} from "lucide-react";

import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how StockRescue AI helps local retailers manage inventory, reduce expiry waste, forecast demand, and make smarter business decisions.",
};

const problems = [
  {
    title: "Expired inventory",
    description:
      "Products that remain unsold until expiry can create unnecessary financial losses.",
    icon: CalendarClock,
    color: "bg-rose-100 text-rose-700",
  },
  {
    title: "Unpredictable demand",
    description:
      "Without reliable sales insights, retailers may purchase too much or too little stock.",
    icon: TrendingUp,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Excess stock",
    description:
      "Slow-moving inventory occupies valuable storage space and ties up working capital.",
    icon: Package,
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Manual decision-making",
    description:
      "Managing inventory manually makes it difficult to identify risks and opportunities early.",
    icon: Receipt,
    color: "bg-amber-100 text-amber-700",
  },
];

const solutions = [
  {
    title: "Smart inventory management",
    description:
      "Track products, quantities, individual batches, and expiry dates.",
    icon: Package,
  },
  {
    title: "Expiry risk prediction",
    description:
      "Estimate which products may remain unsold before their expiry dates.",
    icon: CalendarClock,
  },
  {
    title: "Demand forecasting",
    description:
      "Estimate future demand using historical sales patterns.",
    icon: TrendingUp,
  },
  {
    title: "Smart discount recommendations",
    description:
      "Identify potential discount opportunities while considering product costs.",
    icon: Tags,
  },
  {
    title: "Restocking recommendations",
    description:
      "Plan purchasing quantities using estimated demand and usable stock.",
    icon: ShoppingCart,
  },
  {
    title: "Surplus stock matching",
    description:
      "Discover opportunities to transfer excess stock to interested retailers.",
    icon: Handshake,
  },
  {
    title: "Sales tracking",
    description:
      "Maintain transaction records and track inventory movements.",
    icon: Receipt,
  },
  {
    title: "Business analytics",
    description:
      "Understand inventory performance, sales trends, and potential waste.",
    icon: BarChart3,
  },
];

const workflow = [
  {
    title: "Create your account",
    description:
      "Register and set up your retailer profile with your store information.",
    icon: UserRoundPlus,
  },
  {
    title: "Add products and inventory",
    description:
      "Enter product details, quantities, purchase costs, and batch expiry dates.",
    icon: Package,
  },
  {
    title: "Record daily sales",
    description:
      "Maintain accurate sales records to build useful demand history.",
    icon: Receipt,
  },
  {
    title: "Review intelligent insights",
    description:
      "Explore expiry risks, demand forecasts, and recommended actions.",
    icon: BrainCircuit,
  },
  {
    title: "Make informed decisions",
    description:
      "Review suggested discounts, restocking quantities, or surplus stock opportunities.",
    icon: CheckCircle2,
  },
  {
    title: "Monitor business performance",
    description:
      "Use analytics to understand sales, inventory, and waste-related trends.",
    icon: BarChart3,
  },
];

const audiences = [
  "Local grocery stores",
  "Mini supermarkets",
  "Convenience stores",
  "Small independent retailers",
  "Packaged food retailers",
  "General merchandise stores",
];

const faqs = [
  {
    question: "What is StockRescue AI?",
    answer:
      "StockRescue AI is an intelligent inventory management platform designed to help local retailers reduce avoidable stock waste, understand demand, and make informed inventory decisions.",
  },
  {
    question: "Do I need technical or AI knowledge?",
    answer:
      "No. The platform is designed around familiar retail activities such as adding products, recording sales, and reviewing recommendations.",
  },
  {
    question: "How does demand forecasting work?",
    answer:
      "The forecasting system uses historical sales patterns to estimate future product demand. When sufficient sales history is available, statistical and machine learning methods can be evaluated against simpler forecasting approaches.",
  },
  {
    question: "What happens if I have limited sales history?",
    answer:
      "Forecasting will use simpler estimation methods when possible and indicate when historical data is insufficient. Predictions become more informative as reliable sales records accumulate.",
  },
  {
    question: "How is expiry risk calculated?",
    answer:
      "Expiry risk considers the remaining shelf life, available stock quantity, and estimated demand before expiry. Products that may remain unsold are identified for review.",
  },
  {
    question: "Does StockRescue AI automatically change my prices?",
    answer:
      "No. Discount recommendations are intended to support your decisions. Retailers remain responsible for reviewing and applying any price changes.",
  },
  {
    question: "How does surplus stock matching work?",
    answer:
      "Retailers can list eligible surplus stock and discover potential matches with other retailers. Stock transfers require confirmation. Online payment processing is outside the initial project scope.",
  },
  {
    question: "Can expired products be sold or transferred?",
    answer:
      "No. The platform is designed to prevent expired inventory from being sold or transferred through its inventory workflows.",
  },
  {
    question: "Can AI predictions guarantee my profits?",
    answer:
      "No. Forecasts and recommendations are estimates based on available information. Actual results depend on customer demand, data quality, market conditions, and retailer decisions.",
  },
  {
    question: "How is my store data protected?",
    answer:
      "The planned security architecture uses authenticated accounts and retailer-specific data access. Private inventory and sales records are intended to remain isolated between retailers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PublicNavbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">

        {/* Introduction */}

        <section className="animate-fade-up mx-auto max-w-4xl py-16 text-center sm:py-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/60 px-4 py-2 text-sm font-semibold text-brand">
            <Sparkles size={16} />
            About StockRescue AI
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-brand-dark sm:text-6xl">
            Smarter inventory.
            <span className="gradient-text block">
              Stronger local businesses.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
            StockRescue AI is an intelligent retail
            management platform designed to help local
            businesses reduce inventory waste, understand
            customer demand, and turn everyday stock
            information into meaningful decisions.
          </p>

          <Link
            href="#workflow"
            className="brand-gradient mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold shadow-lg transition-shadow hover:shadow-xl"
          >
            Discover How It Works
            <ArrowRight size={18} />
          </Link>
        </section>

        {/* Mission and vision */}

        <section className="grid gap-6 md:grid-cols-2">
          <article className="glass-card glass-interactive p-7 sm:p-9">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
              <Target size={28} />
            </div>

            <h2 className="text-2xl font-bold text-brand-dark">
              Our Mission
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Make intelligent inventory management
              accessible to local retailers, helping
              businesses reduce avoidable waste, protect
              their resources, and make better decisions
              using practical technology.
            </p>
          </article>

          <article className="glass-card glass-interactive p-7 sm:p-9">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Eye size={28} />
            </div>

            <h2 className="text-2xl font-bold text-brand-dark">
              Our Vision
            </h2>

            <p className="mt-4 leading-8 text-muted-foreground">
              Build a smarter and more sustainable local
              retail ecosystem where businesses can
              anticipate inventory risks, respond to
              changing demand, and find better uses for
              surplus stock.
            </p>
          </article>
        </section>

        {/* Problems */}

        <section className="py-20 sm:py-24">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              The Challenge
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-brand-dark sm:text-4xl">
              Everyday problems retailers face.
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Inventory challenges can affect business
              efficiency, cash flow, and sustainability.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((problem) => {
              const Icon = problem.icon;

              return (
                <article
                  key={problem.title}
                  className="glass-card glass-interactive p-6"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${problem.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <h3 className="font-bold text-brand-dark">
                    {problem.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {problem.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Solutions */}

        <section className="glass-card p-7 sm:p-10 lg:p-12">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Our Solution
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-brand-dark sm:text-4xl">
              One platform. Smarter decisions.
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              StockRescue AI brings together essential
              retail tools and intelligent recommendations.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {solutions.map((solution) => {
              const Icon = solution.icon;

              return (
                <article
                  key={solution.title}
                  className="glass-interactive flex items-start gap-4 rounded-2xl border border-white/90 bg-white/60 p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-brand">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-brand-dark">
                      {solution.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {solution.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Workflow */}

        <section
          id="workflow"
          className="scroll-mt-28 py-20 sm:py-24"
        >
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Getting Started
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-brand-dark sm:text-4xl">
              How to use StockRescue AI.
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              A simple workflow designed around your
              everyday retail activities.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.title}
                  className="glass-card glass-interactive p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="brand-gradient flex h-12 w-12 items-center justify-center rounded-xl">
                      <Icon size={24} />
                    </div>

                    <span className="text-3xl font-extrabold text-indigo-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="font-bold text-brand-dark">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* AI explanation */}

        <section className="glass-card grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:p-12">
          <div>
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
              <BrainCircuit size={30} />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Intelligence Explained
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-brand-dark sm:text-4xl">
              How our intelligence works.
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              StockRescue AI is designed to analyze
              inventory information and historical sales
              records using statistical forecasting,
              machine learning where appropriate, and
              transparent business rules.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              The goal is not to replace retailer
              judgment, but to provide useful estimates
              and actionable recommendations.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Input data",
                text: "Product details, stock quantities, expiry dates, costs, and sales history.",
              },
              {
                title: "Data analysis",
                text: "Sales patterns, demand estimates, remaining shelf life, and inventory risk.",
              },
              {
                title: "Intelligent recommendations",
                text: "Expiry alerts, suggested discounts, restocking estimates, and surplus opportunities.",
              },
              {
                title: "Retailer decisions",
                text: "Review the recommendations and choose the actions appropriate for your business.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-white/90 bg-white/60 p-5"
              >
                <div className="brand-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold">
                  {index + 1}
                </div>

                <div>
                  <h3 className="font-bold text-brand-dark">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Target audience */}

        <section className="py-20 sm:py-24">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              Built For You
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-brand-dark sm:text-4xl">
              Who can use StockRescue AI?
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Designed primarily for small and local
              retail businesses managing physical inventory.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience) => (
              <div
                key={audience}
                className="glass-card glass-interactive flex items-center gap-4 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-brand">
                  <Store size={22} />
                </div>

                <span className="text-sm font-semibold text-brand-dark">
                  {audience}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Responsible technology */}

        <section className="grid gap-5 md:grid-cols-2">
          <article className="glass-card p-7">
            <ShieldCheck
              size={30}
              className="mb-4 text-brand"
            />

            <h2 className="text-xl font-bold text-brand-dark">
              Retailer control and privacy
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Our architecture prioritizes authenticated
              access, retailer-specific data isolation,
              and human control over business decisions.
            </p>
          </article>

          <article className="glass-card p-7">
            <Leaf
              size={30}
              className="mb-4 text-emerald-600"
            />

            <h2 className="text-xl font-bold text-brand-dark">
              Sustainable local commerce
            </h2>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              By identifying inventory risks earlier and
              encouraging responsible surplus management,
              we aim to reduce avoidable product waste.
            </p>
          </article>
        </section>

        {/* Interactive FAQ */}

        <section
          id="faq"
          className="scroll-mt-28 py-20 sm:py-24"
        >
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-brand">
              <CircleHelp size={28} />
            </div>

            <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">
              Frequently asked questions.
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Everything you need to know about
              StockRescue AI.
            </p>
          </div>

          <div className="mx-auto max-w-3xl space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="glass-card group overflow-hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-bold text-brand-dark sm:p-6 sm:text-base [&::-webkit-details-marker]:hidden">
                  {faq.question}

                  <ChevronDown
                    size={20}
                    className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>

                <div className="border-t border-indigo-100/70 px-5 py-5 text-sm leading-7 text-muted-foreground sm:px-6">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}

        <section className="glass-card p-8 text-center sm:p-14">
          <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">
            Rescue stock.
            <span className="gradient-text block">
              Build a smarter business.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-muted-foreground">
            Explore the tools designed to help local
            retailers make informed inventory decisions.
          </p>

          <Link
            href="/#features"
            className="brand-gradient mt-7 inline-flex items-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold shadow-lg transition-shadow hover:shadow-xl"
          >
            Explore Platform
            <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <PublicFooter />
    </>
  );
}
