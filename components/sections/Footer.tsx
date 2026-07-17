import Link from "next/link";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const columns: { heading: string; links: { label: string; href: string }[] }[] =
  [
    {
      heading: "Explore",
      links: [
        { label: "Home", href: "/" },
        { label: "Fleet", href: "/#fleet" },
        { label: "Acquire", href: "/#services" },
        { label: "Financing", href: "/#faq" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Blog", href: "#" },
      ],
    },
  ];

export function Footer() {
  return (
    <footer id="footer">
      <div className="container-edge pb-10 pt-20 sm:pt-28">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Left: headline + CTA */}
          <Reveal className="max-w-xl">
            <h2 className="t-h2 text-balance text-on-dark text-cinematic">
              Ready to fly your dream jet?
            </h2>
            <p className="t-body mt-5 max-w-md text-muted">
              Curated business jets from the world&apos;s most prestigious
              manufacturers since 2010.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <Button href="/contact">Contact Us</Button>
              <Link
                href="#"
                aria-label="Find us on the map"
                className="flex h-12 w-12 items-center justify-center rounded-[14px] surface-dark text-on-dark transition-transform duration-200 hover:scale-[1.03]"
              >
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Right: link columns */}
          <Reveal delay={0.1} className="flex gap-16 sm:gap-24">
            {columns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <p className="t-eyebrow mb-5">{col.heading}</p>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="t-body text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </Reveal>
        </div>

        {/* Giant wordmark */}
        <div className="mt-20 overflow-hidden">
          <h2
            className="t-display select-none whitespace-nowrap leading-[0.8] text-white/90 text-cinematic"
            aria-hidden="true"
          >
            AETHER JETS
          </h2>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="t-label">
            © 2026 AETHER JETS — ALL RIGHTS RESERVED
          </p>
          <p className="t-label">
            Terms &amp; Conditions | Privacy Policy | Cookie Policy
          </p>
        </div>
      </div>
    </footer>
  );
}
