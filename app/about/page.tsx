import React from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";

export default function AboutPage() {
  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4">
              About <span className="text-yellow-400">Us</span>
            </h1>
            <p className="text-lg text-gray-400">
              Your trusted guide to the AI ecosystem
            </p>
          </div>

          {/* Mission Section */}
          <div className="bg-white/6 rounded-2xl p-8 mb-8 border border-white/10">
            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              AI Tools Dictionary was created to solve a simple problem: there
              are thousands of AI tools out there, but finding the right one for
              your needs is overwhelming.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              We curate, organize, and present the best AI tools in an
              easy-to-navigate format, helping you discover, compare, and choose
              the perfect AI solution for any task.
            </p>
          </div>

          {/* What We Do */}
          <div className="bg-white/6 rounded-2xl p-8 mb-8 border border-white/10">
            <h2 className="text-3xl font-bold text-yellow-400 mb-6">
              What We Do
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-4xl">🔍</div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Discover
                  </h3>
                  <p className="text-gray-300">
                    We continuously research and add new AI tools to our
                    database, ensuring you have access to the latest
                    innovations.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl">⚖️</div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Compare
                  </h3>
                  <p className="text-gray-300">
                    Our detailed comparisons, ratings, and reviews help you make
                    informed decisions about which tools to use.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl">🎯</div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Organize
                  </h3>
                  <p className="text-gray-300">
                    Tools are categorized and tagged for easy filtering, so you
                    can quickly find exactly what you need.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl">🚀</div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Stay Updated
                  </h3>
                  <p className="text-gray-300">
                    The AI landscape changes fast. We keep our directory updated
                    with the latest tools and trends.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="bg-white/6 rounded-2xl p-8 mb-8 border border-white/10">
            <h2 className="text-3xl font-bold text-yellow-400 mb-6">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  🎯 Quality Over Quantity
                </h3>
                <p className="text-gray-300">
                  We prioritize curating high-quality tools over listing
                  everything.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  🔒 Transparency
                </h3>
                <p className="text-gray-300">
                  Honest reviews and clear information, always.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  👥 Community-Driven
                </h3>
                <p className="text-gray-300">
                  We listen to user feedback and continuously improve.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  ⚡ Simplicity
                </h3>
                <p className="text-gray-300">
                  No clutter, no complexity—just the information you need.
                </p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="bg-white/6 rounded-2xl p-8 mb-8 border border-white/10">
            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              Our Team
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              We&apos;re a passionate team of AI enthusiasts, developers, and
              researchers dedicated to making AI tools accessible to everyone.
              From beginners exploring AI for the first time to seasoned
              professionals looking for the latest innovations, we&apos;re here
              to help.
            </p>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <h2 className="text-3xl font-bold mb-6">Ready to explore?</h2>
            <a
              href="/tools"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold shadow-lg shadow-blue-500/30"
            >
              Browse All Tools
              <span className="text-xl">→</span>
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
