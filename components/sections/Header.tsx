"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { navLinks } from "@/data/nav";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [open, setOpen] = useState(false);

  // Lock body scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-transparent">
      <div className="container-edge flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="text-xl font-bold uppercase tracking-tight text-on-dark"
          aria-label="AETHER JETS — home"
        >
          Aether Jets
        </Link>

        {/* Center nav (desktop) */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-[16px] border border-line bg-surface/60 p-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Pill href={link.href}>{link.label}</Pill>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right CTA (desktop) */}
        <div className="hidden lg:block">
          <Button href="/contact">Contact Sales</Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-surface text-ink lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-edge flex h-20 items-center justify-between">
              <span className="text-xl font-bold uppercase tracking-tight text-on-dark">
                Aether Jets
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-surface text-ink"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="container-edge flex flex-1 flex-col justify-center gap-2"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 t-h2 font-semibold"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="container-edge pb-10">
              <Button href="/contact" className="w-full justify-between">
                Contact Sales
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
