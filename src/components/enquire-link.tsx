"use client";

import type { ReactNode } from "react";

export const SELECT_SERVICE_EVENT = "ajh:select-service";

/**
 * Jumps to the quote form with the service already chosen. Without JavaScript
 * it is still a working link to the form.
 */
export function EnquireLink({
  serviceId,
  className,
  children,
  onNavigate,
}: {
  serviceId: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => {
        onNavigate?.();
        window.dispatchEvent(
          new CustomEvent(SELECT_SERVICE_EVENT, { detail: serviceId }),
        );
      }}
    >
      {children}
    </a>
  );
}
