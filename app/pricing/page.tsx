import React from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started",
      features: [
        "Access to 500+ AI tools database",
        "Basic search and filters",
        "Tool ratings and reviews",
        "Community support",
        "Weekly newsletter",
      ],
      cta: "Get Started Free",
      color: "from-gray-600 to-gray-700",
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month",
      description: "For professionals",
      features: [
        "Everything in Free",
        "Advanced AI-powered filters",
        "Side-by-side comparisons",
        "Personalized recommendations",
        "Priority support",
        "Early access to new tools",
        "Unlimited favorites",
        "Export reports",
        "Ad-free experience",
      ],
      cta: "Start Free Trial",
      popular: true,
      color: "from-blue-600 to-purple-600",
      annualPrice: "$190",
      savings: "Save $38/year",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For teams at scale",
      features: [
        "Everything in Pro",
        "Unlimited team members",
        "Custom collections",
        "API access",
        "Dedicated support",
        "Training sessions",
        "White-label options",
        "Advanced analytics",
        "SLA guarantees",
      ],
      cta: "Contact Sales",
      color: "from-purple-600 to-pink-600",
    },
  ];

  const faqs = [
    {
      q: "Can I cancel anytime?",
      a: "Yes! You can cancel your subscription at any time. No long-term contracts or commitments.",
    },
    {
      q: "Do you offer a free trial?",
      a: "Absolutely! Pro plan includes a 14-day free trial. No credit card required to start.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.",
    },
    {
      q: "Can I upgrade or downgrade my plan?",
      a: "Yes, you can change your plan anytime. Upgrades take effect immediately, downgrades at the next billing cycle.",
    },
    {
      q: "Is there a discount for annual billing?",
      a: "Yes! Save 17% with annual billing. That's 2 months free compared to monthly pricing.",
    },
    {
      q: "What's included in Enterprise?",
      a: "Enterprise includes everything in Pro plus team features, API access, dedicated support, and custom integrations. Contact us for a tailored quote.",
    },
  ];

  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-16">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-14 md:mb-16">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-400/10 border border-blue-400/30 rounded-full mb-4 sm:mb-5 md:mb-6">
              <span className="text-blue-400 text-xs sm:text-sm font-semibold">
                💎 14-Day Free Trial on Pro
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-4">
              Simple, <span className="text-blue-400">Transparent</span> Pricing
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl mx-auto px-4">
              Save an average of $247/month by choosing the right AI tools. Pro
              pays for itself in saved research time.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 md:gap-8 mb-14 sm:mb-16 md:mb-20">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white/6 rounded-2xl p-6 sm:p-7 md:p-8 border transition-all duration-300 ${
                  plan.popular
                    ? "border-blue-500 shadow-2xl shadow-blue-500/20 md:scale-105"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-3 sm:px-4 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6 sm:mb-7 md:mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mb-5 sm:mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-2">
                    <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                      {plan.price}
                    </span>
                    {plan.period !== "contact us" && (
                      <span className="text-gray-400 text-xs sm:text-sm">
                        /{plan.period}
                      </span>
                    )}
                  </div>

                  {plan.annualPrice && (
                    <div className="text-sm">
                      <span className="text-gray-400">
                        or {plan.annualPrice}/year
                      </span>
                      <div className="text-green-400 text-xs mt-1">
                        {plan.savings}
                      </div>
                    </div>
                  )}
                </div>

                <ul className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-7 md:mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 sm:gap-3">
                      <span className="text-green-400 text-base sm:text-lg shrink-0">
                        ✓
                      </span>
                      <span className="text-xs sm:text-sm text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 sm:py-3.5 md:py-4 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                    plan.popular
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mb-14 sm:mb-16 md:mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10 md:mb-12 px-4">
              Feature <span className="text-blue-400">Comparison</span>
            </h2>
            <div className="bg-white/6 rounded-2xl overflow-x-auto border border-white/10">
              <table className="w-full min-w-[600px]">
                <thead className="bg-white/10">
                  <tr>
                    <th className="text-left p-3 sm:p-4 text-white font-semibold text-sm sm:text-base">
                      Feature
                    </th>
                    <th className="text-center p-3 sm:p-4 text-white font-semibold text-sm sm:text-base">
                      Free
                    </th>
                    <th className="text-center p-3 sm:p-4 text-white font-semibold text-sm sm:text-base">
                      Pro
                    </th>
                    <th className="text-center p-3 sm:p-4 text-white font-semibold text-sm sm:text-base">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr className="border-t border-white/10">
                    <td className="p-3 sm:p-4 text-xs sm:text-sm">
                      AI Tools Database Access
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      500+
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      500+
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      500+
                    </td>
                  </tr>
                  <tr className="border-t border-white/10 bg-white/5">
                    <td className="p-3 sm:p-4 text-xs sm:text-sm">
                      Advanced Search Filters
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      -
                    </td>
                    <td className="text-center p-3 sm:p-4 text-green-400">✓</td>
                    <td className="text-center p-3 sm:p-4 text-green-400">✓</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="p-3 sm:p-4 text-xs sm:text-sm">
                      Tool Comparisons
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      -
                    </td>
                    <td className="text-center p-3 sm:p-4 text-green-400">✓</td>
                    <td className="text-center p-3 sm:p-4 text-green-400">✓</td>
                  </tr>
                  <tr className="border-t border-white/10 bg-white/5">
                    <td className="p-3 sm:p-4 text-xs sm:text-sm">
                      Team Members
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      1
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      1
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      Unlimited
                    </td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="p-3 sm:p-4 text-xs sm:text-sm">
                      Priority Support
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      -
                    </td>
                    <td className="text-center p-3 sm:p-4 text-green-400">✓</td>
                    <td className="text-center p-3 sm:p-4 text-green-400">✓</td>
                  </tr>
                  <tr className="border-t border-white/10 bg-white/5">
                    <td className="p-3 sm:p-4 text-xs sm:text-sm">
                      API Access
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      -
                    </td>
                    <td className="text-center p-3 sm:p-4 text-xs sm:text-sm">
                      -
                    </td>
                    <td className="text-center p-3 sm:p-4 text-green-400">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-14 sm:mb-16 md:mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10 md:mb-12 px-4">
              Frequently Asked <span className="text-blue-400">Questions</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 max-w-5xl mx-auto">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/6 rounded-xl p-4 sm:p-5 md:p-6 border border-white/10"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-2 sm:mb-3">
                    {faq.q}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Money Back Guarantee */}
          <div className="bg-white/5 rounded-2xl p-8 sm:p-10 md:p-12 border border-white/10 text-center">
            <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">
              🛡️
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 px-4">
              30-Day Money-Back Guarantee
            </h2>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-6 sm:mb-7 md:mb-8 leading-relaxed px-4">
              Try Pro risk-free. If you don&apos;t save time and money,
              we&apos;ll refund you. No questions asked.
            </p>
            <button className="w-full sm:w-auto px-6 sm:px-7 md:px-8 py-3 sm:py-3.5 md:py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/40 transition-all font-semibold text-base sm:text-lg">
              Start Your Free Trial
            </button>
            <p className="text-gray-400 text-xs sm:text-sm mt-3 sm:mt-4">
              No credit card required • Cancel anytime
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
