import React from "react";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "AI Product Manager",
    company: "TechVision Inc.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    quote: "AI Tools Dictionary has become my go-to resource for discovering new AI solutions. The curated lists and clear comparisons save me hours of research every week!",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Software Engineer",
    company: "DevFlow Solutions",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    quote: "Finally, a place where I can find and compare AI tools without the marketing fluff. The search functionality is lightning fast and the tags are spot-on.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Content Creator",
    company: "Creative Studios",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    quote: "As someone who uses AI tools daily, this dictionary is invaluable. I've discovered so many tools I didn't know existed. The ratings and reviews are incredibly helpful!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold mb-4">
          What Our <span className="text-yellow-400">Community</span> Says
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Trusted by AI enthusiasts, developers, and creators worldwide
        </p>
      </div>

      {/* Infinite Scrolling Container */}
      <div className="relative">
        <div className="flex animate-scroll gap-8">
          {/* First set of testimonials */}
          {testimonials.map((testimonial, index) => (
            <div key={`first-${index}`} className="flex-shrink-0 w-[400px]">
              <CardContainer className="inter-var">
                <CardBody className="bg-white/6 relative group/card rounded-2xl p-8 border border-white/10 shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:border-white/20 transition-all duration-300 h-full">
                  {/* Rating Stars */}
                  <CardItem translateZ={50} className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-2xl">
                        ⭐
                      </span>
                    ))}
                  </CardItem>

                  {/* Quote */}
                  <CardItem translateZ={60} className="text-base text-gray-300 mb-8 leading-relaxed italic">
                    "{testimonial.quote}"
                  </CardItem>

                  {/* User Info */}
                  <CardItem translateZ={40} className="flex items-center gap-4 pt-6 border-t border-white/10">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-linear-to-br from-blue-500 to-purple-600 p-0.5">
                      <div className="w-full h-full rounded-full overflow-hidden bg-black">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Name and Role */}
                    <div>
                      <h4 className="text-white font-semibold text-lg">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        {testimonial.role}
                      </p>
                      <p className="text-yellow-400 text-sm font-medium">
                        {testimonial.company}
                      </p>
                    </div>
                  </CardItem>
                </CardBody>
              </CardContainer>
            </div>
          ))}

          {/* Duplicate set for infinite loop */}
          {testimonials.map((testimonial, index) => (
            <div key={`second-${index}`} className="flex-shrink-0 w-[400px]">
              <CardContainer className="inter-var">
                <CardBody className="bg-white/6 relative group/card rounded-2xl p-8 border border-white/10 shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:border-white/20 transition-all duration-300 h-full">
                  {/* Rating Stars */}
                  <CardItem translateZ={50} className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-2xl">
                        ⭐
                      </span>
                    ))}
                  </CardItem>

                  {/* Quote */}
                  <CardItem translateZ={60} className="text-base text-gray-300 mb-8 leading-relaxed italic">
                    "{testimonial.quote}"
                  </CardItem>

                  {/* User Info */}
                  <CardItem translateZ={40} className="flex items-center gap-4 pt-6 border-t border-white/10">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-linear-to-br from-blue-500 to-purple-600 p-0.5">
                      <div className="w-full h-full rounded-full overflow-hidden bg-black">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Name and Role */}
                    <div>
                      <h4 className="text-white font-semibold text-lg">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        {testimonial.role}
                      </p>
                      <p className="text-yellow-400 text-sm font-medium">
                        {testimonial.company}
                      </p>
                    </div>
                  </CardItem>
                </CardBody>
              </CardContainer>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-16 text-center">
        <p className="text-gray-400 mb-6 text-lg">
          Join thousands of users discovering the best AI tools
        </p>
        <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold shadow-lg shadow-blue-500/30">
          Start Exploring Now
        </button>
      </div>
    </section>
  );
}
