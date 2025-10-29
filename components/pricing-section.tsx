import React from "react";

export default function PricingSection() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started with AI tools",
      features: [
        "Access to 500+ AI tools database",
        "Basic search and filters",
        "Tool ratings and reviews",
        "Community support",
        "Weekly newsletter",
      ],
      notIncluded: [
        "Advanced filters",
        "Comparison tools",
        "Priority support",
        "Expert recommendations",
      ],
      cta: "Get Started Free",
      popular: false,
      color: "from-gray-600 to-gray-700",
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month",
      description: "For professionals serious about finding the right tools",
      features: [
        "Everything in Free, plus:",
        "Advanced search & AI-powered filters",
        "Side-by-side tool comparisons",
        "Personalized recommendations",
        "Priority email support",
        "Early access to new tools",
        "Save unlimited favorites",
        "Export comparison reports",
        "Ad-free experience",
      ],
      notIncluded: [],
      cta: "Start 14-Day Free Trial",
      popular: true,
      color: "from-blue-600 to-purple-600",
      badge: "Most Popular",
      savings: "Save $247/month on tools",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For teams and organizations at scale",
      features: [
        "Everything in Pro, plus:",
        "Unlimited team members",
        "Custom tool collections",
        "API access for integrations",
        "Dedicated account manager",
        "Custom training sessions",
        "White-label options",
        "Advanced analytics",
        "SLA guarantees",
      ],
      notIncluded: [],
      cta: "Contact Sales",
      popular: false,
      color: "from-purple-600 to-pink-600",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-400/10 border border-blue-400/30 rounded-full mb-3 sm:mb-4">
          <span className="text-blue-400 text-xs font-semibold">
            💎 Limited Time: 14-Day Free Trial
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3">
          Invest in <span className="text-blue-400">Smarter</span> Decisions
        </h2>
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto px-4">
          Stop wasting money on the wrong tools. Pro members save an average of{" "}
          <span className="text-white font-semibold">$247/month</span> by
          choosing the right AI tools first.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative bg-white/6 rounded-2xl p-6 sm:p-8 border transition-all duration-300 ${
              plan.popular
                ? "border-blue-500 shadow-2xl shadow-blue-500/20 md:scale-105"
                : "border-white/10 hover:border-white/20"
            }`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                <span className="px-3 sm:px-4 py-1 border border-blue-500/50 text-blue-400 text-xs font-bold rounded-full bg-black">
                  {plan.badge}
                </span>
              </div>
            )}

            {/* Plan Header */}
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm mb-4 sm:mb-6">
                {plan.description}
              </p>

              <div className="mb-3 sm:mb-4">
                <span className="text-4xl sm:text-5xl font-bold text-white">
                  {plan.price}
                </span>
                {plan.period !== "contact us" && (
                  <span className="text-gray-400 text-xs sm:text-sm ml-2">
                    / {plan.period}
                  </span>
                )}
              </div>

              {plan.savings && (
                <div className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full mb-3 sm:mb-4">
                  <span className="text-green-400 text-xs font-semibold">
                    💰 {plan.savings}
                  </span>
                </div>
              )}
            </div>

            {/* Features List */}
            <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 sm:gap-3">
                  <span className="text-green-400 text-base sm:text-lg shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span
                    className={`text-xs sm:text-sm ${
                      feature.includes("Everything")
                        ? "text-white font-semibold"
                        : "text-gray-300"
                    }`}
                  >
                    {feature}
                  </span>
                </li>
              ))}
              {plan.notIncluded.map((feature, i) => (
                <li
                  key={`not-${i}`}
                  className="flex items-start gap-2 sm:gap-3 opacity-50"
                >
                  <span className="text-gray-500 text-base sm:text-lg shrink-0 mt-0.5">
                    ✗
                  </span>
                  <span className="text-xs sm:text-sm text-gray-500 line-through">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <button
              className={`w-full py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 ${
                plan.popular
                  ? "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50"
                  : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
              }`}
            >
              {plan.cta}
            </button>

            {plan.name === "Pro" && (
              <p className="text-center text-gray-400 text-xs mt-3">
                No credit card required
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Money Back Guarantee */}
      <div className="bg-white/5 rounded-2xl p-6 sm:p-8 border border-white/10 text-center max-w-4xl mx-auto">
        <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">🛡️</div>
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">
          30-Day Money-Back Guarantee
        </h3>
        <p className="text-sm sm:text-base text-gray-300 mb-5 sm:mb-6 max-w-2xl mx-auto leading-relaxed px-4">
          Try Pro risk-free. If you don&apos;t save time and money, we&apos;ll
          refund you. No questions asked.
        </p>

        {/* CTA Section */}
        <div className="mb-5 sm:mb-6">
          <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/40 transition-all font-semibold text-sm sm:text-base">
            Start Your Free Trial
          </button>
          <p className="text-gray-400 text-xs sm:text-sm mt-3">
            No credit card required • Cancel anytime
          </p>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-col items-center">
            <div className="text-2xl sm:text-3xl mb-2">⚡</div>
            <div className="text-white font-semibold mb-1 text-xs sm:text-sm">
              Instant Access
            </div>
            <div className="text-gray-400 text-xs">Start using immediately</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-2xl sm:text-3xl mb-2">🔒</div>
            <div className="text-white font-semibold mb-1 text-xs sm:text-sm">
              Secure Payment
            </div>
            <div className="text-gray-400 text-xs">256-bit SSL encryption</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-2xl sm:text-3xl mb-2">✓</div>
            <div className="text-white font-semibold mb-1 text-xs sm:text-sm">
              Cancel Anytime
            </div>
            <div className="text-gray-400 text-xs">No long-term commitment</div>
          </div>
        </div>
      </div>

      {/* FAQ Preview */}
      <div className="mt-10 text-center">
        <p className="text-gray-400 mb-3 text-sm">
          Have questions about pricing?
        </p>
        <a
          href="/pricing"
          className="text-blue-400 hover:text-blue-300 font-semibold text-sm"
        >
          View Full Pricing & FAQ →
        </a>
      </div>
    </section>
  );
}
