import { content as atpl } from "./atpl/content";

export type BrochureListing = {
  number: number;
  slug: string;
  name: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  iconImage: string;
  ready: boolean;
};

export const brochures: BrochureListing[] = [
  {
    number: 1,
    slug: "atpl",
    name: atpl.company,
    description: atpl.heroLine,
    coverImage: atpl.images.hero,
    coverAlt: atpl.imageAlt.cover,
    iconImage: atpl.images.logo,
    ready: true,
  },
  {
    number: 2,
    slug: "brochure-2",
    name: "Brochure 2",
    description: "Details for this brochure will be available soon.",
    coverImage: "/images/hero-units.jpg",
    coverAlt: "Placeholder cover for brochure 2",
    iconImage: "/images/logo.png",
    ready: false,
  },
  {
    number: 3,
    slug: "brochure-3",
    name: "Brochure 3",
    description: "Details for this brochure will be available soon.",
    coverImage: "/images/hero-units.jpg",
    coverAlt: "Placeholder cover for brochure 3",
    iconImage: "/images/logo.png",
    ready: false,
  },
  {
    number: 4,
    slug: "brochure-4",
    name: "Brochure 4",
    description: "Details for this brochure will be available soon.",
    coverImage: "/images/hero-units.jpg",
    coverAlt: "Placeholder cover for brochure 4",
    iconImage: "/images/logo.png",
    ready: false,
  },
];

export const catalogCopy = {
  title: "Online Brochures",
  subtitle: "Explore the Air Trendz brochure collection.",
  comingSoon: "Coming soon",
  notFoundTitle: "Brochure not found",
  notFoundMessage: "The brochure you are looking for is unavailable or has moved.",
  backToHome: "Back to all brochures",
  metadataDescription: "Browse Air Trendz company brochures and product information.",
};
