export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    id: "financing",
    question: "What financing options do you offer?",
    answer:
      "We partner with a wide network of aviation lenders to offer flexible financing and leasing solutions tailored to each acquisition.",
  },
  {
    id: "inspections",
    question: "Do you handle pre-purchase inspections?",
    answer:
      "Yes. Every aircraft undergoes a full independent airworthiness inspection and records review before closing.",
  },
  {
    id: "delivery",
    question: "Can you manage international delivery and registration?",
    answer:
      "We coordinate end-to-end delivery, acceptance, import, and registration in your jurisdiction.",
  },
  {
    id: "trade-ins",
    question: "Do you accept trade-ins?",
    answer:
      "Absolutely. We provide market-accurate valuations and can apply your current aircraft toward your next acquisition.",
  },
];
