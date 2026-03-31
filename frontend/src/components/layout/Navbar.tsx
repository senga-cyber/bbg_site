import Link from "next/link";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/vehicules", label: "Vehicules" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "A propos" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  return (
    <nav>
      <ul>
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
