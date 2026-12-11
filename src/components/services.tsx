import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { EnquireLink } from "@/components/enquire-link";
import { services } from "@/content/services";

/** Alternating column widths keep six services from reading as a uniform grid. */
const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section-y">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="services-heading" className="heading-xl text-forest-900 lg:col-span-7">
            Landscaping services, from the first clearance to the final planter
          </h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-charcoal-soft lg:col-span-4 lg:col-start-9">
            One job or a complete garden makeover in Milton Keynes. Choose what
            you need and ask for a free quote.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-y-20">
          {services.map((service, index) => (
            <li key={service.id} className={`group flex flex-col ${spans[index]}`}>
              <div className="relative h-72 overflow-hidden rounded-[3px] bg-stone-200 lg:h-[27rem]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 56vw, (min-width: 640px) 46vw, 92vw"
                  className="object-cover transition-transform duration-[1200ms] ease-settle group-hover:scale-[1.035]"
                />
              </div>
              <div className="mt-6 flex grow flex-col items-start">
                <h3 className="text-[1.75rem] leading-tight text-forest-900 lg:text-[2rem]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[48ch] text-[1.0625rem] leading-relaxed text-charcoal-soft">
                  {service.description}
                </p>
                <p className="mt-2 text-sage-600">{service.includes}</p>
                <EnquireLink
                  serviceId={service.id}
                  className="mt-4 inline-flex items-center gap-2 border-b border-forest-800/30 py-1.5 font-medium text-forest-800 transition-colors hover:border-forest-800"
                >
                  Enquire Now
                  <span className="sr-only"> about {service.title}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </EnquireLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
