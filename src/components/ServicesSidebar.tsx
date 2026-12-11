import Link from "next/link";
import { services } from "@/lib/services";

export default function ServicesSidebar({ activeSlug }: { activeSlug: string }) {
  return (
    <nav>
      <h2 className="font-display text-lg font-bold tracking-wide mb-4">SERVICES</h2>
      <ul>
        {services.map((s) => (
          <li key={s.slug} className="border-b border-border">
            <Link
              href={`/services/${s.slug}`}
              className={`block py-3 text-[15px] font-medium transition-colors hover:text-brand ${
                s.slug === activeSlug ? "text-brand" : "text-ink"
              }`}
            >
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
