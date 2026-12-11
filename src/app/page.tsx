import {
  MapPin,
  Smartphone,
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Image from "next/image";
import HeroTabs from "@/components/HeroTabs";

const services = [
  { t: "Leak Detection", img: "/images/leak-detection.jpg" },
  { t: "Water Heater", img: "/images/water-heater.jpg" },
  { t: "Home Remodel", img: "/images/home-remodel.jpg" },
  { t: "Filtration System", img: "/images/filtration-system.jpg" },
  { t: "Rough-Ins Fixtures", img: "/images/rough-ins-fixtures.jpg" },
  { t: "Ground Work", img: "/images/ground-work.jpg" },
];

const areas = [
  "Remington, VA",
  "Culpeper, VA",
  "Midland, VA",
  "Nokesville, VA",
  "Leesburg, VA",
  "Warrenton, VA",
  "Fairfax, VA",
  "The Plains, VA",
  "Brandy Station, VA",
  "Ashburn, VA",
  "Bealeton, VA",
  "Catlett, VA",
  "Gainesville, VA",
  "Madison, VA",
  "Haymarket, VA",
];

const heroTabs = [
  {
    t: "Commercial",
    img: "/images/ground-work.jpg",
    alt: "Commercial plumbing pipe work",
    text: "We offer comprehensive plumbing services for businesses of all sizes, handling everything from routine maintenance to major repairs.",
  },
  {
    t: "Residential",
    img: "/images/filtration-system.jpg",
    alt: "Under-sink water filtration system",
    text: "We're dedicated to treating Remington residents with the utmost care and respect from the first call. Satisfaction guaranteed!",
  },
  {
    t: "New Construction",
    img: "/images/water-heater.jpg",
    alt: "Plumber installing a water heater",
    text: "Welborn Plumbing and Gas has extensive experience installing and setting up complete plumbing systems for new construction projects.",
  },
];

const wrap = "mx-auto w-full max-w-[1120px] px-6";

export default function Home() {
  return (
    <div className="font-sans text-ink">
      {/* Top bar */}
      <div className="bg-ink text-ink-foreground text-[13px] font-semibold">
        <div className={`${wrap} flex flex-wrap gap-x-8 gap-y-1 py-3`}>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-4" />
            2252 Sedgwick Dr Remington, VA 22734
          </span>
          <span className="flex items-center gap-1.5">
            <Smartphone className="size-4" />
            (703) 763-9840
          </span>
          <span className="flex items-center gap-1.5">
            <Mail className="size-4" />
            info@welbornplumbing.com
          </span>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-border bg-background">
        <div
          className={`${wrap} flex flex-wrap items-center justify-between gap-5 py-4`}
        >
          <a href="#" className="leading-none">
            <Image
              src="/images/logo.png"
              alt="Welborn Plumbing & Gas"
              width={160}
              height={72}
              className="h-[72px] w-auto"
              priority
            />
          </a>
          <div className="flex min-w-0 flex-col items-end gap-4">
            <div className="flex flex-wrap items-center justify-end gap-6">
              <a
                href="tel:7037639840"
                className="font-display text-[26px] font-bold"
              >
                (703) 763-9840
              </a>
              <a
                href="#contact"
                className="rounded-full bg-brand px-8 py-3 text-sm font-bold text-brand-foreground"
              >
                SCHEDULE SERVICE
              </a>
            </div>
            <nav className="flex flex-wrap justify-end items-center gap-2 text-sm font-bold">
              <a className="px-4 py-2 text-brand" href="#">
                HOME
              </a>
              <a className="px-4 py-2" href="#about">
                ABOUT US
              </a>
              <a className="flex items-center gap-1 px-4 py-2" href="#services">
                SERVICES <ChevronDown className="size-3" />
              </a>
              <a
                className="rounded-full bg-alert px-4 py-3 text-brand-foreground"
                href="#"
              >
                SPECIALS
              </a>
              <a className="px-4 py-2" href="#contact">
                CONTACT US
              </a>
            </nav>
          </div>
        </div>
      </header>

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
          <h2 className="font-display text-[32px] font-bold">
            ABOUT WELBORN
          </h2>
          <p className="mx-auto mt-5 max-w-[920px] text-base leading-relaxed">
            Welcome to Welborn Plumbing and Gas, your trusted local experts for
            all plumbing services in Fauquier County and the surrounding areas.
            Whether you need installation, repair, maintenance, or replacement,
            our licensed and insured team is ready to help. We use advanced
            tools and equipment to deliver outstanding results every time.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-soft py-20">
        <div className={wrap}>
          <h2 className="text-center font-display text-[32px] font-bold">
            FEATURE SERVICES
          </h2>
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
                <a
                  href="#"
                  className="relative rounded-full border-2 border-brand-foreground px-7 py-2 text-xs font-bold text-brand-foreground"
                >
                  READ MORE
                </a>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href="#services"
              className="inline-block rounded-full bg-brand px-8 py-3 text-sm font-bold text-brand-foreground"
            >
              VIEW SERVICES
            </a>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16">
        <div className={wrap}>
          <h2 className="text-center font-display text-[32px] font-bold">
            SERVICE AREAS
          </h2>
          <p className="mt-4 text-center text-base">
            Welborn Plumbing &amp; Gas proudly serving Virginia cities with the
            highest quality plumbing service. Areas include
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 px-1 text-base sm:grid-cols-5">
            {areas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-ink pt-16 pb-12 text-ink-foreground">
        <div className={`${wrap} grid gap-10 md:grid-cols-3`}>
          <div>
            <h4 className="font-display text-xl font-bold">
              WELBORN PLUMBING &amp; GAS
            </h4>
            <p className="mt-3 text-xs leading-relaxed">
              As industry experts, Welborn Plumbing &amp; Gas has assisted
              Virginia residents with their plumbing and gas needs since 2020.
              We make it easy for all our customers to find the reliable service
              they need.
            </p>
          </div>
          <div>
            <h4 className="font-display text-xl font-bold">ABOUT US</h4>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li>About Us</li>
              <li className="flex items-center gap-1">
                Services <ChevronDown className="size-3" />
              </li>
              <li>Specials</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-xl font-bold">CONTACT US</h4>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                2252 Sedgwick Dr Remington, VA 22734
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" />
                (703) 763-9840
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" />
                info@welbornplumbing.com
              </li>
            </ul>
          </div>
        </div>
        <div
          className={`${wrap} mt-14 flex items-center justify-between text-xs`}
        >
          <span>
            © 2026 <b>Welborn Plumbing &amp; Gas</b>. All Rights Reserved
          </span>
          <a
            href="#"
            aria-label="Back to top"
            className="rounded-full bg-ink-foreground/20 p-1"
          >
            <ChevronUp className="size-3" />
          </a>
        </div>
      </footer>
    </div>
  );
}
