"use client";

import Link from "next/link";

type MobileMenuProps = {
  isOpen?: boolean;
};

const mobileLinks = [
  { href: "/", label: "Accueil" },
  { href: "/vehicules", label: "Vehicules" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" }
];

export default function MobileMenu({ isOpen = false }: MobileMenuProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <nav>
      <ul>
        {mobileLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
