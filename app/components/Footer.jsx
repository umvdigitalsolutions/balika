import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#c9ae8e] text-[#121212]">
      <div className="mx-auto max-w-[1600px] px-6 py-10 md:px-10 lg:px-16">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.7fr_1fr_1fr]">
          <div>
            <h3 className="text-3xl font-semibold">BaliKa</h3>
            <p className="mt-4 max-w-md text-sm leading-7">
              Sarees, fabrics, apparel, and textile-led lifestyle pieces chosen
              with craft, feeling, and modern ease.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex min-h-11 items-center rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5]"
            >
              Shop the edit
            </Link>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.14em]">
              Explore
            </h4>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              <Link href="/shop" className="transition hover:underline">
                Shop
              </Link>
              <Link href="/collections" className="transition hover:underline">
                Collections
              </Link>
              <Link href="/about" className="transition hover:underline">
                About
              </Link>
              <Link href="/contact" className="transition hover:underline">
                Contact
              </Link>
              <Link href="/admin" className="transition hover:underline">
                Admin
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.14em]">
              Contact
            </h4>
            <div className="mt-4 space-y-3 text-sm">
              <p className="flex gap-2">
                <Phone size={16} className="mt-0.5 shrink-0" />
                <span>+91 9818538461</span>
              </p>
              <p className="flex gap-2">
                <Mail size={16} className="mt-0.5 shrink-0" />
                <span>reema@bali-ka.com</span>
              </p>
              <p className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>15D HIG Flats Swarnim Vihar, Sector-82, Noida, U.P.</span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.14em]">
              Updates
            </h4>
            <p className="mt-4 text-sm leading-7">
              Get first notes on new arrivals, seasonal saree edits, and quiet
              boutique stories.
            </p>
            <div className="mt-4 flex gap-2">
              <Link
                href="https://instagram.com/bali_ka"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#404d38]"
                aria-label="Instagram"
              >
                <ExternalLink size={17} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#404d38]/25 pt-5 text-center text-sm">
          &copy; {new Date().getFullYear()} BaliKa. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
