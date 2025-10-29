"use client";

import React, { useState, useMemo } from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import CardSpotlight from "@/components/ui/card-spotlight";
import Link from "next/link";

// Category data with descriptions
const CATEGORY_INFO: Record<string, {
  title: string;
  description: string;
  icon: string;
  gradient: string;
}> = {
  "nlp": {
    title: "Natural Language Processing",
    description: "AI tools for text analysis, language understanding, translation, and content generation",
    icon: "💬",
    gradient: "from-blue-500 to-cyan-500"
  },
  "image-generation": {
    title: "Image Generation",
    description: "Create stunning visuals, art, and images with AI-powered generation tools",
    icon: "🎨",
    gradient: "from-purple-500 to-pink-500"
  },
  "code-assistant": {
    title: "Code Assistant",
    description: "AI-powered coding tools for developers to write, debug, and optimize code faster",
    icon: "💻",
    gradient: "from-green-500 to-emerald-500"
  },
  "video-editing": {
    title: "Video Editing",
    description: "Edit, enhance, and create videos with AI automation and intelligent features",
    icon: "🎬",
    gradient: "from-red-500 to-orange-500"
  },
  "audio-processing": {
    title: "Audio Processing",
    description: "Transform audio with AI-powered voice synthesis, music generation, and enhancement",
    icon: "🎵",
    gradient: "from-yellow-500 to-amber-500"
  },
  "data-analytics": {
    title: "Data Analytics",
    description: "Analyze and visualize data with AI-driven insights and predictions",
    icon: "📊",
    gradient: "from-indigo-500 to-purple-500"
  },
  "chatbots": {
    title: "Chatbots & Conversational AI",
    description: "Build intelligent chatbots and conversational interfaces powered by AI",
    icon: "🤖",
    gradient: "from-teal-500 to-cyan-500"
  },
  "productivity": {
    title: "Productivity Tools",
    description: "Boost your productivity with AI-powered automation and workflow optimization",
    icon: "⚡",
    gradient: "from-orange-500 to-red-500"
  },
  "creative": {
    title: "Creative Tools",
    description: "Unleash creativity with AI tools for design, writing, and content creation",
    icon: "✨",
    gradient: "from-pink-500 to-rose-500"
  }
};

