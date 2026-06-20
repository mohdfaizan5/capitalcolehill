import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Camera,
  CirclePlay,
  Mail,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Profile", href: "#profile" },
  { label: "Mandate", href: "#links" },
  { label: "Insights", href: "#media" },
  { label: "Contact", href: "#contact" },
];

const socialLinks: Array<{
  label: string;
  href: string;
  icon: LucideIcon;
}> = [
  { label: "Instagram", href: "#", icon: Camera },
  { label: "LinkedIn", href: "#", icon: BriefcaseBusiness },
  { label: "YouTube", href: "#", icon: CirclePlay },
  { label: "Email", href: "#contact", icon: Mail },
];

const primaryCards = [
  {
    eyebrow: "Private Mandate",
    title: "Capital Advisory",
    description:
      "Discreet, one-to-one guidance for capital strategy, market exposure, and considered decision-making.",
    href: "#contact",
    tone: "blue",
  },
  {
    eyebrow: "Markets",
    title: "NQ • US30",
    description:
      "Focused perspective on the index markets I trade, shaped by structure, liquidity, and disciplined execution.",
    href: "#media",
    tone: "ink",
  },
  {
    eyebrow: "Alternative Markets",
    title: "Digital Assets",
    description:
      "Selective coverage of digital assets, market cycles, and opportunities where conviction meets risk control.",
    href: "#media",
    tone: "split",
  },
  {
    eyebrow: "Private Conversation",
    title: "Discuss A Mandate",
    description:
      "For investors and principals looking for a clear second perspective before capital moves.",
    href: "#contact",
    tone: "steel",
  },
];

const secondaryCards = [
  {
    title: "Market Notes",
    description:
      "Observations on price, positioning, risk, and the setups currently earning attention.",
    href: "#media",
    kind: "image",
  },
  {
    title: "Advisory Profile",
    description:
      "A concise view of the markets, mandate, and private advisory approach.",
    href: "#contact",
    kind: "brand",
  },
];

