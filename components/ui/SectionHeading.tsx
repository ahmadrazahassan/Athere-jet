import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  /** Optional right-aligned block (button + supporting copy). */
  aside?: React.ReactNode;
  className?: string;
}

/**
 * Section header with an eyebrow + large title on the left and an optional
 * aside on the right. Collapses to a single column on small screens.
 */
export function SectionHeading({
  eyebrow,
  title,
  aside,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <Reveal className="max-w-2xl">
        <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
        <h2 className="t-h2 text-balance text-on-dark text-cinematic">{title}</h2>
      </Reveal>
      {aside ? (
        <Reveal delay={0.1} className="lg:max-w-sm lg:shrink-0">
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
