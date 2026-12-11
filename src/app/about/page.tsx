import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JotFormEmbed from "@/components/JotFormEmbed";

export const metadata: Metadata = {
  title: "About Us | Welborn Plumbing & Gas",
  description:
    "Learn about Welborn Plumbing & Gas — your trusted local experts for plumbing and gas services in Fauquier County, VA and surrounding areas since 2020.",
};

const wrap = "mx-auto w-full max-w-[1120px] px-6";

export default function AboutPage() {
  return (
    <div className="font-sans text-ink">
      <SiteHeader />

      {/* Schedule Service Banner */}
      <section className="bg-brand py-14 text-brand-foreground">
        <div className={`${wrap} text-center`}>
          <h2 className="font-display text-3xl font-bold tracking-widest">
            SCHEDULE SERVICE
          </h2>
          <div className="mt-8">
            <JotFormEmbed formId="263444797385170" />
          </div>
        </div>
      </section>

      {/* About heading */}
      <section className="bg-soft py-16 text-center">
        <div className={wrap}>
          <h1 className="font-display text-[42px] font-bold tracking-wide text-ink">
            ABOUT US
          </h1>
        </div>
      </section>

      {/* About content */}
      <section className="py-16">
        <div className="mx-auto w-full max-w-[960px] px-6">
          <h2 className="text-[22px] font-bold">About Welborn Plumbing &amp; Gas</h2>
          <p className="mt-5 text-base leading-relaxed text-foreground/90">
            At Welborn Plumbing &amp; Gas, we are dedicated to delivering expert plumbing and gas
            services to the residents of Virginia. Since our founding in 2020, we&apos;ve built a
            reputation for reliability, quality craftsmanship, and exceptional customer service.
            Whether it&apos;s a simple repair or a complex installation, our team of skilled
            professionals approaches every job with precision and care.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/90">
            As industry experts, we pride ourselves on staying up to date with the latest
            advancements in plumbing and gas technologies, ensuring that our clients receive the
            most efficient and cost-effective solutions. From leaky faucets and clogged drains to
            gas line repairs and water heater installations, we have the expertise to handle all of
            your residential or commercial needs.
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/90">
            At Welborn Plumbing &amp; Gas, we believe in doing the job right the first time,
            providing honest assessments, and offering long-lasting solutions that bring peace of
            mind. Trust us to keep your home running smoothly, with a commitment to safety,
            professionalism, and customer satisfaction that sets us apart.
          </p>

          <p className="mt-8 font-bold text-base">Why Choose Welborn Plumbing &amp; Gas?</p>
          <ul className="mt-3 space-y-2 text-base leading-relaxed text-foreground/90 list-disc list-inside">
            <li>
              <b>Experienced Professionals:</b> Our certified technicians are highly trained and
              skilled in all areas of plumbing and gas services.
            </li>
            <li>
              <b>Reliable Service:</b> We respond promptly and work efficiently to minimize any
              disruption to your daily life.
            </li>
            <li>
              <b>Customer-Centered Approach:</b> Your satisfaction is our top priority, and we
              ensure transparent communication every step of the way.
            </li>
            <li>
              <b>Quality Workmanship:</b> From minor repairs to major installations, we deliver
              top-quality results you can count on.
            </li>
          </ul>
          <p className="mt-6 text-base leading-relaxed text-foreground/90">
            Let Welborn Plumbing &amp; Gas be your trusted partner for all your plumbing and gas
            needs. We&apos;re here to serve Virginia with excellence, one home at a time.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
