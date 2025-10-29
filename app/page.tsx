"use client";

import React, { useMemo, useState } from "react";
import ResizableNavbar from "@/components/ui/resizable-navbar";
import Hero from "@/components/hero-clean";
import TrustedBy from "@/components/trusted-by";
import HowItWorks from "@/components/how-it-works";
import PricingSection from "@/components/pricing-section";
import Testimonials from "@/components/testimonials";
import CTASection from "@/components/cta-section";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

const TOOL_DATA = [
  { name: "ScribeAI", desc: "Automatic meeting summarization", tags: ["Speech", "Summarization"], avatar: "Ìæ§", rating: 4.7 },
  { name: "ImageForge", desc: "High-fidelity image generation", tags: ["Images", "Diffusion"], avatar: "Ì∂ºÔ∏è", rating: 4.9 },
  { name: "Embedly", desc: "Fast vector embeddings", tags: ["Embeddings", "Search"], avatar: "Ì¥ç", rating: 4.6 },
  { name: "CodeWhisper", desc: "AI-assisted code completion", tags: ["Code", "Assist"], avatar: "Ì≤ª", rating: 4.8 },
  { name: "ChatGenius", desc: "Advanced conversational AI assistant", tags: ["Chat", "NLP"], avatar: "Ì¥ñ", rating: 4.9 },
  { name: "VideoMagic", desc: "AI-powered video editing and generation", tags: ["Video", "Creative"], avatar: "Ìæ¨", rating: 4.7 },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const availableTags = useMemo(() => {
    const t = new Set<string>();
    TOOL_DATA.forEach((tool) => tool.tags.forEach((tag) => t.add(tag)));
    return Array.from(t);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOL_DATA.filter((tool) => {
      if (selectedTag && !tool.tags.includes(selectedTag)) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.desc.toLowerCase().includes(q) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [query, selectedTag]);

  const topTools = useMemo(() => filtered.slice(0, 6), [filtered]);

  return (
    <>
      <ResizableNavbar />
      <main className="pt-20">
        <Hero
          query={query}
          onQueryChange={setQuery}
          tags={availableTags}
          selectedTag={selectedTag || ""}
          onTagClick={(t) => setSelectedTag((s) => (s === t ? null : t))}
        />
        <TrustedBy />
        <HowItWorks />

        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Featured Tools</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Handpicked tools trusted by thousands of users</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topTools.map((tool, index) => (
              <CardContainer key={index} className="w-full">
                <CardBody className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group">
                  <CardItem translateZ={50} className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{tool.avatar}</div>
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-white font-medium">{tool.rating}</span>
                      <span className="text-blue-400">‚òÖ</span>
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
                      <span key={i} className="px-2.5 py-1 bg-white/5 text-gray-400 rounded-md text-xs border border-white/10">{tag}</span>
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

          <div className="mt-16 text-center">
            <a href="/tools" className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/50 transition-all">
              View All 200+ Tools ‚Üí
            </a>
            <p className="text-gray-600 text-sm mt-4">Browse our complete collection</p>
          </div>
        </section>

        <PricingSection />
        <Testimonials />
        <CTASection />
      </main>
    </>
  );
}
