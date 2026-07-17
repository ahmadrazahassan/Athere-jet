"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  animate,
  type Variants,
} from "motion/react";
import { Button } from "@/components/ui/Button";
import {
  aboutStats,
  values,
  milestones,
  marqueeWords,
  type AboutStat,
} from "@/data/about";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ----------------------------------------------------------------- */
/* Small animation primitives                                         */
/* ----------------------------------------------------------------- */

/** Headline that reveals line-by-line behind a clip mask. */
function MaskLines({
  lines,
  className,
  delay = 0,
}: {
  lines: string[];
  className?: string;
  delay?: number;
}) {
  return (
    <span className={className}>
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
    </span>
  );
}

const wordContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03 } },
};
const wordChild: Variants = {
  hidden: { opacity: 0.12, y: "0.3em" },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

/** Large statement that fades in word-by-word on scroll. */
function WordReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <motion.p
      className={className}
      variants={wordContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-120px" }}
    >
      {text.split(" ").map((word, i) => (
        <motion.span key={i} variants={wordChild} className="inline-block">
          {word}
          {" "}
        </motion.span>
      ))}
    </motion.p>
  );
}

/** Animated count-up that triggers when scrolled into view. */
function Counter({ prefix = "", value, suffix = "", decimals = 0 }: AboutStat) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ----------------------------------------------------------------- */
/* Page sections                                                      */
/* ----------------------------------------------------------------- */

export function AboutSections() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(heroProgress, [0, 0.6], [1, 0]);
  const heroY = useTransform(heroProgress, [0, 1], [0, -90]);

  // Drawing line for the journey timeline.
  const lineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress: lineProgress } = useScroll({
    target: lineRef,
    offset: ["start center", "end center"],
  });
  const lineScale = useSpring(lineProgress, { stiffness: 90, damping: 30 });

  return (
    <>
      {/* ---- Hero (editorial, left-aligned, kinetic) ---- */}
      <section
        ref={heroRef}
        id="top"
        className="relative flex min-h-[100svh] flex-col justify-end pb-20 pt-32 text-on-dark"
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
            About AETHER Jets
          </motion.span>

          <h1 className="t-h1 max-w-5xl text-on-dark text-cinematic">
            <MaskLines
              lines={[
                "We don't sell jets.",
                "We deliver the sky —",
                "on your terms.",
              ]}
              delay={0.15}
            />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-10 flex flex-col gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end md:justify-between"
          >
            <p className="t-body-l max-w-md text-white/80 text-cinematic">
              Since 2010, pairing the world&apos;s most discerning owners with
              extraordinary aircraft — with precision, discretion, and care.
            </p>
            <div className="flex gap-3">
              <Button href="/#fleet" variant="secondary">
                Browse Fleet
              </Button>
              <Button href="/contact">Contact Us</Button>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ---- Kinetic marquee ---- */}
      <section className="relative overflow-hidden border-y border-white/12 py-8">
        <div className="flex">
          {[0, 1].map((dup) => (
            <motion.div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-10 pr-10"
              animate={{ x: ["0%", "-100%"] }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            >
              {marqueeWords.map((word) => (
                <span key={word} className="flex items-center gap-10">
                  <span className="t-h3 whitespace-nowrap font-semibold uppercase tracking-tight text-on-dark">
                    {word}
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-white/50" />
                </span>
              ))}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---- Manifesto (word reveal) ---- */}
      <section className="container-edge section-pad">
        <p className="mb-10 t-label uppercase tracking-[0.18em] text-white/50">
          Our Philosophy
        </p>
        <WordReveal
          text="We curate the freedom to go anywhere, at any time — without compromise, and without exception. That conviction has guided every acquisition since the very first."
          className="t-h2 max-w-5xl text-balance text-on-dark text-cinematic"
        />
      </section>

      {/* ---- Story (sticky asymmetric) ---- */}
      <section className="container-edge section-pad pt-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="mb-5 t-label uppercase tracking-[0.18em] text-white/50">
              Our Story
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="t-h2 text-balance text-on-dark text-cinematic"
            >
              Built on a single conviction.
            </motion.h2>
          </div>

          <div className="flex flex-col gap-10">
            {[
              "That buying a private jet should feel as refined as flying one. No pressure, no opacity — only clarity, expertise, and aircraft worthy of your name.",
              "What began as a single acquisition desk is now a global marketplace trusted across more than forty countries. Our advisors are pilots, engineers, and aviation lawyers who obsess over provenance and the thousand details that separate a good aircraft from a great one.",
              "We move quietly, act decisively, and stay with you long after the keys change hands.",
            ].map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                className={
                  i === 0
                    ? "t-body-l text-white/85 text-cinematic"
                    : "t-body text-muted"
                }
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Stats (hairline grid, count-up, no card bg) ---- */}
      <section className="container-edge pb-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/12 bg-white/[0.06] lg:grid-cols-4">
          {aboutStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-3 bg-ink/30 p-8 backdrop-blur-md"
            >
              <span className="text-5xl font-bold leading-none text-on-dark sm:text-6xl">
                <Counter {...stat} />
              </span>
              <span className="t-label text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Values (editorial list, bare icons) ---- */}
      <section id="values" className="container-edge section-pad">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="t-h2 max-w-xl text-balance text-on-dark text-cinematic">
            The standard we hold ourselves to.
          </h2>
          <p className="t-body max-w-sm text-muted">
            Four principles guide every acquisition we touch — and every
            relationship we keep.
          </p>
        </div>

        <ul className="border-b border-white/12">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <motion.li
                key={value.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                className="group grid grid-cols-[auto_1fr] items-start gap-6 border-t border-white/12 py-9 sm:grid-cols-[5rem_1fr_auto] sm:gap-10"
              >
                <span className="t-h3 font-medium text-white/30">
                  0{i + 1}
                </span>
                <div className="max-w-xl">
                  <h3 className="t-h3 text-on-dark transition-transform duration-300 group-hover:translate-x-1">
                    {value.title}
                  </h3>
                  <p className="t-body mt-3 text-muted">{value.description}</p>
                </div>
                <Icon
                  className="col-start-2 mt-1 h-7 w-7 text-white/45 transition-colors duration-300 group-hover:text-white sm:col-start-3"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </motion.li>
            );
          })}
        </ul>
      </section>

      {/* ---- Journey (self-drawing timeline) ---- */}
      <section id="journey" className="container-edge section-pad pt-0">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="mb-5 t-label uppercase tracking-[0.18em] text-white/50">
              Our Journey
            </p>
            <h2 className="t-h2 text-balance text-on-dark text-cinematic">
              Sixteen years, one altitude.
            </h2>
            <p className="t-body mt-6 max-w-sm text-muted">
              From a single desk to a global standard — the milestones that
              shaped how we fly.
            </p>
          </div>

          <ol ref={lineRef} className="relative ml-1 pl-10">
            {/* track + drawing progress line */}
            <span
              className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-white/12"
              aria-hidden="true"
            />
            <motion.span
              style={{ scaleY: lineScale }}
              className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-white"
              aria-hidden="true"
            />
            {milestones.map((m, i) => (
              <motion.li
                key={m.year}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
                className="relative pb-14 last:pb-0"
              >
                <span
                  className="absolute -left-[42px] top-1.5 h-2.5 w-2.5 rounded-full bg-white ring-4 ring-white/10"
                  aria-hidden="true"
                />
                <span className="t-label text-white/55">{m.year}</span>
                <h3 className="t-h3 mt-2 text-on-dark">{m.title}</h3>
                <p className="t-body mt-2 max-w-md text-muted">
                  {m.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
