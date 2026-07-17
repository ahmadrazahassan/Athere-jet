import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Frosted-glass call-to-action. No video of its own — the fixed cinematic
 * bed shows softly through the glass for a clean, high-end finish.
 */
export function CTABanner() {
  return (
    <section className="container-edge section-pad">
      <Reveal>
        <div className="glass-strong relative overflow-hidden rounded-[28px] px-6 py-24 text-center sm:py-32">
          {/* Subtle top sheen */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-center gap-6">
            <h2 className="t-h2 max-w-2xl text-balance text-on-dark text-cinematic">
              Ready to Experience Your Dream Jet?
            </h2>
            <p className="t-body-l max-w-xl text-white/75">
              Book a private viewing and feel what true performance means. Every
              aircraft available for immediate inspection.
            </p>
            <Button href="/contact" variant="secondary">
              Schedule a Private Viewing
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
