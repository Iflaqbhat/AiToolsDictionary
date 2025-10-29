"use client";

import React from "react";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

export default function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14 md:py-16">
      <CardContainer className="w-full">
        <CardBody className="relative rounded-2xl p-6 sm:p-8 md:p-10 text-center overflow-hidden border border-white/10 bg-white/2">
          {/* Simple Subtle Background */}
          <div className="absolute inset-0 bg-linear-to-b from-blue-500/5 to-transparent"></div>

          {/* Content */}
          <div className="relative z-10">
            {/* Simple Badge */}
            <CardItem translateZ={50} className="mb-4 sm:mb-5">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-500/10 border border-blue-400/30 rounded-full">
                <span className="text-blue-400 text-xs font-semibold uppercase tracking-wide">
                  Limited Time Offer
                </span>
              </div>
            </CardItem>

            {/* Heading */}
            <CardItem translateZ={60} className="mb-3 sm:mb-4 px-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Stop Paying for Tools You Don&apos;t Need
              </h2>
            </CardItem>

            {/* Description */}
            <CardItem translateZ={40} className="mb-5 sm:mb-6 px-4">
              <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
                Join{" "}
                <span className="text-white font-semibold">
                  50,000+ businesses
                </span>{" "}
                who saved an average of{" "}
                <span className="text-blue-400 font-semibold">$247/month</span>{" "}
                by finding the right tools.
              </p>
            </CardItem>

            {/* CTA Buttons */}
            <CardItem translateZ={70} className="mb-4 sm:mb-5 px-4">
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <a
                  href="/tools"
                  className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/30"
                >
                  <span>Find My Perfect Tool</span>
                  <span>→</span>
                </a>
                <a
                  href="/categories"
                  className="w-full sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 bg-white/5 text-white border border-white/10 rounded-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 font-semibold text-sm"
                >
                  Browse Categories
                </a>
              </div>
            </CardItem>

            {/* Trust Badges */}
            <CardItem translateZ={30} className="mb-5 sm:mb-6">
              <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 text-xs px-4">
                <div className="flex items-center gap-1.5 text-green-400">
                  <span>✓</span>
                  <span>Free Forever</span>
                </div>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <div className="flex items-center gap-1.5 text-blue-400">
                  <span>✓</span>
                  <span>No Credit Card</span>
                </div>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <div className="flex items-center gap-1.5 text-purple-400">
                  <span>✓</span>
                  <span>Instant Access</span>
                </div>
              </div>
            </CardItem>

            {/* Stats */}
            <CardItem translateZ={50}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto">
                <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10 hover:border-blue-400/30 transition-all">
                  <div className="text-xl sm:text-2xl font-bold text-blue-400 mb-1">
                    $247
                  </div>
                  <div className="text-xs text-gray-500">
                    Avg. Savings/Month
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10 hover:border-blue-400/30 transition-all">
                  <div className="text-xl sm:text-2xl font-bold text-blue-400 mb-1">
                    2 Min
                  </div>
                  <div className="text-xs text-gray-500">Average Find Time</div>
                </div>

                <div className="bg-white/5 rounded-xl p-3 sm:p-4 border border-white/10 hover:border-blue-400/30 transition-all">
                  <div className="text-xl sm:text-2xl font-bold text-blue-400 mb-1">
                    98%
                  </div>
                  <div className="text-xs text-gray-500">Satisfaction Rate</div>
                </div>
              </div>
            </CardItem>
          </div>
        </CardBody>
      </CardContainer>
    </section>
  );
}
