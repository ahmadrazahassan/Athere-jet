export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Fleet", href: "/#fleet" },
  { label: "Acquire", href: "/#services" },
  { label: "Financing", href: "/#faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
