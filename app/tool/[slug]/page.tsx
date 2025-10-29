"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import { ALL_TOOLS } from "@/lib/tools-data";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

export default function ToolDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  // Find the tool by converting slug back to name
  const tool = ALL_TOOLS.find(
    (t) => t.name.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!tool) {
    return (
      <>
        <ResizableNavbar />
        <main className="pt-20 min-h-screen">
          <div className="max-w-4xl mx-auto px-6 py-16 text-center">
            <div className="text-6xl mb-6">😢</div>
            <h1 className="text-4xl font-bold mb-4">Tool Not Found</h1>
            <p className="text-gray-500 mb-8">
              The tool you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              ← Back to All Tools
            </Link>
          </div>
        </main>
      </>
    );
  }

  // Get related tools from the same category
  const relatedTools = ALL_TOOLS.filter(
    (t) => t.category === tool.category && t.name !== tool.name
  ).slice(0, 3);

  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-white transition-colors">
              Tools
            </Link>
            <span>/</span>
            <span className="text-white">{tool.name}</span>
          </div>

          {/* Main Tool Card */}
          <CardContainer className="mb-12">
            <CardBody className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Left: Tool Info */}
                <div>
                  <CardItem translateZ={50} className="text-7xl mb-6">
                    {tool.avatar}
                  </CardItem>

                  <CardItem translateZ={60}>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                      {tool.name}
                    </h1>
                  </CardItem>

                  <CardItem translateZ={40} className="mb-6">
                    <p className="text-xl text-gray-400 leading-relaxed">
                      {tool.desc}
                    </p>
                  </CardItem>

                  <CardItem
                    translateZ={30}
                    className="flex items-center gap-4 mb-8"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-blue-400 text-2xl">★</span>
                      <span className="text-2xl font-bold text-white">
                        {tool.rating}
                      </span>
                      <span className="text-gray-500">/ 5.0</span>
                    </div>
                    <div className="h-6 w-px bg-white/10"></div>
                    <div className="px-4 py-1 bg-blue-600/20 border border-blue-500/50 rounded-full">
                      <span className="text-blue-400 text-sm font-medium capitalize">
                        {tool.category.replace(/-/g, " ")}
                      </span>
                    </div>
                  </CardItem>

                  <CardItem translateZ={50} className="flex gap-3">
                    {tool.website ? (
                      <a
                        href={tool.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50 transition-all text-center"
                      >
                        Visit Website →
                      </a>
                    ) : (
                      <button
                        disabled
                        className="flex-1 px-6 py-4 bg-gray-600 text-gray-400 rounded-xl font-semibold cursor-not-allowed"
                      >
                        Website Coming Soon
                      </button>
                    )}
                    <button className="px-6 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-semibold hover:bg-white/10 transition-all">
                      ❤️ Save
                    </button>
                  </CardItem>
                </div>

                {/* Right: Features & Tags */}
                <div>
                  <CardItem translateZ={40} className="mb-8">
                    <h3 className="text-xl font-bold mb-4">Key Features</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-green-400 text-xl">✓</span>
                        <div>
                          <div className="font-medium text-white">
                            Powerful AI Technology
                          </div>
                          <div className="text-sm text-gray-500">
                            State-of-the-art algorithms
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-green-400 text-xl">✓</span>
                        <div>
                          <div className="font-medium text-white">
                            Easy Integration
                          </div>
                          <div className="text-sm text-gray-500">
                            Simple API and SDKs
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-green-400 text-xl">✓</span>
                        <div>
                          <div className="font-medium text-white">
                            Fast Performance
                          </div>
                          <div className="text-sm text-gray-500">
                            Optimized for speed
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                        <span className="text-green-400 text-xl">✓</span>
                        <div>
                          <div className="font-medium text-white">
                            24/7 Support
                          </div>
                          <div className="text-sm text-gray-500">
                            Always here to help
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardItem>

                  <CardItem translateZ={30}>
                    <h3 className="text-xl font-bold mb-4">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {tool.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 bg-white/5 text-gray-300 rounded-lg text-sm border border-white/10 hover:bg-white/10 hover:border-blue-500/50 transition-all cursor-pointer"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardItem>
                </div>
              </div>
            </CardBody>
          </CardContainer>

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold mb-8">Related Tools</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedTools.map((relatedTool, index) => (
                  <CardContainer key={index} className="w-full">
                    <CardBody className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group">
                      <CardItem
                        translateZ={50}
                        className="flex items-start justify-between mb-4"
                      >
                        <div className="text-4xl">{relatedTool.avatar}</div>
                        <div className="flex items-center gap-1 text-sm">
                          <span className="text-white font-medium">
                            {relatedTool.rating}
                          </span>
                          <span className="text-blue-400">★</span>
                        </div>
                      </CardItem>

                      <CardItem translateZ={60} className="mb-2">
                        <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {relatedTool.name}
                        </h3>
                      </CardItem>

                      <CardItem translateZ={40} className="mb-4">
                        <p className="text-sm text-gray-500 leading-relaxed">
                          {relatedTool.desc}
                        </p>
                      </CardItem>

                      <CardItem translateZ={50}>
                        <Link
                          href={`/tool/${relatedTool.name
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                          className="block w-full"
                        >
                          <button className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                            View Tool
                          </button>
                        </Link>
                      </CardItem>
                    </CardBody>
                  </CardContainer>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
