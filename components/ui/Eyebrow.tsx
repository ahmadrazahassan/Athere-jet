import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

/** Uppercase, letter-spaced grey section label. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return <p className={cn("t-eyebrow", className)}>{children}</p>;
}
