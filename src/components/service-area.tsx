import { Navigation } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { business } from "@/content/business";

export function ServiceArea() {
  return (
    <section aria-labelledby="area-heading" className="grid lg:grid-cols-2">
      <div className="shell section-y flex flex-col justify-center lg:mr-0 lg:max-w-[44rem] lg:pr-16">
        <h2 id="area-heading" className="heading-xl text-forest-900">
          Landscapers in Bletchley and Milton Keynes
        </h2>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-charcoal-soft">
          We’re based in Bletchley and work on gardens across Milton Keynes and
          nearby surrounding areas. Not sure whether you’re in range? Send your
          postcode with your enquiry, or give us a call.
        </p>
        <address className="mt-8 text-lg leading-relaxed not-italic">
          {business.address.street}, {business.address.area}
          <br />
          {business.address.town} {business.address.postcode}
        </address>
        <div className="mt-8">
          <ButtonLink
            href={business.links.directions}
            external
            variant="outlineDark"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Get directions
          </ButtonLink>
        </div>
      </div>
      <iframe
        src={business.links.mapEmbed}
        title={`Map showing ${business.name} in Bletchley, Milton Keynes`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-96 w-full border-0 bg-stone-200 saturate-[0.65] lg:h-full lg:min-h-[38rem]"
      />
    </section>
  );
}
