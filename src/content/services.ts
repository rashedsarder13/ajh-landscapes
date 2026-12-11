import type { StaticImageData } from "next/image";

import featuresPlanters from "@/assets/images/services/features-planters.jpg";
import fencingDecking from "@/assets/images/services/fencing-decking.jpg";
import gardenClearance from "@/assets/images/services/garden-clearance.jpg";
import gardenTransformations from "@/assets/images/services/garden-transformations.jpg";
import grassTurfing from "@/assets/images/services/grass-turfing.jpg";
import patioPaving from "@/assets/images/services/patio-paving.jpg";

export type Service = {
  id: string;
  title: string;
  description: string;
  includes: string;
  image: StaticImageData;
  alt: string;
};

export const services: Service[] = [
  {
    id: "patio-paving",
    title: "Patio & Paving",
    description:
      "Beautiful outdoor spaces using quality paving and carefully considered finishing details.",
    includes: "New patios, patio extensions, Indian sandstone",
    image: patioPaving,
    alt: "Stone patio slabs being laid and brushed in beside a brick garden wall",
  },
  {
    id: "garden-transformations",
    title: "Garden Transformations",
    description:
      "Transform overgrown or underused gardens into attractive, practical outdoor spaces.",
    includes: "Complete makeovers, general landscaping",
    image: gardenTransformations,
    alt: "English back garden with a curved lawn, layered shrubs and purple planting",
  },
  {
    id: "fencing-decking",
    title: "Fencing & Decking",
    description:
      "Improve privacy, functionality, and the appearance of your outdoor space.",
    includes: "Garden fencing, timber decking",
    image: fencingDecking,
    alt: "Timber deck with two garden chairs in low evening sunlight",
  },
  {
    id: "grass-turfing",
    title: "Artificial Grass & Turfing",
    description:
      "Create a fresh, attractive lawn and improve the usability of your garden.",
    includes: "Artificial grass, new turf, lawn improvements",
    image: grassTurfing,
    alt: "Hands unrolling fresh turf onto prepared soil",
  },
  {
    id: "garden-clearance",
    title: "Garden Clearance",
    description:
      "Clear unwanted growth and prepare outdoor spaces for a complete transformation.",
    includes: "Overgrown gardens, preparation for new work",
    image: gardenClearance,
    alt: "Wheelbarrow piled with garden cuttings on a lawn in front of a clipped hedge",
  },
  {
    id: "features-planters",
    title: "Garden Features & Planters",
    description:
      "Add character and structure with thoughtfully designed garden features.",
    includes: "Planters, garden features",
    image: featuresPlanters,
    alt: "Raised planters filled with trailing foliage against a dark timber fence",
  },
];

/** Options for the "Service required" field on the quote form. */
export const serviceOptions = [
  ...services.map(({ id, title }) => ({ value: id, label: title })),
  { value: "other", label: "Something else / not sure yet" },
];
