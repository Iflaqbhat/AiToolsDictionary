"use client";

import React, { useState, useMemo } from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import { ALL_TOOLS } from "@/lib/tools-data";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"name" | "rating">("rating");

  const categories = useMemo(() => {
    const cats = new Set(ALL_TOOLS.map(tool => tool.category));
    return Array.from(cats);
  }, []);

  const filteredTools = useMemo(() => {
    const filtered = ALL_TOOLS.filter(tool => {
      const matchesSearch = 
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = !selectedCategory || tool.category === selectedCategory;
      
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
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              All AI Tools
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Browse {ALL_TOOLS.length}+ curated AI tools. Filter, search, and find what you need.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-12 space-y-6">
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools..."
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-white/20 transition-colors"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-full transition-all text-sm ${
                  selectedCategory === null
                    ? "bg-white text-black font-medium"
                    : "bg-white/5 text-gray-500 hover:bg-white/10 border border-white/10"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full transition-all text-sm capitalize ${
                    selectedCategory === cat
                      ? "bg-white text-black font-medium"
                      : "bg-white/5 text-gray-500 hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {cat.replace(/-/g, ' ')}
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <div className="flex justify-center gap-3 items-center">
              <span className="text-gray-600 text-sm">Sort:</span>
              <button
                onClick={() => setSortBy("rating")}
                className={`px-4 py-2 rounded-lg transition-all text-sm ${
                  sortBy === "rating"
                    ? "bg-white text-black"
                    : "bg-white/5 text-gray-500 hover:bg-white/10"
                }`}
              >
                Rating
              </button>
              <button
                onClick={() => setSortBy("name")}
                className={`px-4 py-2 rounded-lg transition-all text-sm ${
                  sortBy === "name"
                    ? "bg-white text-black"
                    : "bg-white/5 text-gray-500 hover:bg-white/10"
                }`}
              >
                Name
              </button>
            </div>
          </div>

          {/* Results Count */}
          <div className="text-center mb-8">
            <p className="text-gray-600 text-sm">
              Showing {filteredTools.length} of {ALL_TOOLS.length} tools
            </p>
          </div>

          {/* Tools Grid - 3D Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool, index) => (
              <CardContainer key={index} className="w-full">
                <CardBody className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group">
                  <CardItem translateZ={50} className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{tool.avatar}</div>
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-white font-medium">{tool.rating}</span>
                      <span className="text-blue-400">★</span>
                    </div>
                  </CardItem>
                  
                  <CardItem translateZ={60} className="mb-2">
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">{tool.name}</h3>
                  </CardItem>
                  
                  <CardItem translateZ={40} className="mb-4">
                    <p className="text-sm text-gray-500 leading-relaxed">{tool.desc}</p>
                  </CardItem>

                  <CardItem translateZ={30} className="flex flex-wrap gap-2 mb-4">
                    {tool.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-white/5 text-gray-400 rounded-md text-xs border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </CardItem>

                  <CardItem translateZ={50}>
                    <button className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                      View Tool
                    </button>
                  </CardItem>
                </CardBody>
              </CardContainer>
            ))}
          </div>

          {/* No Results */}
          {filteredTools.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">😢</div>
              <p className="text-xl text-gray-400 mb-2">No tools found</p>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
