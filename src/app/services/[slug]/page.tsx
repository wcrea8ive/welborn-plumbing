import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScheduleBanner from "@/components/ScheduleBanner";
import ServicesSidebar from "@/components/ServicesSidebar";
import { services, getService } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.intro,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <div className="font-sans text-ink">
      <SiteHeader />
      <ScheduleBanner />

      <section className="py-14">
        <div className="mx-auto w-full max-w-[1120px] px-6">
          <div className="grid gap-10 md:grid-cols-[240px_1fr]">
            <ServicesSidebar activeSlug={slug} />

            <article>
              <h1 className="text-[26px] font-bold leading-snug">{service.title}</h1>
              {service.subtitle && (
                <p className="mt-2 text-base italic text-ink/60">{service.subtitle}</p>
              )}
              <p className="mt-4 text-base leading-relaxed text-ink/80">{service.intro}</p>

              {service.sections.map((section) => (
                <div key={section.heading} className="mt-8">
                  <h2 className="text-xl font-bold">{section.heading}</h2>
                  {section.body && (
                    <p className="mt-2 text-base leading-relaxed text-ink/80">{section.body}</p>
                  )}
                  {section.items && (
                    <ul className="mt-3 list-disc space-y-2 pl-5">
                      {section.items.map((item) => (
                        <li key={item.label} className="text-base leading-relaxed text-ink/80">
                          <strong className="font-semibold text-ink">{item.label}</strong>: {item.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
