import Image from "next/image";

import gardenPath from "@/assets/images/brand/garden-path.jpg";
import { ButtonLink } from "@/components/button-link";
import { business, reputationThemes } from "@/content/business";

export function WhyUs() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-y">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12 xl:gap-x-24">
        <div className="relative h-96 overflow-hidden rounded-[3px] lg:col-span-5 lg:h-auto lg:min-h-[46rem]">
          <Image
            src={gardenPath}
            alt="Curving path of stone slabs and pebbles edged in brick, winding between clipped hedges"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="settle object-cover object-bottom"
          />
        </div>

        <div className="lg:col-span-7 lg:py-6">
          <h2 id="about-heading" className="heading-xl text-forest-900">
            Why choose {business.shortName}?
          </h2>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-charcoal-soft">
            Handing your garden over to someone takes trust. These are the
            qualities that come through in customer feedback about working with
            us.
          </p>

          <dl className="mt-10 lg:mt-12">
            {reputationThemes.map((theme) => (
              <div
                key={theme.title}
                className="grid gap-x-8 gap-y-1.5 border-t border-forest-900/15 py-5 sm:grid-cols-[14rem_1fr]"
              >
                <dt className="font-display text-xl leading-snug text-forest-900">
                  {theme.title}
                </dt>
                <dd className="leading-relaxed text-charcoal-soft">
                  {theme.body}
                </dd>
              </div>
            ))}
          </dl>

          <ButtonLink href="#contact" variant="forest" className="mt-6">
            Talk to us about your garden
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
