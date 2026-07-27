"use client";

import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Doctors", href: "#doctors" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            aria-label="Luniva Dental Home"
            className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-sky-500 rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-sky-600 to-emerald-500 flex items-center justify-center shadow-md shadow-blue-500/20 text-white shrink-0">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2C7.5 2 4 5.5 4 10c0 3 1.5 5.5 3 8 1 1.5 2 3.5 2 4h6c0-.5 1-2.5 2-4 1.5-2.5 3-5 3-8 0-4.5-3.5-8-8-8z" />
                <path d="M9 10c0 1.7 1.3 3 3 3s3-1.3 3-3" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Luniva <span className="text-sky-600 font-semibold">Dental</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-sky-600 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-sm hover:shadow-md border border-slate-800/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2.5" aria-hidden="true"></span>
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="p-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {isMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2.5 text-base font-medium text-slate-700 hover:text-sky-600 hover:bg-slate-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-100">
              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center w-full px-6 py-3 text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2.5" aria-hidden="true"></span>
                Book Appointment
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

