export interface Section {
  heading: string;
  body?: string;
  items?: { label: string; text: string }[];
}

export interface Service {
  slug: string;
  name: string;
  title: string;
  seoTitle: string;
  subtitle?: string;
  intro: string;
  sections: Section[];
}

export const services: Service[] = [
  {
    slug: "leak-detection",
    name: "Leak Detection",
    seoTitle: "Leak Detection",
    title: "Leak Detection Services in Fauquier County, VA",
    intro:
      "Water leaks can cause significant damage to your home or business if left undetected. At Welborn Plumbing & Gas, we offer professional leak detection services throughout Fauquier County, VA, using advanced technology and techniques to locate even the most hidden leaks quickly and accurately. Our team is dedicated to protecting your property and preventing costly water damage.",
    sections: [
      {
        heading: "Advanced Leak Detection Technology",
        body: "Modern leak detection requires sophisticated equipment and expertise. Our certified technicians use state-of-the-art tools to pinpoint the exact location of leaks without unnecessary damage to your property, including:",
        items: [
          {
            label: "In-Line Camera Inspection",
            text: "We use advanced in-line camera technology to visually inspect your pipes and identify cracks, blockages, and leaks deep within your plumbing system.",
          },
          {
            label: "Acoustic Leak Detection",
            text: "Using sensitive listening devices, we detect the sound of water escaping from pipes, allowing us to locate hidden leaks in walls, floors, and underground lines.",
          },
          {
            label: "Pressure Testing",
            text: "We conduct pressure tests to identify drops that indicate leaks in your water supply or gas lines, ensuring your system maintains proper pressure.",
          },
          {
            label: "Thermal Imaging",
            text: "Our thermal imaging equipment detects temperature differences caused by water leaks behind walls and under slabs, helping us find leaks without invasive methods.",
          },
        ],
      },
      {
        heading: "Common Types of Leaks We Detect",
        body: "No matter where the leak is hiding, Welborn Plumbing & Gas has the expertise to find it. We specialize in detecting leaks in:",
        items: [
          {
            label: "Slab Leaks",
            text: "Water leaks beneath your concrete foundation can cause significant structural damage. We use non-invasive methods to locate and repair slab leaks efficiently.",
          },
          {
            label: "Pipe Leaks",
            text: "From pinhole leaks in copper pipes to cracks in PVC, we detect and repair all types of pipe leaks in your water supply and drain lines.",
          },
          {
            label: "Gas Line Leaks",
            text: "Gas leaks are a serious safety hazard. Our team performs thorough gas line inspections to detect leaks and ensure your home or business is safe.",
          },
          {
            label: "Irrigation System Leaks",
            text: "Hidden leaks in your irrigation system can waste thousands of gallons of water. We identify and fix leaks to keep your system running efficiently.",
          },
        ],
      },
      {
        heading: "Why Choose Welborn Plumbing & Gas for Leak Detection?",
        items: [
          {
            label: "Experienced and Certified",
            text: "Our plumbers are fully licensed and trained in the latest leak detection methods and technologies.",
          },
          {
            label: "Non-Invasive Methods",
            text: "We use the latest diagnostic tools to locate leaks without unnecessary excavation or damage to your property.",
          },
          {
            label: "Fast Response",
            text: "We understand that leaks require urgent attention. Our team responds quickly to minimize water damage and get your plumbing back to normal.",
          },
          {
            label: "Comprehensive Solutions",
            text: "We don't just find the leak — we repair it. From detection to resolution, we handle every aspect of the repair process.",
          },
          {
            label: "Upfront Pricing",
            text: "We provide clear, honest pricing before any work begins, so you know exactly what to expect.",
          },
        ],
      },
      {
        heading: "Contact Us for Expert Leak Detection Today!",
        body: "If you suspect a leak in your home or business, don't wait. Early detection can save you thousands in repairs and water damage. Contact Welborn Plumbing & Gas today to schedule a professional leak detection service in Fauquier County, VA.",
      },
    ],
  },
  {
    slug: "water-heaters",
    name: "Water Heaters",
    seoTitle: "Water Heater Installation and Repair",
    title: "Water Heater Installation and Repair in Fauquier County, VA",
    intro:
      "At Welborn Plumbing & Gas, we specialize in providing reliable and efficient water heater installation and repair services throughout Fauquier County, VA. Whether you need a brand-new water heater installed, or your existing system repaired, our team of experienced plumbers is here to ensure you have consistent access to hot water for your home or business.",
    sections: [
      {
        heading: "Water Heater Installation",
        body: "Installing a new water heater requires precision, expertise, and knowledge of the latest technology. Welborn Plumbing & Gas offers a comprehensive range of water heater installation services, including:",
        items: [
          {
            label: "Traditional Water Heater Installation",
            text: "We install energy-efficient traditional water heaters, ensuring reliable performance to meet the needs of your household.",
          },
          {
            label: "Tankless Water Heater Installation",
            text: "Looking to save space and enjoy an endless supply of hot water? Our tankless water heater installations provide energy savings and a constant flow of hot water, on demand.",
          },
          {
            label: "Gas and Electric Water Heater Installation",
            text: "Whether you prefer gas or electric models, we offer both options, tailoring the installation to your energy preferences and budget.",
          },
        ],
      },
      {
        heading: "Water Heater Repair",
        body: "No one wants to be stuck with cold water. If your water heater is malfunctioning or not performing as it should, Welborn Plumbing & Gas is here to quickly diagnose the issue and provide prompt, professional repairs. Our repair services include:",
        items: [
          {
            label: "Leak Repairs",
            text: "We fix leaks in your water heater tank, pipes, or valves to prevent further damage and restore optimal performance.",
          },
          {
            label: "Thermostat Replacement",
            text: "If your water temperature isn't consistent, it may be a thermostat issue. We replace faulty thermostats and ensure your system heats water to the correct temperature.",
          },
          {
            label: "Sediment Removal",
            text: "Over time, sediment can build up in your tank, reducing efficiency. We clean and flush your water heater to ensure it operates smoothly.",
          },
          {
            label: "Pilot Light & Burner Repairs",
            text: "For gas water heaters, problems with the pilot light or burner can lead to insufficient hot water. We troubleshoot and repair these components to restore full functionality.",
          },
        ],
      },
      {
        heading: "Why Choose Welborn Plumbing & Gas for Your Water Heater Needs?",
        items: [
          {
            label: "Licensed and Certified Technicians",
            text: "Our experienced plumbers are fully licensed and trained to handle all types of water heater installations and repairs.",
          },
          {
            label: "Local Expertise",
            text: "With years of experience serving the Fauquier County community, we understand the unique plumbing needs of local homes and businesses.",
          },
          {
            label: "Fast and Reliable Service",
            text: "We prioritize quick response times and efficient service, ensuring minimal disruption to your day.",
          },
          {
            label: "Upfront Pricing",
            text: "No surprises—just clear, competitive pricing for every installation and repair.",
          },
          {
            label: "Customer Satisfaction",
            text: "At Welborn Plumbing & Gas, we pride ourselves on providing exceptional customer service and ensuring your complete satisfaction with every job.",
          },
        ],
      },
      {
        heading: "Contact Welborn Plumbing & Gas Today!",
        body: "Whether you need a new water heater installed or an urgent repair, Welborn Plumbing & Gas is ready to help. Contact us today for expert water heater services in Fauquier County, VA, and enjoy peace of mind knowing your home's hot water needs are in good hands.",
      },
    ],
  },
  {
    slug: "home-remodel",
    name: "Home Remodel",
    seoTitle: "Home Remodeling Services",
    title: "Home Remodeling Services in Fauquier County, VA",
    intro:
      "Planning a home remodel in Fauquier County, VA? Whether you're renovating your kitchen, upgrading your bathroom, or transforming your entire living space, Welborn Plumbing & Gas offers expert plumbing and gas services to ensure your project is completed smoothly and safely. From re-piping to gas line installations, our experienced team delivers reliable and efficient solutions tailored to your remodeling needs.",
    sections: [
      {
        heading: "Plumbing Services for Home Remodeling",
        body: "When it comes to home remodeling, having an expert plumbing contractor is essential to ensuring the functionality and comfort of your new space. Welborn Plumbing & Gas specializes in providing comprehensive plumbing services, including:",
        items: [
          {
            label: "Kitchen Plumbing Installations",
            text: "Upgrading your kitchen? We install sinks, faucets, garbage disposals, dishwashers, and refrigerators with water dispensers or ice makers, ensuring everything is seamlessly connected.",
          },
          {
            label: "Bathroom Plumbing Remodels",
            text: "Whether you're installing a new shower, bathtub, or double vanity, we provide expert plumbing installations for your dream bathroom. We also handle toilet replacements, fixture upgrades, and re-piping to accommodate new layouts.",
          },
          {
            label: "Laundry Room Plumbing",
            text: "Remodeling your laundry area? We ensure that your washer and dryer connections are correctly installed and that your plumbing is updated to handle modern appliances.",
          },
          {
            label: "Whole-Home Re-piping",
            text: "If you're undertaking a major remodel or have an older home, we offer full re-piping services to replace outdated pipes with modern, long-lasting materials, improving water flow and preventing future leaks.",
          },
        ],
      },
      {
        heading: "Gas Services for Home Remodeling",
        body: "Welborn Plumbing & Gas also specializes in providing reliable and safe gas services for your remodeling projects. Whether you're adding new gas appliances or upgrading existing systems, we ensure everything is installed with precision. Our gas services include:",
        items: [
          {
            label: "Gas Line Installations and Extensions",
            text: "Need to add a gas stove, fireplace, or outdoor grill? We safely install and extend gas lines to power your new appliances, ensuring proper ventilation and secure connections.",
          },
          {
            label: "Gas Appliance Installations",
            text: "Whether you're upgrading your gas stove, water heater, or dryer, we expertly install gas appliances to ensure optimal performance and safety.",
          },
          {
            label: "Outdoor Gas Features",
            text: "Looking to create the perfect outdoor living space? We install gas lines for outdoor kitchens, grills, fire pits, and patio heaters, adding convenience and warmth to your backyard.",
          },
          {
            label: "Gas Leak Detection and Repairs",
            text: "During your remodel, we also inspect existing gas lines for potential leaks and repair any issues, ensuring your home's gas system is safe and efficient.",
          },
        ],
      },
      {
        heading: "Why Choose Welborn Plumbing & Gas for Your Remodeling Project?",
        items: [
          {
            label: "Licensed & Certified Experts",
            text: "Our team consists of licensed plumbers and gas technicians who are experienced in working on remodeling projects of all sizes.",
          },
          {
            label: "Customized Solutions",
            text: "We work closely with you and your contractors to provide personalized plumbing and gas solutions that meet your specific remodeling needs.",
          },
          {
            label: "Safety First",
            text: "When working with gas, safety is our top priority. We follow all local codes and regulations to ensure that your gas lines and appliances are installed safely.",
          },
          {
            label: "Quality Workmanship",
            text: "With years of experience in Fauquier County, we pride ourselves on delivering top-notch workmanship and ensuring that every installation meets the highest standards of quality.",
          },
          {
            label: "Timely and Reliable",
            text: "We understand that remodeling projects have tight timelines. Our team works efficiently to complete all plumbing and gas installations on schedule, so your remodel stays on track.",
          },
        ],
      },
      {
        heading: "Start Your Remodeling Project with Confidence!",
        body: "Welborn Plumbing & Gas is your go-to expert for all your home remodeling plumbing and gas services in Fauquier County, VA. Contact us today to schedule a consultation, and let us help make your remodeling vision a reality with expert installations and superior service.",
      },
    ],
  },
  {
    slug: "filtration-systems",
    name: "Filtration Systems",
    seoTitle: "Filtration Systems",
    title: "Water Filtration System Installation and Repair in Fauquier County, VA",
    subtitle: "Clean, Pure Water from Welborn Plumbing & Gas – Your Local Water Filtration Experts.",
    intro:
      "At Welborn Plumbing & Gas, we believe that every home deserves access to clean, safe, and great-tasting water. Our water filtration system installation and repair services in Fauquier County, VA are designed to provide you with peace of mind, knowing that your family is drinking and using the highest quality water. Whether you need a new system installed or an existing one repaired, our experienced technicians are here to help.",
    sections: [
      {
        heading: "Water Filtration System Installation",
        body: "Installing a water filtration system in your home is a crucial step toward improving your water quality, whether you're dealing with hard water, contaminants, or simply want to enjoy fresher water. Welborn Plumbing & Gas offers a range of water filtration solutions, including:",
        items: [
          {
            label: "Whole-House Water Filtration Systems",
            text: "Our whole-house systems treat water at the source, ensuring that every faucet in your home provides clean, filtered water. These systems are ideal for addressing issues like sediment, chlorine, and other impurities that affect your water's taste, smell, and overall quality.",
          },
          {
            label: "Under-Sink Water Filters",
            text: "For targeted filtration, under-sink filters are installed directly at the point of use, such as in the kitchen. These systems remove specific contaminants, providing purified water for cooking and drinking.",
          },
          {
            label: "Reverse Osmosis (RO) Systems",
            text: "Known for their exceptional ability to remove impurities, reverse osmosis systems are highly effective at filtering out dissolved solids, bacteria, and other harmful substances, delivering pure water for your family.",
          },
          {
            label: "Water Softener Installation",
            text: "If hard water is a problem in your home, we offer water softeners to reduce mineral buildup, protect your plumbing, and improve the efficiency of appliances like dishwashers and washing machines.",
          },
        ],
      },
      {
        heading: "Water Filtration System Repair",
        body: "If your water filtration system is malfunctioning or isn't performing as it should, Welborn Plumbing & Gas is here to quickly diagnose the issue and provide reliable repairs. Common problems we resolve include:",
        items: [
          {
            label: "Low Water Pressure",
            text: "A clogged or malfunctioning filtration system can cause a drop in pressure. We inspect and repair filters and components to restore proper water flow.",
          },
          {
            label: "Filter Replacements",
            text: "Over time, filters in your system can become clogged with sediment and contaminants. We provide regular maintenance and filter replacement services to keep your system running efficiently.",
          },
          {
            label: "Leaking Systems",
            text: "If your water filtration unit is leaking, it may be due to faulty connections or worn components. Our experts will identify the source of the leak and repair or replace the necessary parts.",
          },
          {
            label: "Water Quality Issues",
            text: "If you notice a change in your water's taste, smell, or appearance, your filtration system may not be functioning properly. We'll troubleshoot the system to ensure it's effectively removing impurities.",
          },
        ],
      },
      {
        heading: "Why Choose Welborn Plumbing & Gas for Your Water Filtration Needs?",
        items: [
          {
            label: "Certified Experts",
            text: "Our licensed and trained technicians are experienced in installing and repairing all types of water filtration systems, ensuring top-quality service.",
          },
          {
            label: "Customized Solutions",
            text: "We understand that each home has unique water quality needs. We'll assess your water and recommend a filtration system tailored to address specific concerns, whether it's hard water, contaminants, or chlorine.",
          },
          {
            label: "Quality Products",
            text: "At Welborn Plumbing & Gas, we use only top-rated, high-quality filtration systems and components from trusted manufacturers, ensuring long-lasting performance and effectiveness.",
          },
          {
            label: "Local Knowledge",
            text: "As a trusted plumbing service provider in Fauquier County, VA, we understand the specific water quality issues faced by local residents and offer solutions that directly address these challenges.",
          },
          {
            label: "Dependable Service",
            text: "From prompt installations to efficient repairs, we are dedicated to providing fast, reliable service that you can count on.",
          },
        ],
      },
      {
        heading: "Enjoy Clean, Fresh Water Today!",
        body: "For water filtration system installation and repair in Fauquier County, VA, trust Welborn Plumbing & Gas to deliver expert solutions for cleaner, healthier water. Contact us today to schedule a consultation or a service, and take the first step toward better water quality for your home.",
      },
    ],
  },
  {
    slug: "rough-ins-fixtures",
    name: "Rough-Ins Fixtures",
    seoTitle: "Rough-Ins & Fixture Installations",
    title: "Rough-Ins & Fixture Installations in Fauquier County, VA",
    intro:
      "Welborn Plumbing & Gas provides expert rough-in and fixture installation services for both residential and commercial properties throughout Fauquier County, VA. Whether you're building a new home, renovating, or adding on to your existing space, our skilled team ensures that your plumbing infrastructure and fixtures are installed with precision, reliability, and care.",
    sections: [
      {
        heading: "Plumbing Rough-Ins",
        body: "The rough-in stage is critical for laying the groundwork for your plumbing system. It involves installing all the essential piping, venting, and drainage infrastructure before the walls are closed up. Proper rough-in work sets the foundation for a fully functional plumbing system, ensuring that fixtures and appliances operate smoothly for years to come. At Welborn Plumbing & Gas, we offer complete rough-in services for new construction and remodeling projects, including:",
        items: [
          {
            label: "Water Supply Line Installations",
            text: "We ensure that your water supply lines are properly laid out and connected to deliver clean, pressurized water to all future fixtures and appliances.",
          },
          {
            label: "Drain and Waste Vent (DWV) Systems",
            text: "Our team installs durable drainage and venting systems to ensure wastewater flows efficiently from sinks, toilets, and showers, preventing clogs and ensuring proper ventilation.",
          },
          {
            label: "Gas Line Rough-Ins",
            text: "For homes and businesses using gas-powered appliances, we expertly install and rough-in gas lines, ensuring safe and efficient connections for stoves, water heaters, fireplaces, and more.",
          },
          {
            label: "Custom Layouts",
            text: "We work with your contractor or architect to tailor the rough-in layout to your building's design, ensuring that plumbing lines are installed where they are needed, ready for fixtures and appliances to be connected.",
          },
        ],
      },
      {
        heading: "Fixture Installations",
        body: "Once the rough-in stage is complete and construction progresses, Welborn Plumbing & Gas handles the final fixture installation, bringing your plumbing system to life. We install a wide variety of plumbing fixtures with precision, attention to detail, and care, including:",
        items: [
          {
            label: "Kitchen Fixtures",
            text: "We install kitchen sinks, faucets, garbage disposals, and water filtration systems, ensuring they are securely connected to both your water supply and drainage systems for optimal performance.",
          },
          {
            label: "Bathroom Fixtures",
            text: "From toilets and sinks to showers and bathtubs, our team expertly installs all bathroom fixtures, ensuring that they function smoothly and efficiently with proper water flow and drainage.",
          },
          {
            label: "Laundry Room Fixtures",
            text: "We install water hookups for washers, utility sinks, and drainage for laundry areas, providing reliable connections to handle large volumes of water efficiently.",
          },
          {
            label: "Outdoor Fixtures",
            text: "For outdoor kitchens, hose bibs, or irrigation systems, we provide expert installations of outdoor fixtures, ensuring durability and weather-resistant connections.",
          },
          {
            label: "Gas Appliance Connections",
            text: "When it's time to install gas-powered appliances like stoves, water heaters, or dryers, we ensure safe, code-compliant gas connections for reliable performance.",
          },
        ],
      },
      {
        heading: "Why Choose Welborn Plumbing & Gas for Rough-Ins & Fixtures?",
        items: [
          {
            label: "Experienced and Licensed Plumbers",
            text: "Our team is fully licensed, insured, and experienced in handling complex rough-in plumbing and fixture installations, ensuring the job is done right the first time.",
          },
          {
            label: "Attention to Detail",
            text: "We understand the importance of precise plumbing rough-ins, as they lay the groundwork for a flawless system. Our attention to detail ensures that your pipes, vents, and drains are placed exactly where they need to be for a seamless final installation.",
          },
          {
            label: "Coordination with Contractors",
            text: "We work closely with your general contractor, builder, or architect to ensure the plumbing system aligns perfectly with the overall construction plans, avoiding costly errors and delays.",
          },
          {
            label: "High-Quality Materials",
            text: "We use top-grade materials and fixtures from trusted manufacturers, ensuring that your plumbing system is durable, efficient, and built to last.",
          },
          {
            label: "Timely and Efficient Service",
            text: "Whether you're on a tight construction schedule or finishing a renovation, we provide prompt and reliable service to keep your project moving forward smoothly.",
          },
        ],
      },
      {
        heading: "Get Your Project Started with Welborn Plumbing & Gas!",
        body: "For professional rough-in plumbing and fixture installation services in Fauquier County, VA, trust the experts at Welborn Plumbing & Gas. Whether you're building new or renovating, our team delivers exceptional workmanship and ensures that your plumbing system is installed to the highest standards. Contact us today to schedule a consultation and let us help bring your project to life!",
      },
    ],
  },
  {
    slug: "ground-work",
    name: "Ground Work",
    seoTitle: "Groundwork Plumbing Services",
    title: "Groundwork Plumbing Services in Fauquier County, VA",
    intro:
      "At Welborn Plumbing & Gas, we understand that a solid foundation is key to any successful plumbing system. Our groundwork plumbing services in Fauquier County, VA are designed to ensure your project starts off right, with carefully planned and expertly installed underground piping and infrastructure. Whether you're building a new home, commercial space, or an addition, our team provides reliable and efficient groundwork services to support your plumbing system from the ground up.",
    sections: [
      {
        heading: "What is Groundwork Plumbing?",
        body: "Groundwork plumbing refers to the installation of underground pipes and systems that will serve as the core of your property's plumbing. This includes installing water supply lines, sewer lines, drainage systems, and gas lines below the ground before any structural work begins. Proper groundwork plumbing is essential for ensuring that your water flows smoothly, waste is properly managed, and your gas appliances are safely powered.",
      },
      {
        heading: "Our Groundwork Plumbing Services",
        body: "Welborn Plumbing & Gas provides comprehensive groundwork services for a variety of construction and renovation projects, including:",
        items: [
          {
            label: "Water Supply Line Installation",
            text: "We install durable, high-quality water lines that deliver a reliable supply of clean water to your home or building. Whether you need connections to a municipal water system or a well, our team ensures that your water lines are securely and correctly installed.",
          },
          {
            label: "Sewer Line Installation",
            text: "Proper sewer line installation is critical for effective waste management. We lay out and install underground sewer lines that direct wastewater safely away from your property and connect to the main sewer system or a septic tank.",
          },
          {
            label: "Drainage Systems",
            text: "To prevent flooding and water damage, we design and install underground drainage systems that direct excess water away from your foundation and property. Our drainage solutions are tailored to the specific needs of your site, ensuring proper water flow and preventing future issues.",
          },
          {
            label: "Gas Line Installation",
            text: "For properties utilizing gas-powered appliances, we offer safe and efficient underground gas line installations. We ensure that all gas lines are laid out properly, follow local safety codes, and are securely connected to power your home's heating systems, stoves, water heaters, and more.",
          },
          {
            label: "Stormwater Management",
            text: "We provide comprehensive stormwater management systems that are designed to control and direct the flow of stormwater, reducing the risk of property flooding and ensuring compliance with local regulations.",
          },
        ],
      },
      {
        heading: "Why Proper Groundwork Plumbing Matters",
        body: "Groundwork plumbing is one of the most critical stages of any construction or renovation project. Properly installed underground systems set the stage for an efficient and problem-free plumbing network. Faulty groundwork can lead to leaks, flooding, drainage issues, and costly repairs down the road. At Welborn Plumbing & Gas, we take great care in planning and installing every part of your underground plumbing system, ensuring that it meets all local building codes and is designed to last.",
      },
      {
        heading: "Why Choose Welborn Plumbing & Gas for Groundwork Plumbing?",
        items: [
          {
            label: "Experienced Professionals",
            text: "Our team of licensed and insured plumbers has years of experience in groundwork plumbing, providing precise installations for projects of all sizes.",
          },
          {
            label: "Tailored Solutions",
            text: "We evaluate the specific needs of your site, accounting for factors such as soil conditions, slope, and local regulations to design a custom groundwork system that works for your property.",
          },
          {
            label: "Advanced Equipment",
            text: "We use the latest tools and technology to ensure that your underground pipes are installed efficiently and correctly, minimizing disruption to your project's timeline.",
          },
          {
            label: "Safety and Compliance",
            text: "All of our groundwork plumbing installations are performed in full compliance with local building codes and regulations. We prioritize safety and quality, ensuring that your underground systems are secure and reliable.",
          },
          {
            label: "Seamless Integration with Other Trades",
            text: "We work closely with your general contractor, site engineer, or builder to ensure that the plumbing groundwork integrates seamlessly with other aspects of your construction, preventing costly delays or issues later on.",
          },
        ],
      },
      {
        heading: "Projects We Serve",
        body: "Welborn Plumbing & Gas provides groundwork plumbing services for a wide variety of projects, including:",
        items: [
          {
            label: "New Home Construction",
            text: "We lay the groundwork for efficient, high-performance plumbing systems in newly built homes, ensuring reliable water and waste management from day one.",
          },
          {
            label: "Commercial Buildings",
            text: "From office complexes to retail spaces, we provide commercial groundwork plumbing services designed to meet the unique demands of businesses in Fauquier County.",
          },
          {
            label: "Additions and Renovations",
            text: "Expanding your home or commercial space? Our team ensures that new plumbing lines, drains, and gas pipes are properly connected to your existing system for seamless operation.",
          },
          {
            label: "Agricultural and Industrial Projects",
            text: "We also offer groundwork plumbing solutions for large-scale projects such as farms, factories, and other industrial facilities.",
          },
        ],
      },
      {
        heading: "Start Your Project Right with Welborn Plumbing & Gas",
        body: "For professional groundwork plumbing services in Fauquier County, VA, trust the experts at Welborn Plumbing & Gas. With our focus on quality, safety, and reliability, we ensure that your underground plumbing systems are built to last and support your project's success. Contact us today to schedule a consultation and get your project started with confidence.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
