"use client";

import React from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import Link from "next/link";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

const blogPosts = [
  {
    title: "Top 10 AI Tools for Developers in 2025",
    excerpt:
      "Discover the must-have AI tools that are revolutionizing software development this year.",
    category: "Development",
    date: "Oct 28, 2025",
    readTime: "5 min read",
    image: "💻",
  },
  {
    title: "How AI Image Generators Are Changing Creative Work",
    excerpt:
      "Exploring the impact of AI art tools on designers, artists, and content creators.",
    category: "Design",
    date: "Oct 25, 2025",
    readTime: "7 min read",
    image: "🎨",
  },
  {
    title: "ChatGPT vs Claude vs Gemini: Which AI Assistant Wins?",
    excerpt:
      "A comprehensive comparison of the leading conversational AI models.",
    category: "AI Comparison",
    date: "Oct 22, 2025",
    readTime: "10 min read",
    image: "🤖",
  },
  {
    title: "Getting Started with AI Video Editing Tools",
    excerpt: "A beginner's guide to using AI for video creation and editing.",
    category: "Video",
    date: "Oct 20, 2025",
    readTime: "6 min read",
    image: "🎬",
  },
  {
    title: "The Rise of AI Voice Cloning: Opportunities and Ethics",
    excerpt:
      "Examining the capabilities and ethical considerations of voice synthesis technology.",
    category: "Audio",
    date: "Oct 18, 2025",
    readTime: "8 min read",
    image: "🎙️",
  },
  {
    title: "How to Choose the Right AI Writing Assistant",
    excerpt:
      "Compare features, pricing, and use cases for popular AI writing tools.",
    category: "Writing",
    date: "Oct 15, 2025",
    readTime: "5 min read",
    image: "✍️",
  },
];

export default function BlogPage() {
  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
              Our <span className="text-blue-400">Blog</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto px-4">
              Insights, guides, and comparisons to help you make the most of AI
              tools.
            </p>
          </div>

          {/* Featured Post */}
          <CardContainer className="mb-10 sm:mb-16 inter-var">
            <CardBody className="bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
              <div className="p-6 sm:p-8 md:p-10">
                <CardItem
                  translateZ={30}
                  className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4 sm:mb-6"
                >
                  <span className="px-3 sm:px-4 py-1 bg-blue-500 text-white rounded-full text-xs sm:text-sm font-semibold">
                    Featured
                  </span>
                  <span className="text-gray-400 text-xs sm:text-sm">
                    Oct 28, 2025
                  </span>
                  <span className="text-gray-400 text-xs sm:text-sm">•</span>
                  <span className="text-gray-400 text-xs sm:text-sm">
                    12 min read
                  </span>
                </CardItem>
                <CardItem
                  translateZ={50}
                  as="h2"
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 hover:text-blue-400 transition-colors cursor-pointer"
                >
                  The Complete Guide to AI Tools in 2025
                </CardItem>
                <CardItem
                  translateZ={40}
                  as="p"
                  className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 sm:mb-6 leading-relaxed"
                >
                  Everything you need to know about choosing, using, and
                  integrating AI tools into your workflow. From beginners to
                  experts, this comprehensive guide covers it all.
                </CardItem>
                <CardItem translateZ={60}>
                  <Link href="/blog/complete-guide-ai-tools-2025">
                    <button className="w-full sm:w-auto px-6 py-3 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/40 transition-all font-semibold text-sm sm:text-base">
                      Read Full Article →
                    </button>
                  </Link>
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogPosts.map((post, index) => (
              <Link
                href={`/blog/${post.title.toLowerCase().replace(/\s+/g, "-")}`}
                key={index}
              >
                <CardContainer className="inter-var h-full">
                  <CardBody className="bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-blue-500/20 h-full">
                    {/* Image/Icon Header */}
                    <CardItem
                      translateZ={50}
                      className="h-32 sm:h-40 bg-blue-500/10 flex items-center justify-center text-5xl sm:text-6xl md:text-7xl rounded-t-2xl border-b border-white/10"
                    >
                      {post.image}
                    </CardItem>

                    {/* Content */}
                    <div className="p-4 sm:p-6">
                      {/* Meta Info */}
                      <CardItem
                        translateZ={30}
                        className="flex items-center gap-2 mb-3 text-sm"
                      >
                        <span className="px-2 sm:px-3 py-1 bg-white/10 text-gray-300 rounded-full text-xs">
                          {post.category}
                        </span>
                        <span className="text-gray-500 text-xs">
                          {post.readTime}
                        </span>
                      </CardItem>

                      {/* Title */}
                      <CardItem
                        translateZ={40}
                        as="h3"
                        className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 hover:text-blue-400 transition-colors line-clamp-2"
                      >
                        {post.title}
                      </CardItem>

                      {/* Excerpt */}
                      <CardItem
                        translateZ={20}
                        as="p"
                        className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-3"
                      >
                        {post.excerpt}
                      </CardItem>

                      {/* Date */}
                      <CardItem
                        translateZ={10}
                        className="flex items-center justify-between pt-3 sm:pt-4 border-t border-white/10"
                      >
                        <span className="text-gray-500 text-xs sm:text-sm">
                          {post.date}
                        </span>
                        <span className="text-blue-400 group-hover:translate-x-2 transition-transform">
                          →
                        </span>
                      </CardItem>
                    </div>
                  </CardBody>
                </CardContainer>
              </Link>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="mt-12 sm:mt-16 md:mt-20 bg-white/5 rounded-2xl p-6 sm:p-8 md:p-10 border border-white/10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
              Never Miss an Update
            </h2>
            <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Subscribe to our newsletter for weekly AI tool reviews, guides,
              and industry insights.
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500 outline-none focus:border-blue-500 transition-colors text-sm sm:text-base"
              />
              <button className="px-6 py-3 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/40 transition-all font-semibold whitespace-nowrap text-sm sm:text-base">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
