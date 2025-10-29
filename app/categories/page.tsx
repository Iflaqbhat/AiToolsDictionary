import React from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import Link from "next/link";

const categories = [
  {
    name: "NLP & Chatbots",
    slug: "nlp",
    icon: "🤖",
    description: "Language models, chatbots, and text processing tools",
    count: 4,
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Image Generation",
    slug: "image-generation",
    icon: "🖼️",
    description: "AI-powered image creation and editing tools",
    count: 3,
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Code Assistance",
    slug: "code-assistant",
    icon: "💻",
    description: "AI coding assistants and development tools",
    count: 3,
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Video Editing",
    slug: "video-editing",
    icon: "🎬",
    description: "Video generation, editing, and enhancement tools",
    count: 2,
    color: "from-red-500 to-orange-500",
  },
  {
    name: "Audio & Voice",
    slug: "audio-processing",
    icon: "🎙️",
    description: "Text-to-speech, music generation, and audio tools",
    count: 2,
    color: "from-yellow-500 to-amber-500",
  },
  {
    name: "Data & Analytics",
    slug: "data-analytics",
    icon: "📊",
    description: "Data analysis, visualization, and insights tools",
    count: 2,
    color: "from-teal-500 to-green-500",
  },
  {
    name: "Chatbots",
    slug: "chatbots",
    icon: "�",
    description: "Conversational AI and chatbot platforms",
    count: 2,
    color: "from-indigo-500 to-blue-500",
  },
  {
    name: "Productivity",
    slug: "productivity",
    icon: "⚡",
    description: "AI tools to boost your productivity and workflow",
    count: 2,
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Creative Tools",
    slug: "creative",
    icon: "🎨",
    description: "Graphic design, UI/UX, and creative AI tools",
    count: 2,
    color: "from-pink-500 to-rose-500",
  },
];

export default function CategoriesPage() {
  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4">
              Tool <span className="text-yellow-400">Categories</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Explore AI tools organized by category. Find the perfect tool for your specific needs.
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link href={`/categories/${category.slug}`} key={index}>
                <div className="group bg-white/6 rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-blue-500/20">
                  {/* Icon with gradient background */}
                  <div className={`w-20 h-20 rounded-xl bg-linear-to-br ${category.color} flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {category.icon}
                  </div>

                  {/* Category Name */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Tool Count */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-gray-500 text-sm">Available tools</span>
                    <span className="text-yellow-400 font-bold text-xl">{category.count}</span>
                  </div>

                  {/* Hover Arrow */}
                  <div className="mt-4 flex items-center gap-2 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-semibold">Explore category</span>
                    <span>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Stats Section */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/6 rounded-xl p-8 text-center border border-white/10">
              <div className="text-5xl font-bold text-yellow-400 mb-2">20+</div>
              <div className="text-gray-400">Total AI Tools</div>
            </div>
            <div className="bg-white/6 rounded-xl p-8 text-center border border-white/10">
              <div className="text-5xl font-bold text-blue-400 mb-2">9</div>
              <div className="text-gray-400">Categories</div>
            </div>
            <div className="bg-white/6 rounded-xl p-8 text-center border border-white/10">
              <div className="text-5xl font-bold text-purple-400 mb-2">50k+</div>
              <div className="text-gray-400">Active Users</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
