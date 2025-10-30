"use client";

import React from "react";
import Link from "next/link";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import Hero from "@/components/hero-clean";
import TrustedBy from "@/components/trusted-by";
import HowItWorks from "@/components/how-it-works";
import PricingSection from "@/components/pricing-section";
import Testimonials from "@/components/testimonials";
import CTASection from "@/components/cta-section";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { ALL_TOOLS } from "@/lib/tools-data";

export default function HomePage() {
  // Get top 6 featured tools from different categories
  const topTools = ALL_TOOLS.slice(0, 6);
  
  return (
    <>
      <ResizableNavbar />
      <main className="pt-20 bg-black">
        <Hero />
        <TrustedBy />

        {/* Featured Tools Section - Simplified */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-400/30 rounded-full mb-3 sm:mb-4">
              <span className="text-blue-400 text-xs font-semibold uppercase">
                Featured
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 text-white">
              Top AI Tools
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 max-w-xl mx-auto px-4">
              Popular tools trusted by thousands of users
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {topTools.map((tool, index) => (
              <CardContainer key={index} className="w-full">
                <CardBody className="relative bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group">
                  <CardItem
                    translateZ={50}
                    className="flex items-start justify-between mb-3"
                  >
                    <div className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform">
                      {tool.avatar}
                    </div>
                    <div className="flex items-center gap-1 px-2 py-0.5 bg-blue-500/10 border border-blue-400/30 rounded-full">
                      <span className="text-white font-semibold text-xs">
                        {tool.rating}
                      </span>
                      <span className="text-blue-400 text-xs">★</span>
                    </div>
                  </CardItem>

                  <CardItem translateZ={60} className="mb-2">
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                      {tool.name}
                    </h3>
                  </CardItem>

                  <CardItem translateZ={40} className="mb-3">
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {tool.desc}
                    </p>
                  </CardItem>

                  <CardItem
                    translateZ={30}
                    className="flex flex-wrap gap-1.5 mb-3"
                  >
                    {tool.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-white/5 text-gray-400 rounded-md text-xs border border-white/10"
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
                      <button className="w-full px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-xs sm:text-sm hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                        View Tool →
                      </button>
                    </Link>
                  </CardItem>
                </CardBody>
              </CardContainer>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 text-center">
            <a
              href="/tools"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-blue-600 text-white rounded-lg font-semibold text-sm sm:text-base hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all"
            >
              <span>View All 200+ Tools</span>
              <span>→</span>
            </a>
          </div>
        </section>

        <HowItWorks />
        <PricingSection />
        <Testimonials />
        <CTASection />
      </main>
    </>
  );
}
