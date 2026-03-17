"use client";

import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/ml-systems", label: "ML Systems" },
  { href: "/nlp-systems/showcase", label: "NLP" },
  { href: "/rag/document-assistant", label: "RAG" },
  { href: "/projects", label: "Projects" },
  { href: "/ml-systems/observability", label: "Observability" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden />
          Mohammad Amiri
        </Link>
        <nav>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
