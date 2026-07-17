"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import { pricingTiers, pricingIncludes } from "@/data/pricing";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
type Billing = "acquisition" | "annual";

/** Headline that reveals line-by-line behind a clip mask. */
function MaskLines({ lines, delay = 0 }: { lines: string[]; delay?: number }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, delay: delay + i * 0.12, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </>
  );
}

export function PricingSections() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  const [billing, setBilling] = useState<Billing>("acquisition");

  return (
    <>
      {/* ---- Hero ---- */}
      <section
        ref={heroRef}
        id="top"
        className="relative flex min-h-[72svh] flex-col justify-end pb-14 pt-32 text-on-dark"
      >
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="container-edge w-full"
        >
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-8 inline-flex items-center gap-2 t-label uppercase tracking-[0.18em] text-white/70"
          >
            <span className="h-px w-8 bg-white/50" />
            Pricing
          </motion.span>

          <h1 className="t-h1 max-w-4xl text-on-dark text-cinematic">
            <MaskLines
              lines={["Transparent fees.", "Extraordinary aircraft."]}
              delay={0.15}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-8 max-w-lg t-body-l text-white/80 text-cinematic"
          >
            Choose the level of partnership that fits your ambitions. No hidden
            costs, no surprises — only clarity from first call to first flight.
          </motion.p>
        </motion.div>
      </section>

      {/* ---- Plans ---- */}
      <section className="container-edge section-pad pt-8">
        {/* Billing toggle */}
        <div className="mb-12 flex justify-center">
          <div className="glass inline-flex items-center gap-1 rounded-full p-1">
            {(
              [
                ["acquisition", "Per Acquisition"],
                ["annual", "Annual Partnership"],
              ] as [Billing, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setBilling(key)}
                aria-pressed={billing === key}
                className="relative rounded-full px-5 py-2 t-label transition-colors duration-200"
              >
                {billing === key && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10",
                    billing === key ? "text-ink" : "text-white/75",
                  )}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier, i) => (
            <motion.article
              key={tier.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className={cn(
                "relative flex h-full flex-col rounded-[24px] p-8",
                tier.featured
                  ? "bg-white text-ink shadow-2xl"
                  : "glass text-on-dark",
              )}
            >
              {tier.featured && (
                <span className="absolute right-6 top-8 rounded-full bg-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide text-on-dark">
                  Most Popular
                </span>
              )}

              <h2
                className={cn(
                  "t-h3",
                  tier.featured ? "text-ink" : "text-on-dark",
                )}
              >
                {tier.name}
              </h2>
              <p
                className={cn(
                  "mt-2 t-body",
                  tier.featured ? "text-ink/60" : "text-muted",
                )}
              >
                {tier.tagline}
              </p>

              {/* Price */}
              <div className="mt-8 flex items-end gap-2">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={tier.price[billing]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="text-5xl font-bold leading-none"
                  >
                    {tier.price[billing]}
                  </motion.span>
                </AnimatePresence>
                <span
                  className={cn(
                    "pb-1 t-label",
                    tier.featured ? "text-ink/50" : "text-muted",
                  )}
                >
                  {tier.period[billing]}
                </span>
              </div>

              {/* Features */}
              <ul className="mt-8 flex flex-1 flex-col gap-4">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={cn(
                        "mt-0.5 h-5 w-5 shrink-0",
                        tier.featured ? "text-ink" : "text-white",
                      )}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        "t-body",
                        tier.featured ? "text-ink/80" : "text-white/80",
                      )}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="/contact"
                className={cn(
                  "group mt-10 inline-flex items-center justify-between gap-3 rounded-[14px] py-[14px] pl-7 pr-[14px] t-label transition-transform duration-200 ease-out hover:scale-[1.02]",
                  tier.featured
                    ? "surface-dark text-on-dark"
                    : "bg-white text-ink",
                )}
              >
                <span>{tier.cta}</span>
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-[10px]",
                    tier.featured ? "bg-white text-ink" : "bg-ink text-on-dark",
                  )}
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Always included */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {pricingIncludes.map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 t-label text-white/70"
            >
              <Check className="h-4 w-4 text-white" strokeWidth={2} />
              {item}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
