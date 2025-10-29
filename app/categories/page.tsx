"use client";

import React, { useMemo } from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import Link from "next/link";
import { ALL_TOOLS } from "@/lib/tools-data";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

const categories = [
  {
    name: "NLP & Chatbots",
    slug: "nlp",
    icon: "🤖",
    description: "Language models, chatbots, and text processing tools",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Image Generation",
    slug: "image-generation",
    icon: "🎨",
    description: "AI-powered image creation and editing tools",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Code Assistance",
    slug: "code-assistant",
    icon: "💻",
    description: "AI coding assistants and development tools",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Video Editing",
    slug: "video-editing",
    icon: "🎬",
    description: "Video generation, editing, and enhancement tools",
    color: "from-red-500 to-orange-500",
  },
  {
    name: "Audio & Voice",
    slug: "audio-processing",
    icon: "🎙️",
    description: "Text-to-speech, music generation, and audio tools",
    color: "from-yellow-500 to-amber-500",
  },
  {
    name: "Data Analytics",
    slug: "data-analytics",
    icon: "📊",
    description: "Data analysis, visualization, and insights tools",
    color: "from-teal-500 to-green-500",
  },
  {
    name: "Chatbots",
    slug: "chatbots",
    icon: "💬",
    description: "Conversational AI and chatbot platforms",
    color: "from-indigo-500 to-blue-500",
  },
  {
    name: "Productivity",
    slug: "productivity",
    icon: "⚡",
    description: "AI tools to boost your productivity and workflow",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Creative Tools",
    slug: "creative",
    icon: "✨",
    description: "Graphic design, UI/UX, and creative AI tools",
    color: "from-pink-500 to-rose-500",
  },
];

export default function CategoriesPage() {
  // Get actual counts from tools data
  const categoriesWithCounts = useMemo(() => {
    return categories.map((cat) => ({
      ...cat,
      count: ALL_TOOLS.filter((tool) => tool.category === cat.slug).length,
    }));
  }, []);

  const totalTools = ALL_TOOLS.length;

  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-400/30 rounded-full mb-3 sm:mb-4">
              <span className="text-blue-400 text-xs font-semibold uppercase tracking-wide">
                Categories
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 text-white px-4">
              Browse by Category
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto px-4">
              Explore {totalTools} AI tools organized into{" "}
              {categoriesWithCounts.length} categories
            </p>
          </div>

          {/* Categories Grid with 3D Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {categoriesWithCounts.map((category, index) => (
              <Link href={`/categories/${category.slug}`} key={index}>
                <CardContainer className="w-full">
                  <CardBody className="relative bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group">
                    {/* Icon with gradient */}
                    <CardItem translateZ={50} className="mb-3 sm:mb-4">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-linear-to-br ${category.color} flex items-center justify-center text-xl sm:text-2xl group-hover:scale-110 transition-transform shadow-lg`}
                      >
                        {category.icon}
                      </div>
                    </CardItem>

                    {/* Category Name */}
                    <CardItem translateZ={60} className="mb-1.5 sm:mb-2">
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                        {category.name}
                      </h3>
                    </CardItem>

                    {/* Description */}
                    <CardItem translateZ={40} className="mb-3 sm:mb-4">
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                        {category.description}
                      </p>
                    </CardItem>

                    {/* Tool Count Badge */}
                    <CardItem
                      translateZ={30}
                      className="flex items-center justify-between pt-2.5 sm:pt-3 border-t border-white/10"
                    >
                      <span className="text-gray-500 text-xs">Available</span>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/10 border border-blue-400/30 rounded-full">
                        <span className="text-blue-400 font-bold text-sm">
                          {category.count}
                        </span>
                        <span className="text-blue-400 text-xs">tools</span>
                      </div>
                    </CardItem>

                    {/* Hover Arrow */}
                    <CardItem translateZ={50}>
                      <div className="mt-2.5 sm:mt-3 flex items-center gap-2 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs font-semibold">View all</span>
                        <span className="group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </div>
                    </CardItem>
                  </CardBody>
                </CardContainer>
              </Link>
            ))}
          </div>

          {/* Stats Section - Compact */}
          <div className="mt-12 sm:mt-14 md:mt-16 grid grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto px-4">
            <div className="bg-white/5 rounded-xl p-3 sm:p-4 text-center border border-white/10">
              <div className="text-xl sm:text-2xl font-bold text-blue-400 mb-1">
                {totalTools}
              </div>
              <div className="text-gray-500 text-xs">AI Tools</div>
            </div>
            <div className="bg-white/5 rounded-xl p-3 sm:p-4 text-center border border-white/10">
              <div className="text-xl sm:text-2xl font-bold text-purple-400 mb-1">
                {categoriesWithCounts.length}
              </div>
              <div className="text-gray-500 text-xs">Categories</div>
            </div>
            <div className="bg-white/5 rounded-xl p-3 sm:p-4 text-center border border-white/10">
              <div className="text-xl sm:text-2xl font-bold text-green-400 mb-1">
                50k+
              </div>
              <div className="text-gray-500 text-xs">Users</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
