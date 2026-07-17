import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  icon?: LucideIcon;
  className?: string;
  "aria-label"?: string;
}

/**
 * Pill button with a contrasting rounded-square icon chip on the right.
 * - primary  : dark pill, white text, white chip with black arrow
 * - secondary: light pill, black text, black chip with white arrow
 */
export function Button({
  children,
  href = "#",
  variant = "primary",
  icon: Icon = ArrowRight,
  className,
  ...rest
}: ButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-[14px] py-[14px] pl-7 pr-[14px] t-label",
        "shadow-sm transition-transform duration-200 ease-out hover:scale-[1.02]",
        isPrimary
          ? "surface-dark text-on-dark"
          : "bg-surface text-ink border border-line",
        className,
      )}
      {...rest}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-[10px]",
          isPrimary ? "bg-surface text-ink" : "bg-ink text-on-dark",
        )}
      >
        <Icon className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
