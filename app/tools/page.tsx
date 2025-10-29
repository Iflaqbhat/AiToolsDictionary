"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import { ALL_TOOLS } from "@/lib/tools-data";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"name" | "rating">("rating");

  const categories = useMemo(() => {
    const cats = new Set(ALL_TOOLS.map((tool) => tool.category));
    return Array.from(cats);
  }, []);

  const filteredTools = useMemo(() => {
    const filtered = ALL_TOOLS.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory =
        !selectedCategory || tool.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    // Sort
    if (sortBy === "rating") {
      return filtered.sort((a, b) => b.rating - a.rating);
    } else {
      return filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          {/* Header with gradient */}
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-400/30 rounded-full mb-3 sm:mb-4">
              <span className="text-blue-400 text-xs font-semibold uppercase tracking-wide">
                AI Tools Directory
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 text-white px-4">
              Discover AI Tools
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto px-4">
              Explore {ALL_TOOLS.length}+ curated AI tools across all categories
            </p>
          </div>

          {/* Search and Filters - Improved */}
          <div className="mb-8 sm:mb-10 space-y-4 sm:space-y-5">
            {/* Search Bar with icon */}
            <div className="max-w-2xl mx-auto relative">
              <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500">
                🔍
              </div>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, description, or tags..."
                className="w-full pl-10 sm:pl-12 pr-6 py-3 sm:py-3.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs sm:text-sm placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Filters Row - Category and Sort Side by Side */}
            <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-center justify-between">
              {/* Category Filters - Scrollable */}
              <div className="flex-1 w-full overflow-x-auto pb-2 hide-scrollbar">
                <div className="flex gap-2 min-w-max">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-xs font-medium whitespace-nowrap ${
                      selectedCategory === null
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                        : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10 hover:border-white/20"
                    }`}
                  >
                    All Tools
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all text-xs font-medium capitalize whitespace-nowrap ${
                        selectedCategory === cat
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                          : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10 hover:border-white/20"
                      }`}
                    >
                      {cat.replace(/-/g, " ")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Dropdown */}
              <div className="w-full md:w-auto flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                <span className="text-gray-500 text-xs whitespace-nowrap">
                  Sort by:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as "name" | "rating")
                  }
                  className="bg-transparent text-white text-xs font-medium focus:outline-none cursor-pointer flex-1 md:flex-none"
                >
                  <option value="rating" className="bg-gray-900">
                    Rating
                  </option>
                  <option value="name" className="bg-gray-900">
                    Name
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Count with stats */}
          <div className="flex items-center justify-between mb-5 sm:mb-6 pb-3 sm:pb-4 border-b border-white/10 px-2">
            <div className="text-xs sm:text-sm text-gray-400">
              Showing{" "}
              <span className="text-white font-semibold">
                {filteredTools.length}
              </span>{" "}
              of{" "}
              <span className="text-white font-semibold">
                {ALL_TOOLS.length}
              </span>{" "}
              tools
            </div>
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
              >
                Clear filter ✕
              </button>
            )}
          </div>

          {/* Tools Grid - 3D Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {filteredTools.map((tool, index) => (
              <CardContainer key={index} className="w-full">
                <CardBody className="relative bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 md:p-6 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group">
                  <CardItem
                    translateZ={50}
                    className="flex items-start justify-between mb-3 sm:mb-4"
                  >
                    <div className="text-3xl sm:text-4xl">{tool.avatar}</div>
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-white font-medium">
                        {tool.rating}
                      </span>
                      <span className="text-blue-400">★</span>
                    </div>
                  </CardItem>

                  <CardItem translateZ={60} className="mb-1.5 sm:mb-2">
                    <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {tool.name}
                    </h3>
                  </CardItem>

                  <CardItem translateZ={40} className="mb-3 sm:mb-4">
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {tool.desc}
                    </p>
                  </CardItem>

                  <CardItem
                    translateZ={30}
                    className="flex flex-wrap gap-2 mb-3 sm:mb-4"
                  >
                    {tool.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 sm:px-2.5 py-0.5 sm:py-1 bg-white/5 text-gray-400 rounded-md text-xs border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </CardItem>

                  <CardItem translateZ={50}>
                    <Link
                      href={`/tool/${tool.name
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                      className="block w-full"
                    >
                      <button className="w-full px-4 py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg font-medium text-xs sm:text-sm hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                        View Tool
                      </button>
                    </Link>
                  </CardItem>
                </CardBody>
              </CardContainer>
            ))}
          </div>

          {/* No Results */}
          {filteredTools.length === 0 && (
            <div className="text-center py-16 sm:py-20 px-4">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">😢</div>
              <p className="text-lg sm:text-xl text-gray-400 mb-2">
                No tools found
              </p>
              <p className="text-sm sm:text-base text-gray-600">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