// All tools with categories
const ALL_TOOLS = [
  {
    name: "ChatGPT",
    desc: "Advanced conversational AI for natural language tasks",
    tags: ["NLP", "Chat", "Writing"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=chatgpt",
    rating: 4.9,
    category: "nlp",
    pricing: "Freemium",
    url: "https://chat.openai.com"
  },
  {
    name: "GPT-4",
    desc: "Most capable language model with advanced reasoning",
    tags: ["NLP", "Research", "Analysis"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=gpt4",
    rating: 4.9,
    category: "nlp",
    pricing: "Paid",
    url: "https://openai.com/gpt-4"
  },
  {
    name: "Midjourney",
    desc: "AI art generator creating stunning visual artwork",
    tags: ["Image", "Art", "Design"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=midjourney",
    rating: 4.8,
    category: "image-generation",
    pricing: "Paid",
    url: "https://midjourney.com"
  },
  {
    name: "DALL-E 3",
    desc: "Generate realistic images from text descriptions",
    tags: ["Image", "Creative", "AI Art"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=dalle",
    rating: 4.7,
    category: "image-generation",
    pricing: "Freemium",
    url: "https://openai.com/dall-e-3"
  },
  {
    name: "Stable Diffusion",
    desc: "Open-source image generation with incredible detail",
    tags: ["Image", "Open Source", "Art"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=stable",
    rating: 4.6,
    category: "image-generation",
    pricing: "Free",
    url: "https://stability.ai"
  },
  {
    name: "GitHub Copilot",
    desc: "AI pair programmer helping you write code faster",
    tags: ["Code", "Programming", "Dev"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=copilot",
    rating: 4.8,
    category: "code-assistant",
    pricing: "Paid",
    url: "https://github.com/copilot"
  },
  {
    name: "Cursor",
    desc: "AI-first code editor built for productivity",
    tags: ["Code", "Editor", "AI"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=cursor",
    rating: 4.7,
    category: "code-assistant",
    pricing: "Freemium",
    url: "https://cursor.sh"
  },
  {
    name: "Tabnine",
    desc: "AI code completion that learns your patterns",
    tags: ["Code", "IDE", "Autocomplete"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=tabnine",
    rating: 4.5,
    category: "code-assistant",
    pricing: "Freemium",
    url: "https://tabnine.com"
  },
  {
    name: "Runway ML",
    desc: "AI video editing suite for creators and filmmakers",
    tags: ["Video", "Editing", "Creative"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=runway",
    rating: 4.6,
    category: "video-editing",
    pricing: "Freemium",
    url: "https://runwayml.com"
  },
  {
    name: "Descript",
    desc: "Edit videos as easily as editing text documents",
    tags: ["Video", "Audio", "Transcription"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=descript",
    rating: 4.7,
    category: "video-editing",
    pricing: "Freemium",
    url: "https://descript.com"
  },
  {
    name: "ElevenLabs",
    desc: "Generate realistic voices with advanced AI synthesis",
    tags: ["Audio", "Voice", "TTS"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=eleven",
    rating: 4.8,
    category: "audio-processing",
    pricing: "Freemium",
    url: "https://elevenlabs.io"
  },
  {
    name: "Murf AI",
    desc: "Professional AI voiceovers in multiple languages",
    tags: ["Audio", "Voice", "Narration"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=murf",
    rating: 4.5,
    category: "audio-processing",
    pricing: "Paid",
    url: "https://murf.ai"
  },
  {
    name: "Tableau GPT",
    desc: "AI-powered data analytics and visualization",
    tags: ["Data", "Analytics", "BI"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=tableau",
    rating: 4.6,
    category: "data-analytics",
    pricing: "Paid",
    url: "https://tableau.com"
  },
  {
    name: "Julius AI",
    desc: "Chat with your data and get instant insights",
    tags: ["Data", "Analysis", "Chat"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=julius",
    rating: 4.4,
    category: "data-analytics",
    pricing: "Freemium",
    url: "https://julius.ai"
  },
  {
    name: "Claude",
    desc: "Anthropic's AI assistant for deep conversations",
    tags: ["Chat", "AI", "Assistant"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=claude",
    rating: 4.8,
    category: "chatbots",
    pricing: "Freemium",
    url: "https://claude.ai"
  },
  {
    name: "Jasper Chat",
    desc: "AI chatbot specialized for marketing content",
    tags: ["Chat", "Marketing", "Content"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=jasper",
    rating: 4.5,
    category: "chatbots",
    pricing: "Paid",
    url: "https://jasper.ai"
  },
  {
    name: "Notion AI",
    desc: "AI-powered workspace for notes and productivity",
    tags: ["Productivity", "Notes", "AI"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=notion",
    rating: 4.7,
    category: "productivity",
    pricing: "Freemium",
    url: "https://notion.so"
  },
  {
    name: "Motion",
    desc: "AI calendar that manages your time automatically",
    tags: ["Productivity", "Calendar", "Automation"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=motion",
    rating: 4.6,
    category: "productivity",
    pricing: "Paid",
    url: "https://usemotion.com"
  },
  {
    name: "Canva AI",
    desc: "Design anything with AI-powered creative tools",
    tags: ["Design", "Creative", "Graphics"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=canva",
    rating: 4.7,
    category: "creative",
    pricing: "Freemium",
    url: "https://canva.com"
  },
  {
    name: "Jasper AI",
    desc: "AI writing assistant for marketing and content",
    tags: ["Writing", "Marketing", "Content"],
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=jasper2",
    rating: 4.6,
    category: "creative",
    pricing: "Paid",
    url: "https://jasper.ai"
  }
];

interface PageProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: PageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"rating" | "name">("rating");

  const categoryInfo = CATEGORY_INFO[params.slug] || {
    title: "Category Not Found",
    description: "This category doesn't exist yet",
    icon: "❓",
    gradient: "from-gray-500 to-gray-600"
  };

  // Filter tools by category
  const categoryTools = useMemo(() => {
    let tools = ALL_TOOLS.filter(tool => tool.category === params.slug);

    // Apply search filter
    if (searchQuery) {
      tools = tools.filter(tool =>
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply sorting
    tools.sort((a, b) => {
      if (sortBy === "rating") {
        return b.rating - a.rating;
      } else {
        return a.name.localeCompare(b.name);
      }
    });

    return tools;
  }, [params.slug, searchQuery, sortBy]);

  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Category Header */}
          <div className="mb-12 text-center">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-linear-to-br ${categoryInfo.gradient} mb-6`}>
              <span className="text-4xl">{categoryInfo.icon}</span>
            </div>
            <h1 className="text-5xl font-bold mb-4 text-white">
              {categoryInfo.title}
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              {categoryInfo.description}
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
              <span className="text-yellow-400 font-semibold">{categoryTools.length}</span>
              <span className="text-gray-400 text-sm">tools available</span>
            </div>
          </div>

          {/* Search and Sort */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-xl">
              <input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSortBy("rating")}
                className={`px-5 py-3 rounded-lg font-medium transition-all ${
                  sortBy === "rating"
                    ? "bg-blue-600 text-white"
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                ⭐ Rating
              </button>
              <button
                onClick={() => setSortBy("name")}
                className={`px-5 py-3 rounded-lg font-medium transition-all ${
                  sortBy === "name"
                    ? "bg-blue-600 text-white"
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                🔤 Name
              </button>
            </div>
          </div>

          {/* Tools Grid */}
          {categoryTools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryTools.map((tool, index) => (
                <CardContainer key={index} className="w-full">
                  <CardBody className="relative bg-white/6 rounded-xl p-6 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] transition-all duration-300">
                    <CardSpotlight />
                    
                    {/* Pricing Badge */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600/20 border border-blue-500/50 rounded-full">
                      <span className="text-blue-400 text-xs font-semibold">{tool.pricing}</span>
                    </div>

                    <CardItem translateZ={50} className="mb-4">
                      <img
                        src={tool.avatar}
                        alt={tool.name}
                        className="w-16 h-16 rounded-xl border-2 border-purple-500/30"
                      />
                    </CardItem>

                    <CardItem translateZ={60} className="mb-2">
                      <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                    </CardItem>

                    <CardItem translateZ={40} className="mb-4">
                      <p className="text-sm text-gray-400 line-clamp-2">{tool.desc}</p>
                    </CardItem>

                    <CardItem translateZ={30} className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {tool.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-white/10 rounded-md text-xs text-gray-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </CardItem>

                    <CardItem translateZ={40} className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">⭐</span>
                        <span className="text-white font-semibold">{tool.rating}</span>
                      </div>
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50 text-white rounded-lg text-sm font-medium transition-all"
                      >
                        Try Now
                      </a>
                    </CardItem>
                  </CardBody>
                </CardContainer>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">😢</div>
              <h3 className="text-2xl font-bold text-white mb-2">No tools found</h3>
              <p className="text-gray-400 mb-6">
                Try adjusting your search or browse all tools
              </p>
              <Link
                href="/tools"
                className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                Browse All Tools
              </Link>
            </div>
          )}

          {/* Back to Categories */}
          <div className="mt-16 text-center">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg font-medium transition-colors"
            >
              ← Back to All Categories
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
