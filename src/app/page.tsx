import type { Metadata } from "next";
import HeroTabs from "@/components/HeroTabs";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Welborn Plumbing & Gas" },
  description:
    "Welcome to Welborn Plumbing and Gas — your trusted local experts for plumbing and gas services in Fauquier County, VA and surrounding areas. Licensed, insured, and ready to help with installation, repair, and maintenance.",
};

const services = [
  { t: "Leak Detection", img: "/images/leak-detection.jpg", slug: "leak-detection" },
  { t: "Water Heater", img: "/images/water-heater.jpg", slug: "water-heaters" },
  { t: "Home Remodel", img: "/images/home-remodel.jpg", slug: "home-remodel" },
  { t: "Filtration System", img: "/images/filtration-system.jpg", slug: "filtration-systems" },
  { t: "Rough-Ins Fixtures", img: "/images/rough-ins-fixtures.jpg", slug: "rough-ins-fixtures" },
  { t: "Ground Work", img: "/images/ground-work.jpg", slug: "ground-work" },
];

const areas = [
  "Remington, VA", "Culpeper, VA", "Midland, VA", "Nokesville, VA", "Leesburg, VA",
  "Warrenton, VA", "Fairfax, VA", "The Plains, VA", "Brandy Station, VA", "Ashburn, VA",
  "Bealeton, VA", "Catlett, VA", "Gainesville, VA", "Madison, VA", "Haymarket, VA",
];

const heroTabs = [
  {
    t: "Commercial",
    img: "/images/ground-work.jpg",
    alt: "Commercial plumbing pipe work",
    text: "We offer comprehensive plumbing services for businesses of all sizes, handling everything from routine maintenance to major repairs.",
    href: "/contact",
  },
  {
    t: "Residential",
    img: "/images/filtration-system.jpg",
    alt: "Under-sink water filtration system",
    text: "We're dedicated to treating Remington residents with the utmost care and respect from the first call. Satisfaction guaranteed!",
    href: "/about",
  },
  {
    t: "New Construction",
    img: "/images/water-heater.jpg",
    alt: "Plumber installing a water heater",
    text: "Welborn Plumbing and Gas has extensive experience installing and setting up complete plumbing systems for new construction projects.",
    href: "/services/rough-ins-fixtures",
  },
];

const wrap = "mx-auto w-full max-w-[1120px] px-6";

export default function Home() {
  return (
    <div className="font-sans text-ink">
      <SiteHeader />

      {/* Hero */}
      <section
        className="relative flex h-[660px] flex-col items-center justify-center bg-cover bg-center text-center text-brand-foreground"
        style={{ backgroundImage: "url('/images/hero-plumber.jpg')" }}
      >
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative px-4">
          <h1 className="font-display text-4xl font-bold leading-tight md:text-[56px]">
            EXPERT PLUMBING SOLUTIONS
          </h1>
          <p className="mt-1 text-xl md:text-[36px]">
            Serving Fauquier County, VA and the surrounding areas
          </p>
        </div>
        <HeroTabs tabs={heroTabs} />
      </section>

      {/* About */}
      <section id="about" className="py-16 text-center">
        <div className={wrap}>
          <h2 className="font-display text-[32px] font-bold">ABOUT WELBORN</h2>
          <p className="mx-auto mt-5 max-w-[920px] text-base leading-relaxed">
            Welcome to Welborn Plumbing and Gas, your trusted local experts for all plumbing
            services in Fauquier County and the surrounding areas. Whether you need installation,
            repair, maintenance, or replacement, our licensed and insured team is ready to help. We
            use advanced tools and equipment to deliver outstanding results every time.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-block rounded-full bg-brand px-8 py-3 text-sm font-bold text-brand-foreground"
          >
            LEARN MORE
          </Link>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-soft py-20">
        <div className={wrap}>
          <h2 className="text-center font-display text-[32px] font-bold">FEATURE SERVICES</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.t}
                className="relative flex h-[224px] flex-col items-center justify-center gap-4 overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: `url('${s.img}')` }}
              >
                <div className="absolute inset-0 bg-ink/35" />
                <h3 className="relative font-display text-[26px] font-bold text-brand-foreground uppercase drop-shadow">
                  {s.t}
                </h3>
                <Link
                  href={`/services/${s.slug}`}
                  className="relative rounded-full border-2 border-brand-foreground px-7 py-2 text-xs font-bold text-brand-foreground"
                >
                  READ MORE
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16">
        <div className={wrap}>
          <h2 className="text-center font-display text-[32px] font-bold">SERVICE AREAS</h2>
          <p className="mt-4 text-center text-base">
            Welborn Plumbing &amp; Gas proudly serving Virginia cities with the highest quality
            plumbing service. Areas include
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 px-1 text-base sm:grid-cols-5">
            {areas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
