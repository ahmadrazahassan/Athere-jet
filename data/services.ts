export interface Service {
  id: string;
  title: string;
  /** "image" cards show a photo with a white label; "dark" is a solid card. */
  variant: "image" | "dark";
  image?: string;
  alt?: string;
}

export const services: Service[] = [
  {
    id: "airworthiness",
    title: "Full Airworthiness Inspection",
    variant: "image",
    image:
      "https://images.unsplash.com/photo-1559268950-2d7ceb2efa3a?w=1000&q=80",
    alt: "Engineer inspecting a private jet engine",
  },
  {
    id: "maintenance",
    title: "Verified Maintenance History",
    variant: "dark",
  },
  {
    id: "warranty",
    title: "Warranty & Support Programs",
    variant: "image",
    image:
      "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1000&q=80",
    alt: "Maintenance crew servicing an aircraft in a hangar",
  },
  {
    id: "interior",
    title: "Interior Detailing & Refurbishment",
    variant: "image",
    image:
      "https://images.unsplash.com/photo-1540339832862-474599807836?w=1000&q=80",
    alt: "Luxury private jet cabin interior",
  },
  {
    id: "financing",
    title: "Aircraft Financing & Leasing",
    variant: "image",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1000&q=80",
    alt: "Advisor reviewing financing documents",
  },
];
