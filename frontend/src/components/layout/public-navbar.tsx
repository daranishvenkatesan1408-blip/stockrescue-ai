
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
];

export function PublicNavbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="glass-navbar mx-auto max-w-7xl rounded-2xl"
      >
        <div className="flex min-h-18 items-center justify-between gap-4 px-4 sm:px-6">
          <BrandLogo size={40} />

          {/* Desktop navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  pathname === item.href
                    ? "page"
                    : undefined
                }
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand",
                  pathname === item.href
                    ? "text-brand"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop action */}
          <Link
            href="/#features"
            className="brand-gradient hidden items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-md transition-shadow hover:shadow-lg lg:inline-flex"
          >
            Explore Platform
            <ArrowUpRight size={16} />
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/60 text-brand-dark transition-colors hover:bg-white lg:hidden"
          >
            {menuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-white/70 px-4 pb-5 pt-3 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={
                    pathname === item.href
                      ? "page"
                      : undefined
                  }
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    pathname === item.href
                      ? "bg-indigo-100/80 text-brand"
                      : "text-muted-foreground hover:bg-white/70 hover:text-brand"
                  )}
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/#features"
                onClick={() => setMenuOpen(false)}
                className="brand-gradient mt-2 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Explore Platform
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
