import {
  Globe2,
  ShieldCheck,
  Gem,
  Headset,
  type LucideIcon,
} from "lucide-react";

export interface AboutStat {
  prefix?: string;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
}

export const aboutStats: AboutStat[] = [
  { value: 2010, label: "Founded" },
  { value: 120, suffix: "+", label: "Aircraft Delivered" },
  { prefix: "$", value: 2.4, suffix: "B", decimals: 1, label: "Total Sales Value" },
  { value: 40, suffix: "+", label: "Countries Served" },
];

export const marqueeWords: string[] = [
  "Discretion",
  "Precision",
  "Provenance",
  "Global Reach",
  "White-Glove Service",
  "Beyond the Clouds",
];

export interface Value {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const values: Value[] = [
  {
    id: "curation",
    title: "Uncompromising Curation",
    description:
      "Every aircraft is vetted against a 200-point standard. If it isn't exceptional, it never reaches you.",
    icon: Gem,
  },
  {
    id: "discretion",
    title: "Absolute Discretion",
    description:
      "Private by design. Your acquisition, your identity, and your terms remain strictly confidential.",
    icon: ShieldCheck,
  },
  {
    id: "reach",
    title: "Global Reach",
    description:
      "A worldwide network of operators, lenders, and OEMs that opens doors most brokerages can't.",
    icon: Globe2,
  },
  {
    id: "service",
    title: "White-Glove Service",
    description:
      "A dedicated advisor from first conversation to first flight — and for every mile after.",
    icon: Headset,
  },
];

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const milestones: Milestone[] = [
  {
    year: "2010",
    title: "The beginning",
    description:
      "Founded on a single conviction — that buying a private jet should feel as refined as flying one.",
  },
  {
    year: "2015",
    title: "Going global",
    description:
      "Opened acquisition desks across three continents and closed our first $100M in transactions.",
  },
  {
    year: "2020",
    title: "A new standard",
    description:
      "Introduced our 200-point airworthiness and provenance standard, now an industry benchmark.",
  },
  {
    year: "2026",
    title: "Beyond the clouds",
    description:
      "120+ aircraft delivered and $2.4B in value — trusted by owners in over forty countries.",
  },
];
