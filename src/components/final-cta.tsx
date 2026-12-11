import { Phone } from "lucide-react";
import Image from "next/image";

import closingGarden from "@/assets/images/brand/closing-garden.jpg";
import { ButtonLink } from "@/components/button-link";
import { business } from "@/content/business";

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-heading"
      className="relative isolate flex min-h-[38rem] items-center overflow-hidden bg-forest-950 text-paper lg:min-h-[46rem]"
    >
      <Image
        src={closingGarden}
        alt="Wide lawn curving between flower borders in full summer bloom"
        fill
        placeholder="blur"
        sizes="100vw"
        className="settle -z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-950/55" />
      <div className="shell py-24 text-center">
        <h2
          id="final-heading"
          className="mx-auto max-w-[16ch] text-[clamp(2.6rem,6.6vw,6rem)] leading-[1.02] tracking-[-0.025em]"
        >
          Ready to Fall in Love With Your Garden?
        </h2>
        <p className="mx-auto mt-6 max-w-[44ch] text-lg leading-relaxed lg:text-xl">
          Tell us about your ideas and let’s discuss how to transform your
          outdoor space.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="#contact" variant="stone">
            Get Your Free Quote
          </ButtonLink>
          <ButtonLink href={business.phone.href} variant="outlineLight">
            <Phone className="size-4" aria-hidden="true" />
            {business.phone.display}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
