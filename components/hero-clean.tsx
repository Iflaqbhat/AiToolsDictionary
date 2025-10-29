"use client";

import React from "react";

export default function Hero() {
  return (
    <section className="relative min-h-[75vh] flex items-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center w-full">
        {/* Small badge */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 bg-white/5 rounded-full mb-4 sm:mb-6 border border-white/10">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span className="text-gray-400 text-xs sm:text-sm">
            50,000+ users
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-[1.1] tracking-tight px-2">
          Find the Right AI Tool
          <br />
          <span className="text-gray-500">in Minutes</span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-gray-500 mb-8 sm:mb-10 max-w-2xl mx-auto px-4">
          Browse 500+ curated AI tools. Compare features. Make better decisions.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10 sm:mb-12 px-4">
          <a
            href="/tools"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/30"
          >
            <span>Explore All Tools</span>
            <span>→</span>
          </a>
          <a
            href="/categories"
            className="px-6 sm:px-8 py-3 sm:py-4 bg-white/5 text-white border border-white/10 rounded-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2"
          >
            <span>Browse Categories</span>
            <span>📂</span>
          </a>
        </div>

        {/* Simple stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto px-4">
          {[
            { label: "Tools", value: "500+" },
            { label: "Categories", value: "9" },
            { label: "Users", value: "50K+" },
            { label: "Reviews", value: "4.8★" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-3 sm:p-4 rounded-lg bg-white/2 border border-white/5"
            >
              <div className="text-lg sm:text-xl font-semibold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
