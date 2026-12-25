"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/videos", label: "Videos" },
  { href: "/shows", label: "Shows" },
  { href: "/hosts", label: "Hosts" },
  { href: "/shorts", label: "Shorts" },
  { href: "/insights", label: "Insights" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  // Hide the public header on admin pages after all hooks have run
  if (pathname.startsWith("/admin")) return null;

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      id="header"
      className={`dark-glass-nav fixed top-0 left-0 right-0 z-50 ${
        isScrolled ? "scrolled" : ""
      }`}
    >
      <div className="container mx-auto px-6 py-3.5 flex justify-between items-center">
        {/* Logo and Tagline */}
        <div className="flex-shrink-0">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-2 sm:gap-4 rounded-lg"
          >
            <Image
              src="/logo3.jpg"
              alt="Dialogus Home"
              width={200}
              height={67}
              className="h-8 md:h-10 w-auto rounded-sm"
            />
            <span className="hidden lg:block font-semibold tracking-wider text-xs text-zinc-900 border-l border-zinc-900/25 pl-4">
              DEBATE DISCUSS DECIDE
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex flex-grow justify-center items-center space-x-5 lg:space-x-8"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`nav-link whitespace-nowrap py-1 ${
                isActive(link.href) ? "active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center flex-shrink-0 gap-2 lg:gap-4">
          <a
            href="https://www.youtube.com/@Dialogusdigital"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-cta font-semibold py-2 px-5 rounded-full text-sm whitespace-nowrap cursor-pointer"
          >
            Subscribe
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-zinc-900 hover:bg-black/10 transition-colors cursor-pointer z-10"
        >
          {isMenuOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-x-0 top-0 pt-20 bg-[#FDFBF7]/98 backdrop-blur-md md:hidden transform transition-all duration-300 ease-in-out min-h-dvh shadow-xl ${
          isMenuOpen
            ? "translate-x-0 opacity-100 visible"
            : "-translate-x-full opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              tabIndex={isMenuOpen ? undefined : -1}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`block text-zinc-800 text-center text-lg py-4 px-6 hover:bg-zinc-100 transition-colors duration-200 font-semibold ${
                isActive(link.href) ? "text-fuchsia-700 bg-fuchsia-50/70" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="p-6 flex flex-col gap-3 border-t border-zinc-200 mt-4">
          <a
            href="https://www.youtube.com/@Dialogusdigital"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            tabIndex={isMenuOpen ? undefined : -1}
            className="primary-cta block text-center py-3 px-4 rounded-full font-semibold"
          >
            Subscribe on YouTube
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
