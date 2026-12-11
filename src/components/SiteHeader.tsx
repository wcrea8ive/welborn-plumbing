"use client";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Smartphone, Mail, ChevronDown } from "lucide-react";
import { services } from "@/lib/services";

const wrap = "mx-auto w-full max-w-[1120px] px-6";

export default function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const active = (path: string) =>
    path === "/services"
      ? pathname.startsWith("/services") ? "text-brand" : ""
      : pathname === path ? "text-brand" : "";

  return (
    <>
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

      <header className="border-b border-border bg-background">
        <div className={`${wrap} flex flex-col items-center gap-4 py-4 md:flex-row md:justify-between`}>
          <Link href="/" className="leading-none">
            <Image
              src="/images/logo.png"
              alt="Welborn Plumbing & Gas"
              width={160}
              height={72}
              className="h-[72px] w-auto"
              priority
            />
          </Link>
          <div className="flex min-w-0 flex-col items-center gap-4 md:items-end">
            <div className="flex flex-wrap items-center justify-center gap-6 md:justify-end">
              <a href="tel:7037639840" className="font-display text-[26px] font-bold">
                (703) 763-9840
              </a>
              <Link
                href="/contact"
                className="rounded-full bg-brand px-8 py-3 text-sm font-bold text-brand-foreground"
              >
                SCHEDULE SERVICE
              </Link>
            </div>
            <nav className="flex flex-wrap justify-center items-center gap-2 text-sm font-bold md:justify-end">
              <Link className={`px-4 py-2 ${active("/")}`} href="/">HOME</Link>
              <Link className={`px-4 py-2 ${active("/about")}`} href="/about">ABOUT US</Link>
              <div ref={servicesRef} className="relative">
                <button
                  type="button"
                  onClick={() => setServicesOpen((o) => !o)}
                  className={`flex items-center gap-1 px-4 py-2 ${active("/services")}`}
                >
                  SERVICES
                  <ChevronDown className={`size-3 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                {servicesOpen && (
                  <div className="absolute left-0 top-full z-50 w-52 border border-ink/10 bg-background shadow-lg">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="block border-b border-ink/10 px-5 py-3 text-xs font-bold uppercase last:border-b-0 hover:bg-soft"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link className="rounded-full bg-alert px-4 py-3 text-brand-foreground" href="/specials">
                SPECIALS
              </Link>
              <Link className={`px-4 py-2 ${active("/contact")}`} href="/contact">
                CONTACT US
              </Link>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
