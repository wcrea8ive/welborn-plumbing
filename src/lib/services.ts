export type Service = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const services: Service[] = [
  {
    slug: "leak-detection",
    name: "Leak Detection",
    title: "Leak Detection & Repair Services in Fauquier County, VA",
    intro:
      "For quick and reliable service when dealing with pipe leaks in Virginia, trust the skilled professionals at Welborn Plumbing and Gas. Whether you need repairs or installations, we're here to handle all your plumbing needs.",
    sections: [
      {
        heading: "Rapid Leak Repairs",
        body: "Our expert team is ready to respond quickly to any pipe leak, minimizing damage to your home and belongings. We'll locate the source of the leak, fix it promptly, and get everything back to normal.",
      },
      {
        heading: "Upfront Pricing",
        body: "You'll receive a transparent, upfront quote before any work begins, ensuring there are no surprises. The price we provide stays the same until the job is done.",
      },
      {
        heading: "Precision Leak Detection",
        body: "When leaks are hidden, such as behind walls, we use advanced in-line camera technology to locate the exact issue. Once identified, we choose the most effective repair method.",
      },
      {
        heading: "Water Quality Solutions",
        body: "If you notice discolored or strange-tasting water from your taps, corrosion may be the cause. We'll inspect the issue and offer solutions such as pipe replacement or upgrading to durable materials like PEX or copper.",
      },
    ],
  },
  {
    slug: "water-heaters",
    name: "Water Heaters",
    title: "Water Heater Installation & Repair in Fauquier County, VA",
    intro:
      "Whether your water heater has stopped working or you're ready to upgrade to a more energy-efficient model, Welborn Plumbing and Gas provides professional installation and repair services throughout Fauquier County.",
    sections: [
      {
        heading: "Water Heater Installation",
        body: "We install all types of water heaters including traditional tank units, tankless systems, and heat pump water heaters. Our team helps you choose the right system for your home's size and hot water demands.",
      },
      {
        heading: "Water Heater Repair",
        body: "From pilot light issues to faulty thermostats and sediment buildup, we diagnose and repair water heater problems quickly to restore your hot water supply.",
      },
      {
        heading: "Tankless Water Heaters",
        body: "Upgrade to an on-demand tankless water heater for unlimited hot water and significant energy savings. We install and service leading tankless brands for both gas and electric systems.",
      },
      {
        heading: "Maintenance & Flushing",
        body: "Regular maintenance, including annual flushing, extends the life of your water heater and keeps it running at peak efficiency. Schedule a tune-up with our licensed team today.",
      },
    ],
  },
  {
    slug: "home-remodel",
    name: "Home Remodel",
    title: "Bathroom & Kitchen Plumbing Remodels in Fauquier County, VA",
    intro:
      "Planning a bathroom or kitchen remodel? Welborn Plumbing and Gas provides complete plumbing services for home renovation projects of any size, from fixture upgrades to full gut renovations.",
    sections: [
      {
        heading: "Bathroom Remodeling",
        body: "We handle all plumbing aspects of bathroom renovations, including moving drain lines, installing new fixtures, setting showers and tubs, and ensuring proper water pressure throughout.",
      },
      {
        heading: "Kitchen Plumbing",
        body: "From sink and dishwasher installations to garbage disposal connections and pot-filler faucets, our team handles every kitchen plumbing need with precision.",
      },
      {
        heading: "Fixture Upgrades",
        body: "Upgrade your faucets, showerheads, toilets, and other fixtures to modern, water-efficient models. We source quality products and install them correctly the first time.",
      },
      {
        heading: "Full Renovation Support",
        body: "Working with a general contractor? We coordinate seamlessly with your project team to ensure plumbing rough-ins and final connections are completed on schedule and to code.",
      },
    ],
  },
  {
    slug: "filtration-systems",
    name: "Filtration Systems",
    title: "Water Filtration System Installation in Fauquier County, VA",
    intro:
      "Ensure your family has access to clean, safe water with a whole-home or point-of-use water filtration system installed by Welborn Plumbing and Gas. We test, recommend, and install systems tailored to your water quality needs.",
    sections: [
      {
        heading: "Whole-Home Filtration",
        body: "A whole-home filtration system treats every drop of water entering your home, removing contaminants, sediment, and hard minerals before they reach your fixtures and appliances.",
      },
      {
        heading: "Under-Sink Filters",
        body: "For targeted filtration at your kitchen sink, we install under-sink systems including reverse osmosis units that remove virtually all impurities for clean drinking and cooking water.",
      },
      {
        heading: "Water Softeners",
        body: "Hard water causes scale buildup, damages appliances, and dries out skin and hair. We install and service water softeners that protect your plumbing system and improve water quality throughout your home.",
      },
      {
        heading: "Water Quality Testing",
        body: "Not sure what's in your water? We offer water quality testing to identify contaminants and hardness levels, then recommend the most effective filtration solution for your specific situation.",
      },
    ],
  },
  {
    slug: "rough-ins-fixtures",
    name: "Rough-Ins Fixtures",
    title: "Rough-In Plumbing & Fixture Installation in Fauquier County, VA",
    intro:
      "Proper rough-in plumbing is the foundation of every reliable plumbing system. Welborn Plumbing and Gas handles all phases of rough-in work and final fixture installation for new builds and renovations throughout Fauquier County.",
    sections: [
      {
        heading: "Plumbing Rough-In",
        body: "We install all supply lines, drain-waste-vent (DWV) systems, and stub-outs during the rough-in phase, working to code and coordinating with your construction schedule.",
      },
      {
        heading: "Fixture Setting",
        body: "After walls are closed in, we return to set all plumbing fixtures including toilets, sinks, showers, tubs, and faucets with precision and care.",
      },
      {
        heading: "Drain Line Installation",
        body: "Properly sloped and sized drain lines prevent clogs and backups for the life of the system. We ensure every drain line is installed to meet local building codes.",
      },
      {
        heading: "Inspection Ready",
        body: "Our rough-in work is always prepared for local building inspections. We coordinate with inspectors and address any required corrections promptly to keep your project on track.",
      },
    ],
  },
  {
    slug: "ground-work",
    name: "Ground Work",
    title: "Underground Plumbing & Ground Work in Fauquier County, VA",
    intro:
      "From main water line installation to sewer line replacement and underground repairs, Welborn Plumbing and Gas provides professional ground work services for residential and commercial properties throughout Fauquier County.",
    sections: [
      {
        heading: "Water Main Installation & Repair",
        body: "We install new water service lines from the street to your home and repair or replace damaged mains that are causing low pressure or water loss.",
      },
      {
        heading: "Sewer Line Services",
        body: "Sewer line blockages, root intrusion, and pipe deterioration require professional attention. We use camera inspection to diagnose problems and provide trenchless or traditional repair options.",
      },
      {
        heading: "Underground Leak Detection",
        body: "Underground leaks can go undetected for months, wasting water and causing erosion. We use advanced locating equipment to find and fix underground leaks without unnecessary excavation.",
      },
      {
        heading: "Excavation & Backfill",
        body: "Our team handles all excavation and backfill work associated with underground plumbing projects, restoring your lawn and landscaping to its original condition after work is complete.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
