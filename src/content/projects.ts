import type { StaticImageData } from "next/image";

import artificialGrass from "@/assets/images/projects/artificial-grass.jpg";
import clearance from "@/assets/images/projects/clearance.jpg";
import decking from "@/assets/images/projects/decking.jpg";
import gardenFencing from "@/assets/images/projects/garden-fencing.jpg";
import gardenMakeover from "@/assets/images/projects/garden-makeover.jpg";
import sandstonePatio from "@/assets/images/projects/sandstone-patio.jpg";

export const projectCategories = [
  { id: "all", label: "Everything" },
  { id: "patios", label: "Patios" },
  { id: "makeovers", label: "Makeovers" },
  { id: "lawns", label: "Lawns" },
  { id: "fencing-decking", label: "Fencing & decking" },
] as const;

export type ProjectCategory = Exclude<
  (typeof projectCategories)[number]["id"],
  "all"
>;

export type Project = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  serviceId: string;
  image: StaticImageData;
  alt: string;
  /**
   * true  = licensed stock photo, labelled "Illustrative" on the site.
   * false = a genuine, completed AJH Landscapes project.
   * The on-page notice disappears once every project is genuine.
   */
  illustrative: boolean;
};

export const projects: Project[] = [
  {
    id: "sandstone-patio",
    title: "Indian sandstone patio",
    description:
      "Warm natural stone for a seating area that suits traditional brick.",
    category: "patios",
    serviceId: "patio-paving",
    image: sandstonePatio,
    alt: "Cast iron bistro set on buff stone slabs beneath a white bay window",
    illustrative: true,
  },
  {
    id: "garden-makeover",
    title: "Modern garden makeover",
    description:
      "Paving, planting and lawn working together as one usable space.",
    category: "makeovers",
    serviceId: "garden-transformations",
    image: gardenMakeover,
    alt: "Curved paved terrace with garden seating, surrounded by borders and lawn",
    illustrative: true,
  },
  {
    id: "artificial-grass",
    title: "Artificial grass installation",
    description: "An even, green lawn that runs neatly up to the paving.",
    category: "lawns",
    serviceId: "grass-turfing",
    image: artificialGrass,
    alt: "Bright green lawn meeting a paved terrace along the back of a brick house",
    illustrative: true,
  },
  {
    id: "garden-fencing",
    title: "Garden fencing",
    description: "Vertical timber that adds privacy and sets off the planting.",
    category: "fencing-decking",
    serviceId: "fencing-decking",
    image: gardenFencing,
    alt: "Vertical timber slat fence behind leafy evergreen planting",
    illustrative: true,
  },
  {
    id: "decking",
    title: "Decking",
    description: "A level timber terrace for eating and relaxing outdoors.",
    category: "fencing-decking",
    serviceId: "fencing-decking",
    image: decking,
    alt: "Wide timber deck with an outdoor dining table beneath a dark pergola",
    illustrative: true,
  },
  {
    id: "clearance",
    title: "Garden clearance and transformation",
    description: "Where many projects start: a good space hidden by growth.",
    category: "makeovers",
    serviceId: "garden-clearance",
    image: clearance,
    alt: "Overgrown garden with a weathered timber fence in front of brick houses",
    illustrative: true,
  },
];
