import { Star } from "lucide-react";

/** Lucide no longer ships brand icons, so this one is drawn inline. */
export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 22v-8.2h2.8l.45-3.3H13.5V8.4c0-.95.28-1.6 1.65-1.6h1.75V3.9c-.85-.1-1.7-.15-2.55-.15-2.55 0-4.3 1.550-4.3 4.4v2.350H7.2v3.3h2.850V22h3.450Z" />
    </svg>
  );
}

/** Decorative: always pair with the rating in text. */
export function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`${className} fill-current`} strokeWidth={0} />
      ))}
    </span>
  );
}
