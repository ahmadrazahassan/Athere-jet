import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { jets } from "@/data/jets";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedJets() {
  return (
    <section id="fleet" className="container-edge section-pad">
      <SectionHeading
        eyebrow="Featured Aircraft"
        title={
          <>
            Performance Meets
            <br className="hidden sm:block" /> Prestige
          </>
        }
        aside={
          <div className="flex flex-col items-start gap-5">
            <Button href="#fleet" variant="secondary">
              Browse Fleet
            </Button>
            <p className="t-body text-muted">
              Handpicked from our collection. Each one represents the pinnacle of
              private aviation today.
            </p>
          </div>
        }
      />

      <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {jets.map((jet, i) => (
          <Reveal as="li" key={jet.id} delay={i * 0.08}>
            <article className="glass group flex h-full flex-col rounded-[20px] p-3 transition-colors duration-300 hover:bg-white/10">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-white/5">
                <Image
                  src={jet.image}
                  alt={jet.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-[12px] surface-dark text-on-dark">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="t-h3">{jet.model}</h3>
                  <span className="t-h3 whitespace-nowrap">{jet.price}</span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="t-label text-muted">{jet.year}</span>
                  <span className="t-label text-muted">{jet.tag}</span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
