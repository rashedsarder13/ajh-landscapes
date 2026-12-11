import { cacheLife } from "next/cache";

import { EnquireLink } from "@/components/enquire-link";
import { FacebookIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { business, navigation } from "@/content/business";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

const link =
  "inline-block py-1.5 text-sage-200 underline decoration-transparent underline-offset-4 transition-colors hover:text-paper hover:decoration-paper/50";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="bg-forest-950 text-paper">
      <div className="shell pt-16 pb-28 md:pb-12 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-[34ch] leading-relaxed text-sage-200">
              Landscaping and garden transformations in Bletchley, Milton Keynes
              and nearby areas.
            </p>
            <a
              href={business.links.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 py-1.5 hover:underline hover:underline-offset-4"
            >
              <FacebookIcon className="size-5" />
              Follow us on Facebook
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <nav aria-labelledby="footer-explore" className="lg:col-span-2">
            <h2 id="footer-explore" className="text-xl">
              Explore
            </h2>
            <ul className="mt-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services" className="lg:col-span-3">
            <h2 id="footer-services" className="text-xl">
              Services
            </h2>
            <ul className="mt-3">
              {services.map((service) => (
                <li key={service.id}>
                  <EnquireLink serviceId={service.id} className={link}>
                    {service.title}
                  </EnquireLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xl">Contact</h2>
            <a href={business.phone.href} className={`mt-3 ${link}`}>
              {business.phone.international}
            </a>
            <address className="py-1.5 leading-relaxed text-sage-200 not-italic">
              {business.address.street}, {business.address.area}
              <br />
              {business.address.town} {business.address.postcode}
            </address>
            <a
              href={business.links.googleListing}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              Find us on Google Maps
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/15 pt-6 text-sage-200 lg:flex-row lg:justify-between">
          <p>
            © <CurrentYear /> {business.name}. All rights reserved.
          </p>
          {projects.some((project) => project.illustrative) && (
            <p>Photography on this site is illustrative.</p>
          )}
        </div>
      </div>
    </footer>
  );
}
