
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { EntranceAnimation } from "@/components/layout/entrance-animation";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const introScript = `
(function () {
  try {
    var seen = sessionStorage.getItem(
      "stockrescue-intro-seen"
    );

    var reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!seen && !reducedMotion) {
      document.documentElement.setAttribute(
        "data-intro",
        "pending"
      );

      window.setTimeout(function () {
        document.documentElement.removeAttribute(
          "data-intro"
        );
      }, 5000);
    }
  } catch (error) {
    // Keep the website accessible.
  }
})();
`;

export const metadata: Metadata = {
  title: {
    default: "StockRescue AI | Rescue stock. Grow smarter.",
    template: "%s | StockRescue AI",
  },
  description:
    "StockRescue AI helps local retailers reduce inventory waste, forecast demand, manage expiry risks, discover smart discounts, and make better stock decisions.",
  applicationName: "StockRescue AI",
  keywords: [
    "StockRescue AI",
    "Inventory Management",
    "Demand Forecasting",
    "Expiry Risk",
    "Smart Discounts",
    "Retail Analytics",
    "Surplus Stock",
  ],
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <style>{`
          html[data-intro="pending"] #stockrescue-content {
            visibility: hidden;
          }
        `}</style>

        <script
          dangerouslySetInnerHTML={{
            __html: introScript,
          }}
        />
      </head>

      <body className="min-h-full flex flex-col">
        <EntranceAnimation />

        <div
          id="stockrescue-content"
          className="flex min-h-dvh flex-1 flex-col"
        >
          {children}
        </div>
      </body>
    </html>
  );
}
