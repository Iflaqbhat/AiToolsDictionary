"use client";

import React from "react";

interface HeroProps {
  query: string;
  onQueryChange: (query: string) => void;
  tags: string[];
  selectedTag: string;
  onTagClick: (tag: string) => void;
}

export default function Hero({ query, onQueryChange, tags, selectedTag, onTagClick }: HeroProps) {
  return (
    <section className="relative min-h-[80vh] flex items-center">
      <div className="max-w-6xl mx-auto px-6 py-20 text-center w-full">
        {/* Small badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full mb-8 border border-white/10">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span className="text-gray-400 text-sm">50,000+ users</span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
          Find the Right AI Tool<br />
          <span className="text-gray-500">in Minutes</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
          Browse 500+ curated AI tools. Compare features. Make better decisions.
        </p>

        {/* Search bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search tools..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-white/20 transition-colors"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 text-sm">
              Press <kbd className="px-2 py-1 bg-white/5 rounded">⌘K</kbd>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 justify-center mb-16">
          {tags.map((tag, i) => (
            <button
              key={i}
              onClick={() => onTagClick(tag)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                selectedTag === tag
                  ? "bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/50"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Simple stats */}
        <div className="grid grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { label: "Tools", value: "500+" },
            { label: "Categories", value: "9" },
            { label: "Users", value: "50K+" },
            { label: "Reviews", value: "4.8★" }
          ].map((stat, i) => (
            <div key={i} className="p-4 rounded-lg bg-white/[0.02] border border-white/5">
              <div className="text-xl font-semibold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
