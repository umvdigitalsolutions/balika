"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShieldCheck, ShoppingBag, X } from "lucide-react";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const categoryLinks = [
  { href: "/collections/sarees", label: "Sarees", swatch: "#a83e3c" },
  { href: "/collections/fabrics", label: "Fabrics", swatch: "#d5b06f" },
  { href: "/collections/apparels", label: "Apparels", swatch: "#404d38" },
  { href: "/collections/lifestyle", label: "Lifestyle", swatch: "#8c695d" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href) {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#d9d2b8] bg-[#fcfbf5]/97 text-[#404d38] shadow-[0_14px_34px_rgba(64,77,56,0.08)] backdrop-blur-xl">
      <div className="bg-[#8c695d] text-[#fcfbf5]">
        <div className="mx-auto flex max-w-[1600px] items-center justify-center px-6 py-2 text-center text-[10px] font-bold uppercase tracking-[0.2em] md:justify-between md:px-10 lg:px-16">
          <span className="hidden md:inline">New sari edit online</span>
          <span>Free boutique assistance on every order</span>
          <span className="hidden md:inline">Razorpay friendly checkout</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
        <div className="grid min-h-[86px] grid-cols-[auto_1fr_auto] items-center gap-4 lg:grid-cols-[260px_minmax(0,1fr)_260px]">
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] shadow-sm transition hover:border-[#8c695d] lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex w-fit items-center gap-3 justify-self-center lg:justify-self-start"
          >
            <span className="hidden grid-cols-1 gap-1 lg:grid" aria-hidden="true">
              <span className="h-1.5 w-8 bg-[#a83e3c]" />
              <span className="h-1.5 w-8 bg-[#d5b06f]" />
              <span className="h-1.5 w-8 bg-[#404d38]" />
            </span>
            <span className="relative">
              <Image
                src="/bali.png"
                alt="Balika"
                width={168}
                height={70}
                priority
                className="w-[136px] md:w-[156px]"
                style={{ height: "auto" }}
              />
              <span className="absolute -bottom-1 left-1/2 hidden h-px w-20 -translate-x-1/2 bg-[#d9d2b8] transition group-hover:w-28 md:block" />
            </span>
          </Link>

          <div className="hidden min-w-0 lg:block">
            <nav className="flex items-center justify-center gap-1">
              {primaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-[4px] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] transition ${
                    isActive(link.href)
                      ? "bg-[#f5f4f0] text-[#8c695d]"
                      : "hover:bg-[#f5f4f0] hover:text-[#8c695d]"
                  }`}
                >
                  {link.label}
                  {isActive(link.href) ? (
                    <span className="absolute inset-x-4 -bottom-1 h-px bg-[#8c695d]" />
                  ) : null}
                </Link>
              ))}
            </nav>

            <div className="mx-auto mt-2 flex max-w-2xl items-center justify-center gap-2 border-y border-[#d9d2b8] py-1.5">
              {categoryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group inline-flex items-center gap-2 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8c695d] transition hover:text-[#404d38]"
                >
                  <span
                    className="h-2.5 w-2.5 border border-[#fcfbf5] shadow-[0_0_0_1px_rgba(64,77,56,0.22)]"
                    style={{ backgroundColor: link.swatch }}
                  />
                  <span>{link.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <Link
              href="/shop"
              aria-label="Search products"
              className="hidden h-11 w-11 items-center justify-center rounded-[4px] border border-transparent transition hover:border-[#d9d2b8] hover:bg-[#f5f4f0] md:inline-flex"
            >
              <Search size={18} />
            </Link>
            <Link
              href="/shop"
              className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#404d38] px-4 text-sm font-bold text-[#fcfbf5] shadow-[0_12px_26px_rgba(64,77,56,0.2)] transition hover:bg-[#2f3b29] md:px-5"
            >
              <ShoppingBag size={17} />
              Shop
            </Link>
            <Link
              href="/admin"
              aria-label="Admin panel"
              className="hidden h-11 w-11 items-center justify-center rounded-[4px] border border-[#d9d2b8] bg-[#fcfbf5] transition hover:border-[#8c695d] hover:bg-[#f5f4f0] md:inline-flex"
            >
              <ShieldCheck size={17} />
            </Link>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-[#d9d2b8] bg-[#fcfbf5] shadow-[0_18px_36px_rgba(64,77,56,0.08)] lg:hidden">
          <nav className="mx-auto flex max-w-[1600px] flex-col gap-1 px-6 py-5">
            <div className="mb-4 rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8c695d]">
                BaliKa sari boutique
              </p>
              <div className="mt-3 flex gap-1" aria-hidden="true">
                {categoryLinks.map((link) => (
                  <span
                    key={link.label}
                    className="h-2 flex-1"
                    style={{ backgroundColor: link.swatch }}
                  />
                ))}
              </div>
            </div>

            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between rounded-[4px] px-3 py-3 text-sm font-bold transition ${
                  isActive(link.href)
                    ? "bg-[#f5f4f0] text-[#8c695d]"
                    : "hover:bg-[#f5f4f0]"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`h-px w-8 ${
                    isActive(link.href) ? "bg-[#8c695d]" : "bg-[#d9d2b8]"
                  }`}
                />
              </Link>
            ))}

            <div className="my-3 grid grid-cols-2 gap-2">
              {categoryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-[4px] border border-[#d9d2b8] px-3 py-3 text-xs font-bold uppercase tracking-[0.12em]"
                >
                  <span
                    className="h-2.5 w-2.5"
                    style={{ backgroundColor: link.swatch }}
                  />
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-[1fr_auto] gap-3">
              <Link
                href="/shop"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-[#404d38] px-4 text-sm font-bold text-[#fcfbf5]"
              >
                <ShoppingBag size={17} />
                Shop the edit
              </Link>
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                aria-label="Admin panel"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#d9d2b8]"
              >
                <ShieldCheck size={17} />
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