const cardTones: Record<string, string> = {
  blue: "border-white/10 bg-[linear-gradient(135deg,_#003AF5_0%,_#1655ff_48%,_#0a1736_100%)] text-white shadow-[0_30px_80px_rgba(0,58,245,0.38)]",
  ink: "border-white/10 bg-[linear-gradient(135deg,_#0b1220_0%,_#05090C_55%,_#0f264d_100%)] text-white shadow-[0_24px_64px_rgba(0,0,0,0.45)]",
  split:
    "border-white/10 bg-[linear-gradient(135deg,_#f4f7ff_0%,_#9bb7ff_20%,_#003AF5_20%,_#003AF5_68%,_#05090C_100%)] text-white shadow-[0_24px_64px_rgba(0,58,245,0.3)]",
  steel:
    "border-[#3a5fbc]/50 bg-[linear-gradient(135deg,_#1a2335_0%,_#0e1730_55%,_#0a1222_100%)] text-white shadow-[0_24px_64px_rgba(4,12,24,0.5)]",
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05090C] text-white">
      <div className="brand-grid absolute inset-0 opacity-35" />
      <div className="animate-drift absolute top-[-7rem] left-[-5rem] h-72 w-72 rounded-full bg-[#003AF5]/30 blur-3xl" />
      <div className="animate-drift absolute right-[-4rem] bottom-20 h-80 w-80 rounded-full bg-[#003AF5]/20 blur-3xl [animation-delay:1.8s]" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-center px-6 py-6">
        <nav className="hidden items-center gap-6  px-5 py-3 text-xs font-light uppercase tracking-[0.28em] text-white/70 backdrop-blur md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 pt-8 pb-20 sm:px-8">
        <section
          id="profile"
          className="animate-rise flex w-full flex-col items-center text-center"
        >
          <div className="relative h-28 w-28 overflow-hidden rounded-full border border-white/15 p-1 shadow-[0_22px_50px_rgba(0,58,245,0.25)]">
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_120deg,_rgba(0,58,245,0.95),_rgba(255,255,255,0.12),_rgba(0,58,245,0.95))]" />
            <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10">
              <Image
                src="/colehill-pic.jpg"
                alt="Portrait of Capital ColeHill"
                fill
                sizes="112px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="rounded-full border border-[#3f6dff]/50 bg-[#0b1120]/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.42em] text-[#b9cbff]">
              Trader • Private Capital Advisory
            </div>
            <div className="space-y-3">
              <h1 className="text-[clamp(3.3rem,9vw,6rem)] leading-[0.88] tracking-[-0.06em] text-white italic">
                Read the market.
                <br />
                Move with intent.
              </h1>
              <p className="mx-auto max-w-xl text-sm leading-7 text-white/68 sm:text-base">
                Independent market perspective and discreet private capital
                advisory across NQ, US30, and digital assets.
              </p>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-[#b9cbff] sm:text-xs">
                Dubai, UAE • Bermuda
              </p>
            </div>
          </div>
        </section>

        <section id="links" className="mt-12 flex w-full flex-col gap-4">
          {primaryCards.map((card, index) => (
            <a
              key={card.title}
              href={card.href}
              className={cn(
                "animate-rise group relative overflow-hidden rounded-[2rem] border px-6 py-7 sm:px-8 sm:py-8",
                cardTones[card.tone],
              )}
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <div className="brand-dots absolute inset-0 opacity-[0.18] transition-opacity duration-300 group-hover:opacity-[0.28]" />
              <div className="absolute inset-x-0 top-0 h-px bg-white/20" />
              <div className="relative flex items-start justify-between gap-6">
                <div className="space-y-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.42em] text-white/70">
                    {card.eyebrow}
                  </p>
                  <div className="space-y-3">
                    <h2 className="max-w-lg text-[clamp(2.6rem,9vw,4.7rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] text-balance">
                      {card.title}
                    </h2>
                    <p className="max-w-lg text-sm leading-6 text-white/72 sm:text-[15px]">
                      {card.description}
                    </p>
                  </div>
                </div>
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-black/15 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </a>
          ))}
        </section>

        <section id="media" className="mt-4 grid w-full gap-4 sm:grid-cols-2">
          {secondaryCards.map((card, index) => (
            <a
              key={card.title}
              href={card.href}
              className="animate-rise group relative min-h-72 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1424] p-5 shadow-[0_22px_56px_rgba(2,7,17,0.42)]"
              style={{ animationDelay: `${440 + index * 120}ms` }}
            >
              {card.kind === "image" ? (
                <>
                  <Image
                    src="/colehill-pic.jpg"
                    alt="Capital ColeHill lifestyle photo"
                    fill
                    sizes="(min-width: 640px) 320px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(5,9,12,0.06)_0%,_rgba(5,9,12,0.68)_58%,_rgba(5,9,12,0.92)_100%)]" />
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,_#003AF5_0%,_#174cff_45%,_#08111f_100%)]" />
                  <div className="brand-dots absolute inset-0 opacity-20" />
                  <div className="absolute top-6 right-6 h-16 w-16 rounded-full border border-white/15 bg-white/8 blur-[1px]" />
                </>
              )}
              <div className="relative flex h-full flex-col justify-end">
                <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-white/72">
                  {card.kind === "image" ? "From The Desk" : "Private Capital"}
                </p>
                <h3 className="mt-2 text-4xl font-black uppercase leading-[0.9] tracking-[-0.08em] text-white">
                  {card.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-white/72">
                  {card.description}
                </p>
              </div>
            </a>
          ))}
        </section>
        <section
          id="contact"
          className="animate-rise mt-10 flex w-full flex-col items-center gap-4 rounded-[2rem] border border-white/10 bg-white/4 px-6 py-7 text-center backdrop-blur"
          style={{ animationDelay: "640ms" }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.42em] text-[#b9cbff]">
            Contact
          </p>
          <p className="max-w-xl text-lg leading-8 text-white/78">
            For private advisory, strategic capital conversations, and select
            market opportunities, open a direct line.
          </p>
          <a
            href="mailto:hello@capitalcolehill.com"
            className="inline-flex items-center gap-2 rounded-full bg-[#003AF5] px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white transition-transform duration-300 hover:-translate-y-1"
          >
            Start A Private Conversation
            <ArrowUpRight className="size-4" />
          </a>
        </section>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="group flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/78 transition-transform duration-300 hover:-translate-y-1 hover:border-[#5d81ff] hover:bg-[#003AF5] hover:text-white"
              aria-label={label}
            >
              <Icon className="size-5 transition-transform duration-300 group-hover:scale-110" />
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
