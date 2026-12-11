"use client";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Smartphone, Mail, ChevronDown } from "lucide-react";

const wrap = "mx-auto w-full max-w-[1120px] px-6";

export default function SiteHeader() {
  const pathname = usePathname();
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
                href="/about"
                className="rounded-full bg-brand px-8 py-3 text-sm font-bold text-brand-foreground"
              >
                SCHEDULE SERVICE
              </Link>
            </div>
            <nav className="flex flex-wrap justify-center items-center gap-2 text-sm font-bold md:justify-end">
              <Link className={`px-4 py-2 ${active("/")}`} href="/">HOME</Link>
              <Link className={`px-4 py-2 ${active("/about")}`} href="/about">ABOUT US</Link>
              <Link className={`flex items-center gap-1 px-4 py-2 ${active("/services")}`} href="/services">
                SERVICES <ChevronDown className="size-3" />
              </Link>
              <Link className="rounded-full bg-alert px-4 py-3 text-brand-foreground" href="#">
                SPECIALS
              </Link>
              <Link className={`px-4 py-2 ${active("/contact")}`} href="/#contact">
                CONTACT US
              </Link>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
