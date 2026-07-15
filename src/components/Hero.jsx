import {
  Star,
  ArrowRight,
  Code2,
  ShoppingCart,
  Rocket,
  TrendingUp,
  Palette,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: <Code2 size={24} />,
    title: "Web & App Development",
    subtitle: "For Businesses",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    icon: <Zap size={24} />,
    title: "Software Development",
    subtitle: "Custom Solutions",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: <ShoppingCart size={24} />,
    title: "E-commerce Solutions",
    subtitle: "Online Sellers",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: <TrendingUp size={24} />,
    title: "Digital Marketing",
    subtitle: "Growth Focused",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    icon: <Palette size={24} />,
    title: "Branding & UI/UX",
    subtitle: "Creative Design",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    icon: <Rocket size={24} />,
    title: "Business Growth",
    subtitle: "Scaling Business",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
];

const tech = [
  "React",
  "Node.js",
  "Flutter",
  "Laravel",
  "Figma",
  "Shopify",
  "AWS",
  "AI/ML",
];

export default function Hero() {
  return (
    <section
      className="
      relative
      min-h-screen
      overflow-hidden
      bg-[#08080F]
      bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]
      bg-size-[75px_75px]
      "
    >
      {/* Glow */}
      <div className="absolute right-20 top-1/2 h-550px w-550px -translate-y-1/2 rounded-full bg-indigo-600/20 blur-[180px]" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-20 px-6 py-24 lg:flex-row">

        {/* LEFT */}
        <div className="flex w-full flex-col lg:w-[48%]">

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-5 py-2 text-indigo-400">
            <Star size={15} fill="currentColor" />
            Trusted by businesses worldwide
          </div>

          <h1 className="mt-8 text-4xl font-black leading-none text-white lg:text-7xl">
            Smart Digital
            <br />
            <span className="text-indigo-500">
              Solutions
            </span>
            <br />
            for Modern
            <br />
            Businesses
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-10 text-gray-400">
            Helping brands grow with web, apps & marketing solutions globally.
            8+ years of expertise building scalable digital products.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="group flex items-center gap-3 rounded-2xl bg-indigo-600 px-8 py-4 font-semibold text-white transition hover:scale-105 hover:bg-indigo-500">
              Launch Your Idea
              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </button>

            <button className="rounded-2xl border border-gray-700 px-8 py-4 text-white transition hover:border-indigo-500">
              Let's Talk
            </button>

          </div>

          <div className="mt-12 flex flex-wrap gap-4">

            {tech.map((item) => (
              <span
                key={item}
                className="rounded-full border border-gray-700 bg-white/5 px-5 py-2 text-gray-300"
              >
                {item}
              </span>
            ))}

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex w-full h-full flex-wrap justify-between gap-y-6 lg:w-[48%] lg:h-[10%]">

          {services.map((service) => (

            <div
              key={service.title}
              className="
              flex
              w-[48%]
              h-[10%]
              flex-col
              rounded-3xl
              border
              border-gray-800
              bg-[#11111d]
              p-3
              
              transition-all
              duration-300
              hover:-translate-y-2
              hover:border-indigo-500
              hover:shadow-xl
              hover:shadow-indigo-500/20
              "
            >

              <div
                className={`flex h-14 w-14 items-center justify-center  rounded-xl ${service.bg} ${service.color}`}
              >
                {service.icon}
              </div>

              <h2 className="mt-8 text-xl font-bold text-white">
                {service.title}
              </h2>

              <p className="mt-2 text-lg text-gray-400">
                {service.subtitle}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}