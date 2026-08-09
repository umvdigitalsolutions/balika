import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from "lucide-react";

const contactWays = [
  {
    icon: Phone,
    label: "Call",
    value: "+91 9818538461",
    href: "tel:+919818538461",
    note: "For orders, styling queries, and personal assistance.",
  },
  {
    icon: Mail,
    label: "Email",
    value: "reema@bali-ka.com",
    href: "mailto:reema@bali-ka.com",
    note: "For collaborations, gifting, catalog queries, and support.",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with BaliKa",
    href: "https://api.whatsapp.com/send?phone=919818538461",
    note: "A quick way to ask about availability before checkout.",
  },
];

export const metadata = {
  title: "Contact BaliKa",
  description: "Contact BaliKa for orders, styling help, and e-commerce support.",
};

export default function ContactPage() {
  return (
    <main className="bg-[#fcfbf5] text-[#404d38]">
      <section className="mx-auto grid max-w-[1600px] gap-6 px-6 py-10 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-16">
        <div className="flex min-h-[420px] flex-col justify-center rounded-[8px] bg-[#f5f4f0] p-6 md:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
            Contact BaliKa
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Personal help for thoughtful online orders
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8">
            Reach out for product availability, styling guidance, gifting,
            order support, or custom catalog conversations.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/shop#cart"
              className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-[#404d38] px-5 text-sm font-bold text-[#fcfbf5] transition hover:bg-[#2f3b29]"
            >
              <ShoppingBag size={18} />
              Continue shopping
            </Link>
            <Link
              href="https://api.whatsapp.com/send?phone=919818538461"
              className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-[#404d38] px-5 text-sm font-bold transition hover:bg-[#fcfbf5]"
            >
              WhatsApp us
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="rounded-[8px] bg-[#404d38] p-6 text-[#fcfbf5] md:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#c9ae8e]">
            Studio Details
          </p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight">
            BaliKa is available for orders and personal guidance
          </h2>
          <div className="mt-8 space-y-5 text-sm leading-7">
            <div className="flex gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-[#c9ae8e]" />
              <p>15D HIG Flats Swarnim Vihar, Sector-82, Noida-201304 U.P.</p>
            </div>
            <div className="flex gap-3">
              <Phone size={18} className="mt-1 shrink-0 text-[#c9ae8e]" />
              <p>+91 9818538461</p>
            </div>
            <div className="flex gap-3">
              <Mail size={18} className="mt-1 shrink-0 text-[#c9ae8e]" />
              <p className="break-all">reema@bali-ka.com</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#d9d2b8] bg-[#c9ae8e]/35">
        <div className="mx-auto grid max-w-[1600px] gap-4 px-6 py-5 text-sm font-bold uppercase tracking-[0.14em] md:grid-cols-3 md:px-10 lg:px-16">
          <p>Order assistance</p>
          <p className="md:text-center">Styling guidance</p>
          <p className="md:text-right">Catalog queries</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-14 md:px-10 lg:px-16">
        <div className="grid gap-5 md:grid-cols-3">
          {contactWays.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="group rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] p-6 transition hover:-translate-y-0.5 hover:border-[#404d38]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#404d38] text-[#fcfbf5]">
                  <Icon size={19} />
                </div>
                <p className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
                  {item.label}
                </p>
                <h3 className="mt-2 text-2xl font-semibold break-words">
                  {item.value}
                </h3>
                <p className="mt-3 text-sm leading-7">{item.note}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  Connect
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-6 px-6 pb-16 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-16">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
            Customer Care
          </p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl">
            Need help choosing the right piece?
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Link
            href="/collections"
            className="rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] p-6 transition hover:-translate-y-0.5 hover:border-[#404d38]"
          >
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
              Discover
            </p>
            <h3 className="mt-3 text-2xl font-semibold">Browse collections</h3>
            <p className="mt-3 text-sm leading-7">
              Start with sarees, fabrics, apparels, or lifestyle edits.
            </p>
          </Link>
          <Link
            href="https://instagram.com/bali_ka"
            className="rounded-[8px] border border-[#d9d2b8] bg-[#f5f4f0] p-6 transition hover:-translate-y-0.5 hover:border-[#404d38]"
          >
            <div className="flex items-center gap-3">
              <ExternalLink size={20} />
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8c695d]">
                Social
              </p>
            </div>
            <h3 className="mt-3 text-2xl font-semibold">Follow BaliKa</h3>
            <p className="mt-3 text-sm leading-7">
              See new arrivals, craft stories, and styling updates.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}
