"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/music", label: "My Music" },
  { href: "/listen-watch", label: "Listen / Watch" },
  { href: "/blog", label: "Monologues" },
  { href: "/calendar", label: "Calendar" },
  { href: "/hire", label: "Hire Me" },
  {
    href: "https://kozmikmusic.bigcartel.com",
    label: "Buy Stuff",
    external: true,
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cobalt/95 backdrop-blur-md shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/images/logo-pink.png"
            alt="Kozmic Music"
            width={240}
            height={80}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map(({ href, label, external }) =>
            external ? (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs tracking-widest font-built text-pink/70
                           hover:text-pink transition-colors duration-200 uppercase"
              >
                {label}
              </a>
            ) : (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 text-xs tracking-widest font-built uppercase transition-colors duration-200
                  ${
                    pathname === href
                      ? "text-pink border-b border-pink"
                      : "text-pink/70 hover:text-pink"
                  }`}
              >
                {label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-pink p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-cobalt border-t border-pink/20 px-6 py-6 flex flex-col gap-4">
          {links.map(({ href, label, external }) =>
            external ? (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm tracking-widest font-built text-pink/70 hover:text-pink uppercase"
              >
                {label}
              </a>
            ) : (
              <Link
                key={href}
                href={href}
                className={`text-sm tracking-widest font-built uppercase ${
                  pathname === href ? "text-pink" : "text-pink/70"
                }`}
              >
                {label}
              </Link>
            )
          )}
        </div>
      )}
    </header>
  );
}