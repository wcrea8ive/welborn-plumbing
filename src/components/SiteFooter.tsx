import Link from "next/link";
import { MapPin, Phone, Mail, ChevronDown, ChevronUp } from "lucide-react";

const wrap = "mx-auto w-full max-w-[1120px] px-6";

export default function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink pt-16 pb-12 text-ink-foreground">
      <div className={`${wrap} grid gap-10 md:grid-cols-3`}>
        <div>
          <h4 className="font-display text-xl font-bold">WELBORN PLUMBING &amp; GAS</h4>
          <p className="mt-3 text-xs leading-relaxed">
            As an industry experts, Welborn Plumbing &amp; Gas has assisted Virginia residents with
            their plumbing and gas needs since 2020. We make it easy for all our customers to find
            the reliable service they need.
          </p>
        </div>
        <div>
          <h4 className="font-display text-xl font-bold">ABOUT US</h4>
          <ul className="mt-3 space-y-1.5 text-xs">
            <li><Link href="/about" className="hover:underline">About Us</Link></li>
            <li className="flex items-center gap-1">
              <Link href="/services" className="hover:underline">Services</Link>
              <ChevronDown className="size-3" />
            </li>
            <li><Link href="/specials" className="hover:underline">Specials</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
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
      <div className={`${wrap} mt-14 flex items-center justify-between text-xs`}>
        <span>© 2026 <b>Welborn Plumbing &amp; Gas</b>. All Rights Reserved</span>
        <a href="#" aria-label="Back to top" className="rounded-full bg-ink-foreground/20 p-1">
          <ChevronUp className="size-3" />
        </a>
      </div>
    </footer>
  );
}
