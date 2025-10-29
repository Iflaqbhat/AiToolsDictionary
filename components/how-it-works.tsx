import React from "react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Search & Discover",
      description:
        "Stop endless Googling. Our AI-powered search instantly shows you the exact tools you need, filtered by your use case.",
      icon: "🔍",
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: "02",
      title: "Compare & Save Time",
      description:
        "Side-by-side comparisons of pricing, features, and real user reviews. Make informed decisions in minutes, not hours.",
      icon: "⚡",
      color: "from-purple-500 to-pink-500",
    },
    {
      number: "03",
      title: "Get Started Instantly",
      description:
        "Direct links, tutorials, and special deals. Start using your perfect AI tool today with exclusive member discounts.",
      icon: "🚀",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      {/* Header */}
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3">
          How It <span className="text-blue-400">Works</span>
        </h2>
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto px-4">
          Finding the perfect AI tool is simple with our streamlined process
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 relative">
        {/* Connector Line (desktop only) */}
        <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-linear-to-r from-blue-500 via-purple-500 to-green-500 opacity-20" />

        {steps.map((step, index) => (
          <div key={index} className="relative">
            <div className="bg-white/6 rounded-xl p-5 sm:p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 h-full">
              {/* Number Badge */}
              <div
                className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-linear-to-br ${step.color} text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 relative z-10`}
              >
                {step.icon}
              </div>

              {/* Step Number */}
              <div className="text-4xl sm:text-5xl font-bold text-white/5 absolute top-3 sm:top-4 right-3 sm:right-4">
                {step.number}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 relative z-10">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed relative z-10">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-10 sm:mt-12 text-center bg-white/6 rounded-xl p-5 sm:p-6 border border-white/10">
        <p className="text-gray-400 mb-2 sm:mb-3 text-sm sm:text-base">
          <span className="text-blue-400 font-bold">50,000+ people</span>{" "}
          already saved countless hours
        </p>
        <p className="text-white font-semibold text-base sm:text-lg mb-3 sm:mb-4 px-4">
          Your perfect AI tool is waiting. Find it now. 👇
        </p>
        <a
          href="/tools"
          className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base font-semibold shadow-lg shadow-blue-500/30"
        >
          Start Saving Time Now
          <span className="text-base sm:text-lg">→</span>
        </a>
        <p className="text-gray-500 text-xs mt-2 sm:mt-3">
          Free forever • No credit card required
        </p>
      </div>
    </section>
  );
}
