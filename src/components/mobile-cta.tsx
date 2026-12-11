"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { business } from "@/content/business";

/**
 * Call and quote buttons fixed to the bottom of small screens. Steps aside
 * while the hero or contact section, which have their own buttons, is showing.
 */
export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showing = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) showing.add(entry.target);
          else showing.delete(entry.target);
        }
        setVisible(showing.size === 0);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    for (const id of ["home", "contact"]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 bg-paper pb-[env(safe-area-inset-bottom)] shadow-[0_-1px_0_rgb(22_41_31/0.15)] transition-transform duration-500 ease-settle md:hidden ${
        visible ? "" : "translate-y-full"
      }`}
    >
      <a
        href={business.phone.href}
        className="flex min-h-15 items-center justify-center gap-2 font-medium text-forest-900"
      >
        <Phone className="size-4" aria-hidden="true" />
        Call now
      </a>
      <a
        href="#contact"
        className="flex min-h-15 items-center justify-center bg-forest-800 font-medium text-paper"
      >
        Get a Free Quote
      </a>
    </div>
  );
}
