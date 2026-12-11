import { MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { business } from "@/content/business";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-y bg-forest-900 text-paper"
    >
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12 xl:gap-x-24">
        <div className="lg:col-span-5">
          <h2 id="contact-heading" className="heading-xl">
            Tell us about your garden
          </h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-sage-200">
            Share a few details for a free quote, or pick up the phone if you’d
            rather talk it through.
          </p>

          <dl className="mt-10 space-y-8 border-t border-paper/20 pt-8">
            <div className="grid grid-cols-[2.25rem_1fr]">
              <dt className="col-span-2 flex items-center gap-4 text-sage-200">
                <Phone className="size-5 text-stone-300" aria-hidden="true" />
                Call us
              </dt>
              <dd className="col-start-2 mt-1">
                <a
                  href={business.phone.href}
                  className="font-display text-[2rem] leading-tight underline decoration-transparent underline-offset-8 transition-colors hover:decoration-stone-300"
                >
                  {business.phone.display}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[2.25rem_1fr]">
              <dt className="col-span-2 flex items-center gap-4 text-sage-200">
                <MapPin className="size-5 text-stone-300" aria-hidden="true" />
                Business address
              </dt>
              <dd className="col-start-2 mt-1">
                <address className="text-lg leading-relaxed not-italic">
                  {business.address.street}, {business.address.area}
                  <br />
                  {business.address.town} {business.address.postcode}
                </address>
                <a
                  href={business.links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block py-1 underline decoration-paper/40 underline-offset-4 hover:decoration-paper"
                >
                  Directions on Google Maps
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-[3px] bg-paper p-6 text-charcoal sm:p-10 lg:col-span-7 lg:p-12">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
