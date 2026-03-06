"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#eadcc7] bg-[#fbf7f1]/90 backdrop-blur-md relative">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/bali.png"
            alt="Balika Sarees"
            width={140}
            height={60}
            priority
            className="h-auto w-[140px] transition duration-500 hover:opacity-90"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-[13px] uppercase tracking-[0.25em] text-[#5a463d]">
          <Link
            href="/"
            className="group relative transition duration-300 hover:text-[#7a1e2e]"
          >
            Home
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#7a1e2e] transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link
            href="/collections"
            className="group relative transition duration-300 hover:text-[#7a1e2e]"
          >
            Collections
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#7a1e2e] transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link
            href="/about"
            className="group relative transition duration-300 hover:text-[#7a1e2e]"
          >
            About Us
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#7a1e2e] transition-all duration-300 group-hover:w-full" />
          </Link>

          <Link
            href="/contact"
            className="group relative transition duration-300 hover:text-[#7a1e2e]"
          >
            Contact
            <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#7a1e2e] transition-all duration-300 group-hover:w-full" />
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/collections"
            className="rounded-full border border-[#cfb089] px-5 py-2 text-xs uppercase tracking-[0.25em] text-[#7a1e2e] transition duration-300 hover:bg-[#f5ebde]"
          >
            Explore
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center">
          <button
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-[#5a463d] hover:bg-[#f5ebde]"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div className={`${menuOpen ? "block" : "hidden"} md:hidden absolute inset-x-0 top-full bg-white border-t border-[#eadcc7] z-40`}>
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-3">
          <Link href="/" onClick={() => setMenuOpen(false)} className="py-2 text-base text-[#5a463d]">Home</Link>
          <Link href="/collections" onClick={() => setMenuOpen(false)} className="py-2 text-base text-[#5a463d]">Collections</Link>
          <Link href="/about" onClick={() => setMenuOpen(false)} className="py-2 text-base text-[#5a463d]">About</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="py-2 text-base text-[#5a463d]">Contact</Link>
          <Link href="/collections" onClick={() => setMenuOpen(false)} className="mt-2 inline-block rounded-full border border-[#cfb089] px-4 py-2 text-sm text-center text-[#7a1e2e]">Explore</Link>
        </div>
      </div>
    </header>
  );
}