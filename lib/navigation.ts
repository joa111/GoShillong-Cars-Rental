export type NavItem = {
  href: string;
  label: string;
};

export const navItems: readonly NavItem[] = [
  { href: "/cars", label: "Cars" },
  { href: "/routes", label: "Routes" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/rental-terms-faq", label: "Rental terms" },
  { href: "/contact", label: "Contact" },
] as const;
