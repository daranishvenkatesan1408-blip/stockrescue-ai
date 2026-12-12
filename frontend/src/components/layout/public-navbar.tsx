
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  ArrowUpRight,
  LogIn,
  LayoutDashboard,
  LoaderCircle,
} from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { LogoutButton } from "@/components/auth/logout-button";
import { createClient } from "@/lib/supabase/client";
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

  const [authenticated, setAuthenticated] =
    useState(false);

  const [authLoading, setAuthLoading] =
    useState(true);

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setAuthenticated(Boolean(session?.user));
        setAuthLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="glass-navbar mx-auto max-w-7xl rounded-2xl"
      >
        <div className="flex min-h-18 items-center justify-between gap-4 px-4 sm:px-6">

          <BrandLogo size={40} />

          {/* Desktop navigation */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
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
                  "whitespace-nowrap text-sm font-medium transition-colors hover:text-brand",
                  pathname === item.href
                    ? "text-brand"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop authentication actions */}
          <div className="hidden items-center gap-3 lg:flex">

            {authLoading ? (
              <div
                role="status"
                className="flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground"
              >
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Loading...
              </div>
            ) : authenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="brand-gradient inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-3 text-sm font-semibold shadow-md transition-shadow hover:shadow-lg"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>

                <LogoutButton />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-white/70 hover:text-brand"
                >
                  <LogIn size={17} />
                  Sign in
                </Link>

                <Link
                  href="/signup"
                  className="brand-gradient inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold shadow-md transition-shadow hover:shadow-lg"
                >
                  Get started
                  <ArrowUpRight size={16} />
                </Link>
              </>
            )}
          </div>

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
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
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

              <div className="mt-2 space-y-3 border-t border-indigo-100 pt-4">

                {authLoading ? (
                  <div
                    role="status"
                    className="flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground"
                  >
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Loading...
                  </div>
                ) : authenticated ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="brand-gradient flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>

                    <div className="flex justify-center">
                      <LogoutButton />
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-center gap-2 rounded-xl border border-indigo-100 bg-white/60 px-5 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-white"
                    >
                      <LogIn size={18} />
                      Sign in
                    </Link>

                    <Link
                      href="/signup"
                      onClick={() => setMenuOpen(false)}
                      className="brand-gradient flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                    >
                      Get started
                      <ArrowUpRight size={17} />
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
