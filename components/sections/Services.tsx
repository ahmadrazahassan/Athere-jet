import Image from "next/image";
import { ShieldCheck, FileCheck2, Wrench } from "lucide-react";
import { services, type Service } from "@/data/services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** Bento placement per service id (desktop spans). */
const span: Record<string, string> = {
  airworthiness: "lg:col-span-1 lg:row-span-2",
  maintenance: "lg:col-span-2",
  warranty: "lg:col-span-1",
  interior: "lg:col-span-1",
  financing: "lg:col-span-3",
};

function ServiceCard({ service }: { service: Service }) {
  if (service.variant === "dark") {
    return (
      <article
        className={cn(
          "surface-dark relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[20px] p-6 text-on-dark",
          span[service.id],
        )}
      >
        {/* Faint geometric icons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 flex gap-3 text-white/10"
        >
          <ShieldCheck className="h-16 w-16" />
          <FileCheck2 className="h-16 w-16" />
          <Wrench className="h-16 w-16" />
        </div>
        <FileCheck2 className="h-7 w-7 text-white/70" aria-hidden="true" />
        <h3 className="t-h3 max-w-xs text-on-dark">{service.title}</h3>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group relative min-h-[220px] overflow-hidden rounded-[20px] border border-line bg-white/5",
        span[service.id],
      )}
    >
      {service.image ? (
        <Image
          src={service.image}
          alt={service.alt ?? service.title}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0" />
      <h3 className="absolute bottom-5 left-5 right-5 t-h3 text-on-dark">
        {service.title}
      </h3>
    </article>
  );
}

export function Services() {
  return (
    <section id="services" className="container-edge section-pad">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12">
        {/* Left column */}
        <Reveal className="flex flex-col justify-between gap-10">
          <div>
            <Eyebrow className="mb-5">Services</Eyebrow>
            <h2 className="t-h2 text-balance text-on-dark text-cinematic">
              We&apos;re Way More Than a Brokerage
            </h2>
          </div>
          <div className="flex flex-col items-start gap-6">
            <p className="t-body text-muted">
              Premium aircraft deserve premium service — and that&apos;s exactly
              what you&apos;ll get.
            </p>
            <Button href="#fleet">Browse Fleet</Button>
          </div>
        </Reveal>

        {/* Right: bento grid */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
