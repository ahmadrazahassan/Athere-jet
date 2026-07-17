"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Mail, Phone, MapPin, Clock, ArrowRight, Check } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const details = [
  {
    icon: Mail,
    label: "Email",
    value: "acquisitions@aetherjets.com",
    href: "mailto:acquisitions@aetherjets.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (212) 555-0110",
    href: "tel:+12125550110",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value: "432 Park Avenue, New York, NY",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Sat · 7am–11pm — 24/7 for owners",
  },
];

const offices = [
  { city: "New York", role: "Global Headquarters" },
  { city: "London", role: "European Desk" },
  { city: "Dubai", role: "Middle East Desk" },
  { city: "Singapore", role: "Asia-Pacific Desk" },
];

const interests = ["Acquisition", "Sale", "Financing", "General Enquiry"];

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

export function ContactSections() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  const [interest, setInterest] = useState(interests[0]);
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* ---- Hero ---- */}
      <section
        ref={heroRef}
        id="top"
        className="relative flex min-h-[78svh] flex-col justify-end pb-16 pt-32 text-on-dark"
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
            Contact
          </motion.span>

          <h1 className="t-h1 max-w-4xl text-on-dark text-cinematic">
            <MaskLines
              lines={["Let's begin the", "conversation."]}
              delay={0.15}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-8 max-w-lg t-body-l text-white/80 text-cinematic"
          >
            Tell us what you&apos;re looking for. A dedicated advisor will reply
            within one business day — discreetly, and without obligation.
          </motion.p>
        </motion.div>
      </section>

      {/* ---- Details + Form ---- */}
      <section className="container-edge section-pad">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Details (editorial, bare icons) */}
          <div>
            <h2 className="t-h3 text-on-dark">Speak with an advisor.</h2>
            <ul className="mt-8 border-b border-white/12">
              {details.map((d, i) => {
                const Icon = d.icon;
                const content = (
                  <>
                    <Icon
                      className="mt-0.5 h-6 w-6 shrink-0 text-white/45 transition-colors duration-300 group-hover:text-white"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="flex flex-col">
                      <span className="t-label text-white/50">{d.label}</span>
                      <span className="mt-1 t-body text-on-dark">{d.value}</span>
                    </span>
                  </>
                );
                return (
                  <motion.li
                    key={d.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                    className="border-t border-white/12"
                  >
                    {d.href ? (
                      <a
                        href={d.href}
                        className="group flex items-start gap-4 py-6"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="group flex items-start gap-4 py-6">
                        {content}
                      </div>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="glass rounded-[24px] p-6 sm:p-10"
          >
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white text-ink"
                >
                  <Check className="h-7 w-7" />
                </motion.span>
                <h3 className="t-h3 text-on-dark">Message received.</h3>
                <p className="mt-3 max-w-sm t-body text-muted">
                  Thank you. A dedicated advisor will be in touch within one
                  business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field id="firstName" label="First name" autoComplete="given-name" />
                  <Field id="lastName" label="Last name" autoComplete="family-name" />
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field id="email" label="Email" type="email" autoComplete="email" />
                  <Field id="phone" label="Phone" type="tel" autoComplete="tel" required={false} />
                </div>

                {/* Interest pills */}
                <fieldset className="flex flex-col gap-3">
                  <legend className="t-label text-white/70">
                    I&apos;m interested in
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setInterest(opt)}
                        aria-pressed={interest === opt}
                        className={
                          "rounded-full border px-4 py-2 t-label transition-colors duration-200 " +
                          (interest === opt
                            ? "border-white bg-white text-ink"
                            : "border-white/20 text-white/75 hover:border-white/50")
                        }
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="t-label text-white/70">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about the aircraft or service you have in mind…"
                    className="resize-none rounded-[12px] border border-white/15 bg-white/5 px-4 py-3 t-body text-on-dark placeholder:text-white/40 focus:border-white/40 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group mt-2 inline-flex items-center justify-center gap-3 self-start rounded-[14px] py-[14px] pl-7 pr-[14px] t-label surface-dark text-on-dark shadow-sm transition-transform duration-200 ease-out hover:scale-[1.02]"
                >
                  <span>Send Enquiry</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-surface text-ink">
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ---- Offices ---- */}
      <section className="container-edge section-pad pt-0">
        <p className="mb-8 t-label uppercase tracking-[0.18em] text-white/50">
          Our Desks
        </p>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/12 bg-white/[0.06] lg:grid-cols-4">
          {offices.map((o, i) => (
            <motion.div
              key={o.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
              className="flex flex-col gap-2 bg-ink/30 p-8 backdrop-blur-md"
            >
              <span className="t-h3 text-on-dark">{o.city}</span>
              <span className="t-label text-muted">{o.role}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  required = true,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="t-label text-white/70">
        {label}
        {!required && <span className="text-white/35"> (optional)</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="rounded-[12px] border border-white/15 bg-white/5 px-4 py-3 t-body text-on-dark placeholder:text-white/40 focus:border-white/40 focus:outline-none"
      />
    </div>
  );
}
