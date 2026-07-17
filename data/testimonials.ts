export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  image: string;
  alt: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "james-mitchell",
    quote:
      "Outstanding service from start to finish — a truly professional team and an exceptional aircraft throughout.",
    name: "James Mitchell",
    role: "Gulfstream G650 Owner",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80",
    alt: "Portrait of James Mitchell",
  },
  {
    id: "elena-rossi",
    quote:
      "They understood exactly what I needed and delivered beyond every expectation. A seamless acquisition.",
    name: "Elena Rossi",
    role: "Falcon 8X Owner",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&q=80",
    alt: "Portrait of Elena Rossi",
  },
  {
    id: "david-chen",
    quote:
      "Precise, discreet, and remarkably thorough. The only brokerage I would trust with an acquisition of this scale.",
    name: "David Chen",
    role: "Global 7500 Owner",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=80",
    alt: "Portrait of David Chen",
  },
];

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "20+", label: "Years of Experience" },
  { value: "120+", label: "Aircraft Delivered" },
];
