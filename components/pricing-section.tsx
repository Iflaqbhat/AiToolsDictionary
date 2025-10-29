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
    <section className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full mb-6">
          <span className="text-yellow-400 text-sm font-semibold">💎 Limited Time: 14-Day Free Trial</span>
        </div>
        <h2 className="text-5xl font-bold mb-4">
          Invest in <span className="text-yellow-400">Smarter</span> Decisions
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Stop wasting money on the wrong tools. Pro members save an average of <span className="text-white font-semibold">$247/month</span> by choosing the right AI tools first.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative bg-white/6 rounded-2xl p-8 border transition-all duration-300 ${
              plan.popular
                ? "border-blue-500 shadow-2xl shadow-blue-500/20 scale-105"
                : "border-white/10 hover:border-white/20"
            }`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="px-4 py-1 bg-linear-to-r from-blue-500 to-purple-500 text-white text-xs font-bold rounded-full">
                  {plan.badge}
                </span>
              </div>
            )}

            {/* Plan Header */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
              
              <div className="mb-4">
                <span className="text-5xl font-bold text-white">{plan.price}</span>
                {plan.period !== "contact us" && (
                  <span className="text-gray-400 text-sm ml-2">/ {plan.period}</span>
                )}
              </div>

              {plan.savings && (
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full mb-4">
                  <span className="text-green-400 text-xs font-semibold">💰 {plan.savings}</span>
                </div>
              )}
            </div>

            {/* Features List */}
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-green-400 text-lg flex-shrink-0 mt-0.5">✓</span>
                  <span className={`text-sm ${feature.includes("Everything") ? "text-white font-semibold" : "text-gray-300"}`}>
                    {feature}
                  </span>
                </li>
              ))}
              {plan.notIncluded.map((feature, i) => (
                <li key={`not-${i}`} className="flex items-start gap-3 opacity-50">
                  <span className="text-gray-500 text-lg flex-shrink-0 mt-0.5">✗</span>
                  <span className="text-sm text-gray-500 line-through">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <button
              className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                plan.popular
                  ? "bg-linear-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/50"
                  : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
              }`}
            >
              {plan.cta}
            </button>

            {plan.name === "Pro" && (
              <p className="text-center text-gray-500 text-xs mt-3">
                No credit card required
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Money Back Guarantee */}
      <div className="bg-white/6 rounded-2xl p-8 border border-white/10 text-center max-w-3xl mx-auto">
        <div className="text-5xl mb-4">🛡️</div>
        <h3 className="text-2xl font-bold text-white mb-4">
          30-Day Money-Back Guarantee
        </h3>
        <p className="text-gray-400 mb-6">
          Not saving time and money? Get a full refund, no questions asked. We're confident you'll love AI Tools Dictionary Pro.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="text-yellow-400 font-bold mb-1">Cancel Anytime</div>
            <div className="text-gray-500">No long-term commitment</div>
          </div>
          <div>
            <div className="text-blue-400 font-bold mb-1">Instant Access</div>
            <div className="text-gray-500">Start using immediately</div>
          </div>
          <div>
            <div className="text-green-400 font-bold mb-1">Secure Payment</div>
            <div className="text-gray-500">256-bit SSL encryption</div>
          </div>
        </div>
      </div>

      {/* FAQ Preview */}
      <div className="mt-16 text-center">
        <p className="text-gray-400 mb-4">Have questions about pricing?</p>
        <a href="/pricing" className="text-blue-400 hover:text-blue-300 font-semibold">
          View Full Pricing & FAQ →
        </a>
      </div>
    </section>
  );
}
