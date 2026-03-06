import Link from "next/link";

const contactWays = [
  {
    label: "Call",
    value: "+91 9818538461",
    href: "tel:+919818538461",
    note: "For orders, styling queries, and personal assistance.",
  },
  {
    label: "Email",
    value: "reema@bali-ka.com",
    href: "mailto:reema@bali-ka.com",
    note: "For collaborations, gifting, and curated conversations.",
  },
  {
    label: "WhatsApp",
    value: "Connect on WhatsApp",
    href: "https://api.whatsapp.com/",
    note: "A quick and graceful way to connect with the brand.",
  },
];

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/bali_ka" },
  { name: "TikTok", href: "https://tiktok.com" },
];

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden bg-[#fbf7f1] text-[#2d201b]">
      {/* background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-120px] top-[-80px] h-[260px] w-[260px] rounded-full bg-[#7a1e2e]/6 blur-3xl" />
        <div className="absolute right-[-100px] top-[18%] h-[280px] w-[280px] rounded-full bg-[#c8a46b]/10 blur-3xl" />
        <div className="absolute bottom-[-120px] left-[20%] h-[240px] w-[240px] rounded-full bg-[#eadcc7]/80 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#7a1e2e_1px,transparent_1px),linear-gradient(to_bottom,#7a1e2e_1px,transparent_1px)] bg-[size:46px_46px]" />
      </div>

      {/* hero */}
      <section className="relative mx-auto max-w-7xl px-6 pb-14 pt-20 md:px-10 lg:px-16 lg:pt-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="animate-[luxuryFade_0.8s_ease-out]">
            <p className="mb-4 text-[11px] uppercase tracking-[0.38em] text-[#9c7748]">
              Contact BaliKa
            </p>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] md:text-6xl lg:text-7xl">
              A graceful way
              <span className="block text-[#7a1e2e]">to reach us</span>
            </h1>

            <div className="mt-8 h-px w-28 bg-gradient-to-r from-[#bb945e] to-transparent" />

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#5e4a40] md:text-lg">
              For thoughtful purchases, curated saree conversations, festive
              selections, or simply to connect with the world of BaliKa, we
              would love to hear from you.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[#5e4a40] md:text-lg">
              Calm, personal, and refined — a contact page designed more like an
              invitation than a form.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="mailto:reema@bali-ka.com"
                className="group inline-flex items-center gap-2 rounded-full bg-[#7a1e2e] px-7 py-3 text-sm font-medium text-white transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#651826] hover:shadow-[0_18px_35px_rgba(122,30,46,0.18)]"
              >
                Write to BaliKa
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="tel:+919818538461"
                className="rounded-full border border-[#cfb089] bg-white/70 px-7 py-3 text-sm font-medium text-[#7a1e2e] backdrop-blur transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#f5ebde]"
              >
                Call the Studio
              </Link>
            </div>
          </div>

          {/* right visual - refined, not bulky */}
          <div className="animate-[luxuryFade_1s_ease-out]">
            <div className="relative mx-auto max-w-[560px]">
              <div className="absolute inset-0 rounded-[2.4rem] bg-[radial-gradient(circle_at_top_right,rgba(122,30,46,0.10),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(200,164,107,0.12),transparent_35%)] blur-2xl" />

              <div className="relative overflow-hidden rounded-[2.4rem] border border-[#e6d5bf] bg-[#fffaf4]/92 p-6 shadow-[0_24px_60px_rgba(60,35,20,0.08)] backdrop-blur-sm">
                <div className="rounded-[2rem] bg-[linear-gradient(135deg,#5b1826_0%,#7a1e2e_45%,#b18657_100%)] p-8 text-white shadow-[0_18px_40px_rgba(90,30,40,0.16)]">
                  <p className="text-[11px] uppercase tracking-[0.34em] text-[#f1d8ae]">
                    Studio Contact
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold leading-tight">
                    Personal assistance,
                    <span className="block text-[#f7e7cb]">
                      with quiet luxury
                    </span>
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-7 text-[#f8ead7]/90">
                    Reach BaliKa through email, phone, or WhatsApp for a more
                    thoughtful and personal experience.
                  </p>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-[#eadcc7] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-[#9c7748]">
                      Email
                    </p>
                    <p className="mt-3 text-lg font-semibold text-[#7a1e2e] break-all">
                      reema@bali-ka.com
                    </p>
                    <p className="mt-3 text-sm leading-6 text-[#6b574d]">
                      For enquiries, orders, and collaborations.
                    </p>
                  </div>

                  <div className="rounded-[1.5rem] border border-[#eadcc7] bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md">
                    <p className="text-[11px] uppercase tracking-[0.32em] text-[#9c7748]">
                      Call
                    </p>
                    <p className="mt-3 text-lg font-semibold text-[#2d201b]">
                      +91 9818538461
                    </p>
                    <p className="mt-3 text-sm leading-6 text-[#6b574d]">
                      Speak with us for styling and personal guidance.
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-[1.5rem] border border-[#eadcc7] bg-[#fcf7f0] p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md">
                  <p className="text-[11px] uppercase tracking-[0.32em] text-[#9c7748]">
                    Address
                  </p>
                  <p className="mt-3 text-base leading-8 text-[#2d201b]">
                    15D HIG Flats Swarnim Vihar, Sector-82, Noida-201304 U.P.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* contact cards */}
      <section className="relative mx-auto max-w-7xl px-6 py-10 md:px-10 lg:px-16">
        <div className="grid gap-6 md:grid-cols-3">
          {contactWays.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative overflow-hidden rounded-[2rem] border border-[#e1cdb3] bg-[#fffaf4]/85 p-8 shadow-[0_18px_45px_rgba(60,35,20,0.06)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(60,35,20,0.10)] animate-[luxuryFade_0.8s_ease-out]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#7a1e2e] via-[#c39a64] to-transparent" />

              <p className="text-[11px] uppercase tracking-[0.34em] text-[#9c7748]">
                {item.label}
              </p>
              <h3 className="mt-5 text-2xl font-semibold leading-tight text-[#7a1e2e]">
                {item.value}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#5e4a40]">
                {item.note}
              </p>

              <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#2d201b]">
                Connect
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* socials */}
      <section className="px-6 py-20 md:px-10 lg:px-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.4rem] border border-[#dbc2a2] bg-[#6b1c2a]">
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#d4a96a]/15 blur-3xl" />
          <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-white/8 blur-3xl" />

          <div className="relative grid gap-12 px-8 py-14 md:px-12 lg:grid-cols-[1fr_0.92fr]">
            <div className="text-white animate-[luxuryFade_0.9s_ease-out]">
              <p className="text-[11px] uppercase tracking-[0.35em] text-[#f1d8ae]">
                Visit / Reach Out
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
                A house of textiles,
                <span className="block text-[#f5dfbc]">taste, and timeless craft</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#f7ead7]/90">
                Reach out through the studio, email, WhatsApp, or social
                platforms for a more personal BaliKa experience.
              </p>
            </div>

            <div className="grid gap-4 self-center">
              {socialLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group rounded-[1.5rem] border border-white/15 bg-white/10 px-6 py-5 text-white backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:bg-white/15"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.3em] text-[#f1d8ae]">
                        Social
                      </p>
                      <p className="mt-2 text-xl font-medium">{item.name}</p>
                    </div>
                    <span className="text-lg transition-transform duration-500 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </Link>
              ))}

              <Link
                href="https://api.whatsapp.com/"
                className="group rounded-[1.5rem] border border-white/15 bg-[#c49a63]/15 px-6 py-5 text-white backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:bg-[#c49a63]/25"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.3em] text-[#f1d8ae]">
                      Quick Connect
                    </p>
                    <p className="mt-2 text-xl font-medium">WhatsApp</p>
                  </div>
                  <span className="text-lg transition-transform duration-500 group-hover:translate-x-1">
                    ↗
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}