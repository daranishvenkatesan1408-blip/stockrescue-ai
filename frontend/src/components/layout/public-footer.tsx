import Link from "next/link";
import { ArrowUpRight, Leaf } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";

const platformLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQs", href: "/about#faq" },
  { label: "System Status", href: "/status" },
];

const solutions = [
  "Inventory Management",
  "Expiry Risk Prediction",
  "Demand Forecasting",
  "Smart Discounts",
  "Restocking Recommendations",
  "Surplus Stock Matching",
  "Retail Analytics",
];

export function PublicFooter() {
  return (
    <footer className="mt-16 px-4 pb-5 sm:px-6">
      <div className="glass-card mx-auto max-w-7xl overflow-hidden">
        <div className="grid gap-10 p-7 sm:grid-cols-2 sm:p-10 lg:grid-cols-[1.5fr_1fr_1fr]">

          {/* Brand information */}
          <div>
            <BrandLogo size={44} />

            <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
              Helping local retailers reduce inventory
              waste, make smarter stock decisions, and
              build more sustainable businesses through
              intelligent technology.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-4 py-2 text-xs font-semibold text-emerald-700">
              <Leaf size={15} />
              Less waste. Smarter retail.
            </div>
          </div>

          {/* Platform navigation */}
          <div>
            <h2 className="mb-5 text-sm font-bold text-brand-dark">
              Platform
            </h2>

            <ul className="space-y-3">
              {platformLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    {item.label}

                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform solutions */}
          <div>
            <h2 className="mb-5 text-sm font-bold text-brand-dark">
              Our Solutions
            </h2>

            <ul className="space-y-3">
              {solutions.map((solution) => (
                <li
                  key={solution}
                  className="text-sm text-muted-foreground"
                >
                  {solution}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-indigo-100/80 bg-white/25 px-7 py-5 text-center sm:flex-row sm:px-10 sm:text-left">
          <p className="text-xs text-muted-foreground">
            &copy; 2026 StockRescue AI. All rights reserved.
          </p>

          <p className="text-xs font-medium text-muted-foreground">
            Built for smarter local commerce.
          </p>
        </div>
      </div>
    </footer>
  );
}