import Image from "next/image";

import { assets, logoSize, site } from "@/lib/brand";

type LogoProps = {
  /**
   * `full` = the complete lockup (19, XXCO, EST 2019 badge, curved wordmark).
   * `mark` = the "19" glyph alone, for the navbar and small spaces.
   */
  variant?: "full" | "mark";
  className?: string;
  /** Set on above-the-fold logos so the image is not lazy-loaded. */
  priority?: boolean;
  /** `light` flips the white artwork to ink for use on paper sections. */
  tone?: "dark" | "light";
};

/**
 * Brand logo. Always render with an explicit height (e.g. `h-8 w-auto`) so the
 * intrinsic aspect ratio is preserved and there is no layout shift.
 */
export function Logo({
  variant = "full",
  className,
  priority = false,
  tone = "dark",
}: LogoProps) {
  const size = logoSize[variant];

  return (
    <Image
      src={variant === "full" ? assets.logoFull : assets.logoMark}
      alt={`${site.name} logo`}
      width={size.width}
      height={size.height}
      priority={priority}
      className={`${className ?? ""} ${tone === "light" ? "brightness-0" : ""}`}
      draggable={false}
    />
  );
}
