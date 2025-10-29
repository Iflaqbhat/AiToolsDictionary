import React from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import Link from "next/link";

const blogPosts = [
  {
    title: "Top 10 AI Tools for Developers in 2025",
    excerpt: "Discover the must-have AI tools that are revolutionizing software development this year.",
    category: "Development",
    date: "Oct 28, 2025",
    readTime: "5 min read",
    image: "💻",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "How AI Image Generators Are Changing Creative Work",
    excerpt: "Exploring the impact of AI art tools on designers, artists, and content creators.",
    category: "Design",
    date: "Oct 25, 2025",
    readTime: "7 min read",
    image: "🎨",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "ChatGPT vs Claude vs Gemini: Which AI Assistant Wins?",
    excerpt: "A comprehensive comparison of the leading conversational AI models.",
    category: "AI Comparison",
    date: "Oct 22, 2025",
    readTime: "10 min read",
    image: "🤖",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Getting Started with AI Video Editing Tools",
    excerpt: "A beginner's guide to using AI for video creation and editing.",
    category: "Video",
    date: "Oct 20, 2025",
    readTime: "6 min read",
    image: "🎬",
    color: "from-red-500 to-orange-500",
  },
  {
    title: "The Rise of AI Voice Cloning: Opportunities and Ethics",
    excerpt: "Examining the capabilities and ethical considerations of voice synthesis technology.",
    category: "Audio",
    date: "Oct 18, 2025",
    readTime: "8 min read",
    image: "🎙️",
    color: "from-yellow-500 to-amber-500",
  },
  {
    title: "How to Choose the Right AI Writing Assistant",
    excerpt: "Compare features, pricing, and use cases for popular AI writing tools.",
    category: "Writing",
    date: "Oct 15, 2025",
    readTime: "5 min read",
    image: "✍️",
    color: "from-indigo-500 to-blue-500",
  },
];

export default function BlogPage() {
  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4">
              Our <span className="text-yellow-400">Blog</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Insights, guides, and comparisons to help you make the most of AI tools.
            </p>
          </div>

          {/* Featured Post */}
          <div className="mb-16 bg-white/6 rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
            <div className="p-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-1 bg-yellow-400 text-black rounded-full text-sm font-semibold">
                  Featured
                </span>
                <span className="text-gray-400">Oct 28, 2025</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-400">12 min read</span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-4 hover:text-yellow-400 transition-colors cursor-pointer">
                The Complete Guide to AI Tools in 2025
              </h2>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Everything you need to know about choosing, using, and integrating AI tools into your workflow. 
                From beginners to experts, this comprehensive guide covers it all.
              </p>
              <Link href="/blog/complete-guide-ai-tools-2025">
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Read Full Article →
                </button>
              </Link>
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Link href={`/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`} key={index}>
                <div className="group bg-white/6 rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-purple-500/20 h-full">
                  {/* Image/Icon Header */}
                  <div className={`h-48 bg-linear-to-br ${post.color} flex items-center justify-center text-8xl`}>
                    {post.image}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta Info */}
                    <div className="flex items-center gap-2 mb-3 text-sm">
                      <span className="px-3 py-1 bg-white/10 text-gray-300 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-gray-500">{post.readTime}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-400 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Date */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-gray-500 text-sm">{post.date}</span>
                      <span className="text-blue-400 group-hover:translate-x-2 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="mt-20 bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Never Miss an Update
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for weekly AI tool reviews, guides, and industry insights.
            </p>
            <div className="flex max-w-md mx-auto gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-black outline-none"
              />
              <button className="px-6 py-3 bg-yellow-400 text-black rounded-lg hover:bg-yellow-300 transition-colors font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
