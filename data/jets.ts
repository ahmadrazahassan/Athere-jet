export interface Jet {
  id: string;
  model: string;
  price: string;
  year: number;
  tag: string;
  image: string;
  alt: string;
}

export const jets: Jet[] = [
  {
    id: "gulfstream-g700",
    model: "Gulfstream G700",
    price: "$78,000,000",
    year: 2024,
    tag: "Flagship",
    image:
      "https://images.unsplash.com/photo-1583416750470-965b2707b355?w=1200&q=80",
    alt: "Gulfstream G700 private jet on the apron",
  },
  {
    id: "bombardier-global-7500",
    model: "Bombardier Global 7500",
    price: "$73,000,000",
    year: 2023,
    tag: "Ultra Long Range",
    image:
      "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=1200&q=80",
    alt: "Bombardier Global 7500 private jet exterior",
  },
  {
    id: "dassault-falcon-8x",
    model: "Dassault Falcon 8X",
    price: "$58,000,000",
    year: 2024,
    tag: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=1200&q=80",
    alt: "Dassault Falcon 8X private jet on the runway",
  },
];
