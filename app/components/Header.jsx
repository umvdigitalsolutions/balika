"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, ShieldCheck, ShoppingBag, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#d9d2b8] bg-[#fcfbf5]/95 text-[#404d38] backdrop-blur">
      <div className="border-b border-[#d9d2b8] bg-[#8c695d] px-6 py-2 text-center text-[11px] font-bold uppercase tracking-[0.16em] text-white">
        New arrivals just landed / Sign up for boutique updates
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-3 md:px-10 lg:px-16">
        <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-[#8c695d]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <Link href="/" className="flex shrink-0 items-center justify-center">
          <Image
            src="/bali.png"
            alt="Balika"
            width={154}
            height={65}
            priority
            className="h-auto w-[132px] md:w-[154px]"
          />
        </Link>

        <div className="flex items-center justify-end gap-2">
          <Link
            href="/shop"
            aria-label="Search products"
            className="hidden h-10 w-10 items-center justify-center rounded-[4px] border border-transparent transition hover:border-[#d9d2b8] md:inline-flex"
          >
            <Search size={18} />
          </Link>
          <Link
            href="/shop"
            className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-[#404d38] px-4 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
          >
            <ShoppingBag size={17} />
            Shop
          </Link>
          <Link
            href="/admin"
            aria-label="Admin panel"
            className="hidden h-10 w-10 items-center justify-center rounded-[4px] border border-[#d9d2b8] transition hover:border-[#8c695d] md:inline-flex"
          >
            <ShieldCheck size={17} />
          </Link>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-[#d9d2b8] bg-[#fcfbf5] md:hidden">
          <nav className="mx-auto flex max-w-[1600px] flex-col gap-1 px-6 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-[4px] px-3 py-3 text-sm font-bold transition hover:bg-[#f5f4f0]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center gap-2 rounded-[4px] border border-[#d9d2b8] px-3 py-3 text-sm font-bold"
            >
              <ShieldCheck size={17} />
              Admin panel
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
