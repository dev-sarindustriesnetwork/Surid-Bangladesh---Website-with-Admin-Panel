import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";

interface BrandProps {
  className?: string;
  showSubtitle?: boolean;
  variant?: "symbol" | "full";
  size?: number;
}

export function Brand({
  className = "",
  showSubtitle = true,
  variant = "symbol",
  size = 50,
}: BrandProps) {
  const logoSrc =
    variant === "full"
      ? brand.assets.fullLogoWebp || brand.assets.fullLogo
      : brand.assets.symbolWebp || brand.assets.symbol;

  return (
    <Link href="/" className={`brand ${className}`.trim()} aria-label={`${brand.name} home`}>
      <Image
        className="brand-logo"
        src={logoSrc}
        alt={`${brand.name} logo`}
        width={variant === "full" ? size * 2.4 : size}
        height={size}
        priority
      />
      <div className="brand-text-group">
        <span className="brand-name">{brand.name}</span>
        {showSubtitle && <span className="brand-sub">Non-Profit • Bangladesh</span>}
      </div>
    </Link>
  );
}
