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
    title: `${service.name} | Welborn Plumbing & Gas`,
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
            {/* Sidebar */}
            <ServicesSidebar activeSlug={slug} />

            {/* Content */}
            <article>
              <h1 className="text-[26px] font-bold leading-snug">{service.title}</h1>
              <p className="mt-4 text-base leading-relaxed text-foreground/85">{service.intro}</p>

              {service.sections.map((section) => (
                <div key={section.heading} className="mt-8">
                  <h2 className="text-xl font-bold">{section.heading}</h2>
                  <p className="mt-2 text-base leading-relaxed text-foreground/85">{section.body}</p>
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
