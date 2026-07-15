import { useState } from "react";

const steps = [
  {
    id: "01",
    title: "Discovery",
    subtitle: "Requirement Analysis",
    description:
      "We understand your business goals, target audience, competitors, and project requirements before planning the solution.",
  },
  {
    id: "02",
    title: "Planning",
    subtitle: "Roadmap & Strategy",
    description:
      "We prepare project architecture, timelines, milestones, and choose the right technologies for your project.",
  },
  {
    id: "03",
    title: "Design",
    subtitle: "UI / UX Design",
    description:
      "Our designers create modern, intuitive and user-friendly interfaces that improve customer experience.",
  },
  {
    id: "04",
    title: "Development",
    subtitle: "Building the Product",
    description:
      "Our developers build secure, scalable, and high-performance web and mobile applications.",
  },
  {
    id: "05",
    title: "Testing",
    subtitle: "Quality Assurance",
    description:
      "We thoroughly test every feature to ensure performance, security, responsiveness, and bug-free delivery.",
  },
  {
    id: "06",
    title: "Launch & Growth",
    subtitle: "Deployment & Marketing",
    description:
      "Live, indexed, and promoted—we continue to optimize and grow your digital product after launch.",
  },
];

export default function Hero3() {
  const [activeStep, setActiveStep] = useState(steps[5]);

  return (
    <section className="py-24 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <p className="uppercase tracking-[4px] text-indigo-500 font-semibold text-sm">
          Our Process
        </p>

        <h1 className="mt-5 text-4xl lg:text-6xl font-extrabold leading-tight">
          <span className="text-white">
            From Idea to Scalable
          </span>

          <br />

          <span className="text-gray-500">
            Digital Solution
          </span>
        </h1>

       

        <div className="flex flex-wrap gap-4 mt-16">

          {steps.map((step) => (

            <button
              key={step.id}
              onClick={() => setActiveStep(step)}
              className={`rounded-2xl px-6 py-4 border transition-all duration-300 ${
                activeStep.id === step.id
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-[#161625] border-gray-700 text-gray-400 hover:border-indigo-500 hover:text-white"
              }`}
            >
              <span className="mr-2 opacity-60">
                {step.id}
              </span>

              {step.title}
            </button>

          ))}

        </div>

        

        <div className="mt-14 rounded-3xl border border-gray-800 bg-[#121221] p-10">

          <div className="flex flex-col lg:flex-row gap-16">

            

            <div className="flex-1">

              <h2 className="text-[110px] font-black text-indigo-900/30 leading-none">
                {activeStep.id}
              </h2>

              <h3 className="text-5xl font-bold text-white mt-4">
                {activeStep.title}
              </h3>

              <p className="text-indigo-500 text-xl mt-3">
                {activeStep.subtitle}
              </p>

              <p className="text-gray-400 text-xl leading-10 mt-8 max-w-xl">
                {activeStep.description}
              </p>

            </div>

           

            <div className="flex flex-wrap gap-5 w-full lg:w-[48%]">

              {steps.map((step) => (

                <div
                  key={step.id}
                  onClick={() => setActiveStep(step)}
                  className={`cursor-pointer w-[48%] rounded-2xl border p-6 transition-all duration-300 ${
                    activeStep.id === step.id
                      ? "border-indigo-500 bg-indigo-600/10"
                      : "border-gray-700 bg-[#171726] hover:border-indigo-500"
                  }`}
                >
                  <p className="text-lg text-gray-400">
                    {step.id}
                  </p>

                  <h3
                    className={`mt-3 text-2xl font-bold ${
                      activeStep.id === step.id
                        ? "text-indigo-500"
                        : "text-white"
                    }`}
                  >
                    {step.title}
                  </h3>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}