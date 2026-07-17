import Link from "next/link";
import { cn } from "@/lib/utils";

interface PillProps {
  children: React.ReactNode;
  href?: string;
  active?: boolean;
  className?: string;
}

/** White rounded nav pill with a subtle hairline border. */
export function Pill({ children, href = "#", active, className }: PillProps) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-[12px] px-4 py-2 t-label transition-colors duration-200",
        active
          ? "bg-surface text-ink shadow-sm"
          : "text-ink/80 hover:bg-surface hover:text-ink",
        className,
      )}
    >
      {children}
    </Link>
  );
}
