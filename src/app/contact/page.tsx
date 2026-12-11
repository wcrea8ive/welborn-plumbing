import type { Metadata } from "next";
import { MapPin, Mail, Phone } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScheduleBanner from "@/components/ScheduleBanner";
import JotFormScript from "@/components/JotFormScript";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Welborn Plumbing & Gas for plumbing and gas services in Fauquier County, VA. Call (703) 763-9840, email info@welbornplumbing.com, or send us a message online.",
};

const wrap = "mx-auto w-full max-w-[1120px] px-6";

const contactCards = [
  {
    icon: MapPin,
    title: "Our Address",
    lines: ["2252 Sedgwick Dr.", "Remington, VA 22734"],
  },
  {
    icon: Mail,
    title: "E-mail",
    lines: ["info@welbornplumbing.com"],
  },
  {
    icon: Phone,
    title: "Telephone",
    lines: ["(703) 763-9840"],
  },
];

export default function ContactPage() {
  return (
    <div className="font-sans text-ink">
      <SiteHeader />
      <ScheduleBanner />

      {/* Heading */}
      <section className="bg-soft py-12 text-center">
        <div className={wrap}>
          <h1 className="font-display text-[32px] font-bold text-brand">CONTACT US</h1>
          <p className="mx-auto mt-4 max-w-[760px] text-base leading-relaxed">
            Do you have a specific question that you need answered? Do you need assistance with a
            service not listed? If so feel free to give us a call, or email us for further
            assistance. Our friendly professional staff is waiting to assist you.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-14">
        <div className={`${wrap} grid gap-6 sm:grid-cols-3`}>
          {contactCards.map(({ icon: Icon, title, lines }) => (
            <div
              key={title}
              className="flex flex-col items-center rounded-lg border border-ink/10 p-8 text-center shadow-sm"
            >
              <div className="flex size-14 items-center justify-center rounded-full bg-soft">
                <Icon className="size-6 text-brand" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <div className="mt-2 space-y-0.5 text-sm text-ink/70">
                {lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact form */}
      <section className="pb-20">
        <div className={wrap}>
          <h2 className="text-[22px] font-bold">Send us a message</h2>
          <div className="mt-6">
            <JotFormScript formId="242694652345160" />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
