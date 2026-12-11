
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  size?: number;
}

export function BrandLogo({
  className,
  showText = true,
  size = 44,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="StockRescue AI home"
      className={cn(
        "inline-flex items-center gap-3",
        className
      )}
    >
      <Image
        src="/logo.svg"
        alt=""
        width={size}
        height={size}
        className="shrink-0"
      />

      {showText && (
        <span className="text-xl font-bold tracking-tight text-brand-dark">
          StockRescue
          <span className="text-brand"> AI</span>
        </span>
      )}
    </Link>
  );
}
