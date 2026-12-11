import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ScheduleBanner from "@/components/ScheduleBanner";
import ServicesSidebar from "@/components/ServicesSidebar";
import { Scissors } from "lucide-react";

export const metadata: Metadata = {
  title: "Specials",
  description:
    "Save on plumbing and gas services with Welborn Plumbing & Gas special offers. Military discounts, water heater deals, and more for Fauquier County, VA residents.",
};

const coupons = [
  {
    title: "FREE WATER HEATER FLUSH",
    description: "12 months from installation date if we installed your new water heater.",
    code: "Flush12",
  },
  {
    title: "10% Off",
    description: "Military. First responders discount.",
    code: "MIL10",
  },
  {
    title: "$250 Off",
    description: "New water heater installation.",
    code: "Heater250",
  },
  {
    title: "$100 Off",
    description: "Well pressure tank installation.",
    code: "well100",
  },
  {
    title: "$50 Off",
    description: "New toilet or faucet replacement.",
    code: "bath50",
  },
];

export default function SpecialsPage() {
  return (
    <div className="font-sans text-ink">
      <SiteHeader />
      <ScheduleBanner />

      <section className="py-14">
        <div className="mx-auto w-full max-w-[1120px] px-6">
          <div className="grid gap-10 md:grid-cols-[240px_1fr]">
            <ServicesSidebar activeSlug="" />

            <div>
              <h1 className="text-[26px] font-bold">Special Offers</h1>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {coupons.map((coupon) => (
                  <div
                    key={coupon.code}
                    className="flex flex-col overflow-hidden rounded border-2 border-dashed border-ink/25"
                  >
                    <div className="relative flex flex-1 flex-col items-center justify-center gap-3 p-6 pb-5 text-center">
                      <Scissors className="absolute left-3 top-3 size-5 rotate-180 text-brand" />
                      <p className="text-[28px] font-bold leading-tight">{coupon.title}</p>
                      <p className="text-sm leading-snug text-ink/70">{coupon.description}</p>
                    </div>
                    <div className="bg-brand px-4 py-3 text-center text-sm font-bold text-brand-foreground">
                      Coupon Code: {coupon.code}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
