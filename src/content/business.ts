/**
 * Verified business facts. Everything the site says about AJH Landscapes Ltd
 * comes from this file, so there is one place to correct or update it.
 */

const PLACE_ID = "ChIJGcXooJZVdkgRuPspSEgBCSc";
const ADDRESS_LINE = "84 Caernarvon Cres, Bletchley, Milton Keynes MK3 7DP";

export const business = {
  name: "AJH Landscapes Ltd",
  shortName: "AJH Landscapes",
  phone: {
    display: "07562 761328",
    international: "+44 7562 761328",
    href: "tel:+447562761328",
    e164: "+447562761328",
  },
  address: {
    line: ADDRESS_LINE,
    street: "84 Caernarvon Cres",
    area: "Bletchley",
    town: "Milton Keynes",
    postcode: "MK3 7DP",
    country: "GB",
  },
  /** Pin position on the public Google Maps listing. */
  geo: { latitude: 51.9916453, longitude: -0.7625684 },
  rating: {
    score: "4.9",
    outOf: "5",
    count: 48,
    /** When the figures were last checked. Update together with the numbers. */
    asOf: "September 2026",
  },
  links: {
    googleListing: `https://www.google.com/maps/search/?api=1&query=AJH+Landscapes+Ltd&query_place_id=${PLACE_ID}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`AJH Landscapes Ltd, ${ADDRESS_LINE}`)}&destination_place_id=${PLACE_ID}`,
    mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(`AJH Landscapes Ltd, ${ADDRESS_LINE}`)}&z=14&hl=en-GB&output=embed`,
    facebook: "https://www.facebook.com/AJHLandscapesLtd",
  },
} as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#our-work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

/** Reputation themes drawn from public customer feedback. */
export const reputationThemes = [
  {
    title: "Attention to detail",
    body: "Cuts, joints, edges and levels. The small decisions are what make a finished garden look right.",
  },
  {
    title: "Professional, respectful service",
    body: "It’s your home as well as our workplace, and customers mention being treated that way.",
  },
  {
    title: "Helpful advice and suggestions",
    body: "Bring a full plan or just a rough idea. You’ll get practical suggestions on what could work in your space.",
  },
  {
    title: "Quality finishing",
    body: "Customers talk about how complete the result looks, right down to the final touches.",
  },
  {
    title: "Efficient completion",
    body: "Feedback highlights work that keeps moving, so you can get back out into your garden.",
  },
  {
    title: "Clean, tidy work areas",
    body: "Outdoor work is messy by nature. Customers notice when the site is looked after.",
  },
] as const;

export const processSteps = [
  {
    title: "Get in touch",
    body: "Call, or send the short form below with a few lines about your garden.",
  },
  {
    title: "Discuss your garden",
    body: "Talk through how you use the space, what isn’t working and what you’d love to have.",
  },
  {
    title: "Receive your quote",
    body: "Get a free quote for the work you’ve discussed, and ask anything you’re unsure about.",
  },
  {
    title: "Transform your outdoor space",
    body: "Once you’re happy to go ahead, the work begins and your garden takes shape.",
  },
] as const;

export type Review = {
  author: string;
  text: string;
  /** Link to the original public review. Required, so every quote is checkable. */
  sourceUrl: string;
};

/**
 * Deliberately empty: full review text and attribution could not be verified.
 * Add real Google reviews here (with their source link) and they will appear
 * in the reviews section. Never add invented or paraphrased quotes.
 */
export const verifiedReviews: Review[] = [];
