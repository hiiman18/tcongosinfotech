import {
  Code2,
  Zap,
  ShoppingCart,
  TrendingUp,
  Palette,
  Rocket,
} from "lucide-react";

const services = [
  {
    icon: <Code2 size={28} />,
    tag: "FOR BUSINESSES",
    title: "Web & App Development",
    desc: "WordPress, Shopify, Laravel, Node.js, React, Flutter — every platform your business needs.",
    iconBg: "bg-indigo-500/10",
    iconColor: "text-indigo-400",
  },
  {
    icon: <Zap size={28} />,
    tag: "CUSTOM SOLUTIONS",
    title: "Software Development",
    desc: "Custom software, SaaS, ERP/CRM, APIs, microservices, and AI & automation.",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
  },
  {
    icon: <ShoppingCart size={28} />,
    tag: "ONLINE SELLERS",
    title: "E-commerce Solutions",
    desc: "Amazon, Flipkart, Myntra, Nykaa and all major marketplaces — listed, optimised, scaled.",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
  {
    icon: <TrendingUp size={28} />,
    tag: "GROWTH FOCUSED",
    title: "Digital Marketing",
    desc: "SEO, Google Ads, Meta Ads, Social Media Marketing and lead generation.",
    iconBg: "bg-green-500/10",
    iconColor: "text-green-400",
  },
  {
    icon: <Palette size={28} />,
    tag: "CREATIVE DESIGN",
    title: "Branding & UI/UX",
    desc: "Logo, Brand Identity, UI/UX Design, Product Design and Graphic Design.",
    iconBg: "bg-yellow-500/10",
    iconColor: "text-yellow-400",
  },
  {
    icon: <Rocket size={28} />,
    tag: "SCALING BUSINESS",
    title: "Business Growth",
    desc: "Growth strategy, automation, analytics and digital transformation.",
    iconBg: "bg-red-500/10",
    iconColor: "text-red-400",
  },
];

export default function Hero2() {
  return (
    <section className=" py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <p className="text-indigo-500 uppercase tracking-[4px] text-sm font-semibold">
          What We Do
        </p>

        <h1 className="mt-4 text-5xl md:text-6xl  leading-tight font-bold">
          <span className="text-white">
            Complete digital services,
          </span>

          <br />

          <span className="text-gray-600">
            under one roof
          </span>
        </h1>

        {/* Cards */}

        <div className="flex flex-wrap justify-between gap-y-8 mt-20 ">

          {services.map((service) => (

            <div
              key={service.title}
              className="
                w-full
                md:w-[48%]
                lg:w-[30%]
                rounded-3xl
                border
                border-gray-800
                bg-[#121221]
                p-9
                transition-all
                duration-300
                hover:-translate-y-3
                hover:border-indigo-500
                hover:shadow-2xl
                hover:shadow-indigo-500/10
              "
            >
              {/* Icon */}

              <div
                className={`h-16 w-16 rounded-2xl flex items-center justify-center ${service.iconBg} ${service.iconColor}`}
              >
                {service.icon}
              </div>

              {/* Tag */}

              <p className={`mt-8 text-sm font-semibold tracking-widest uppercase ${service.iconColor}`}>
                {service.tag}
              </p>

              {/* Title */}

              <h2 className="mt-3 text-2xl font-bold text-white leading-tight">
                {service.title}
              </h2>

              {/* Description */}

              <p className="mt-6 text-lg leading-9 text-gray-400">
                {service.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}