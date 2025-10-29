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
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full mb-6">
              <span className="text-yellow-400 text-sm font-semibold">💎 14-Day Free Trial on Pro</span>
            </div>
            <h1 className="text-5xl font-bold mb-4">
              Simple, <span className="text-yellow-400">Transparent</span> Pricing
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Save an average of $247/month by choosing the right AI tools. Pro pays for itself in saved research time.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white/6 rounded-2xl p-8 border transition-all duration-300 ${
                  plan.popular
                    ? "border-blue-500 shadow-2xl shadow-blue-500/20 transform scale-105"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                  
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    {plan.period !== "contact us" && (
                      <span className="text-gray-400 text-sm">/{plan.period}</span>
                    )}
                  </div>

                  {plan.annualPrice && (
                    <div className="text-sm">
                      <span className="text-gray-400">or {plan.annualPrice}/year</span>
                      <div className="text-green-400 text-xs mt-1">{plan.savings}</div>
                    </div>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-green-400 text-lg">✓</span>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-lg font-semibold transition-all ${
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
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">
              Feature <span className="text-yellow-400">Comparison</span>
            </h2>
            <div className="bg-white/6 rounded-2xl overflow-hidden border border-white/10">
              <table className="w-full">
                <thead className="bg-white/10">
                  <tr>
                    <th className="text-left p-4 text-white font-semibold">Feature</th>
                    <th className="text-center p-4 text-white font-semibold">Free</th>
                    <th className="text-center p-4 text-white font-semibold">Pro</th>
                    <th className="text-center p-4 text-white font-semibold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300">
                  <tr className="border-t border-white/10">
                    <td className="p-4">AI Tools Database Access</td>
                    <td className="text-center p-4">500+</td>
                    <td className="text-center p-4">500+</td>
                    <td className="text-center p-4">500+</td>
                  </tr>
                  <tr className="border-t border-white/10 bg-white/5">
                    <td className="p-4">Advanced Search Filters</td>
                    <td className="text-center p-4">-</td>
                    <td className="text-center p-4 text-green-400">✓</td>
                    <td className="text-center p-4 text-green-400">✓</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="p-4">Tool Comparisons</td>
                    <td className="text-center p-4">-</td>
                    <td className="text-center p-4 text-green-400">✓</td>
                    <td className="text-center p-4 text-green-400">✓</td>
                  </tr>
                  <tr className="border-t border-white/10 bg-white/5">
                    <td className="p-4">Team Members</td>
                    <td className="text-center p-4">1</td>
                    <td className="text-center p-4">1</td>
                    <td className="text-center p-4">Unlimited</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="p-4">Priority Support</td>
                    <td className="text-center p-4">-</td>
                    <td className="text-center p-4 text-green-400">✓</td>
                    <td className="text-center p-4 text-green-400">✓</td>
                  </tr>
                  <tr className="border-t border-white/10 bg-white/5">
                    <td className="p-4">API Access</td>
                    <td className="text-center p-4">-</td>
                    <td className="text-center p-4">-</td>
                    <td className="text-center p-4 text-green-400">✓</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">
              Frequently Asked <span className="text-yellow-400">Questions</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white/6 rounded-xl p-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-3">{faq.q}</h3>
                  <p className="text-gray-400 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Money Back Guarantee */}
          <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">🛡️</div>
            <h2 className="text-3xl font-bold text-white mb-4">
              30-Day Money-Back Guarantee
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
              Try Pro risk-free. If you don't save time and money, we'll refund you. No questions asked.
            </p>
            <button className="px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg">
              Start Your Free Trial
            </button>
            <p className="text-blue-100 text-sm mt-4">No credit card required</p>
          </div>
        </div>
      </main>
    </>
  );
}
