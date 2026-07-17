export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  featured?: boolean;
  custom?: boolean;
  /** Display price per billing mode. */
  price: { acquisition: string; annual: string };
  period: { acquisition: string; annual: string };
  cta: string;
  features: string[];
}

export const pricingTiers: PricingTier[] = [
  {
    id: "advisory",
    name: "Advisory",
    tagline: "For a single, considered acquisition.",
    price: { acquisition: "$25,000", annual: "$60,000" },
    period: { acquisition: "per acquisition", annual: "per year" },
    cta: "Start Advisory",
    features: [
      "Market analysis & curated shortlist",
      "Independent valuation guidance",
      "Pre-purchase inspection coordination",
      "Negotiation & closing support",
      "Email & phone support",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    tagline: "Full white-glove acquisition, end to end.",
    featured: true,
    price: { acquisition: "$75,000", annual: "$180,000" },
    period: { acquisition: "per acquisition", annual: "per year" },
    cta: "Choose Signature",
    features: [
      "Everything in Advisory",
      "Dedicated senior advisor",
      "200-point airworthiness & provenance review",
      "Financing & leasing arrangement",
      "International delivery & registration",
      "Priority 24/7 support",
    ],
  },
  {
    id: "private-office",
    name: "Private Office",
    tagline: "Bespoke fleet strategy & management.",
    custom: true,
    price: { acquisition: "Custom", annual: "Custom" },
    period: { acquisition: "by invitation", annual: "by invitation" },
    cta: "Request Invitation",
    features: [
      "Everything in Signature",
      "Multi-aircraft acquisition & disposal",
      "Ongoing fleet & operations management",
      "Tax structuring & jurisdiction strategy",
      "Discreet off-market sourcing",
      "Named relationship principal",
    ],
  },
];

export const pricingIncludes: string[] = [
  "No obligation consultation",
  "Fully transparent fees",
  "Worldwide aircraft access",
  "Strict confidentiality",
];
