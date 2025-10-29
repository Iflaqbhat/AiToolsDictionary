import React from "react";

export default function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden border border-blue-500/30">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-yellow-400/10 backdrop-blur-sm rounded-full mb-6 border border-yellow-400/40">
            <span className="text-yellow-400 text-sm font-bold">⏰ Limited Time: Get Premium Features FREE</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Stop Paying for Tools You Don't Need
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join <span className="text-white font-bold">50,000+ smart businesses</span> who found their perfect AI stack and <span className="text-yellow-400 font-bold">saved an average of $247/month</span> by choosing the right tools first.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/tools"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 text-lg font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 inline-flex items-center gap-2"
            >
              Find My Perfect Tool Now
              <span className="text-xl">→</span>
            </a>
            <a
              href="/categories"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-lg hover:bg-white/20 hover:border-white/50 transition-all duration-300 text-lg font-bold inline-flex items-center gap-2"
            >
              Browse by Category
            </a>
          </div>
          <p className="text-gray-300 text-sm mt-6 font-medium">
            <span className="text-green-400">✓</span> Free Forever <span className="text-gray-600">•</span> <span className="text-green-400">✓</span> No Credit Card <span className="text-gray-600">•</span> <span className="text-green-400">✓</span> Instant Access
          </p>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 hover:border-yellow-400/30 transition-all duration-300">
              <div className="text-4xl font-bold mb-2 text-yellow-400">$247</div>
              <div className="text-gray-300 text-sm font-medium">Avg. Savings/Month</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 hover:border-blue-400/30 transition-all duration-300">
              <div className="text-4xl font-bold mb-2 text-blue-400">2 Minutes</div>
              <div className="text-gray-300 text-sm font-medium">Average Find Time</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 hover:border-green-400/30 transition-all duration-300">
              <div className="text-4xl font-bold mb-2 text-green-400">98%</div>
              <div className="text-gray-300 text-sm font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
