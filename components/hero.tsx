import React from "react";

type HeroProps = {
  query: string;
  onQueryChange: (v: string) => void;
  onSearch?: () => void;
  tags?: string[];
  selectedTag?: string | null;
  onTagClick?: (tag: string) => void;
};

export default function Hero({
  query,
  onQueryChange,
  onSearch,
  tags = [],
  selectedTag = null,
  onTagClick,
}: HeroProps) {
  return (
    <section className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: title, description, search */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full mb-6">
                <span className="text-yellow-400 text-sm font-semibold">
                  🔥 50,000+ users trust us
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
                Stop Wasting Time
                <br />
                Finding <span className="text-yellow-400">AI Tools</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-xl leading-relaxed">
                Save hours of research. Get instant access to{" "}
                <span className="text-white font-semibold">
                  500+ vetted AI tools
                </span>{" "}
                with real reviews, pricing comparisons, and use cases.{" "}
                <span className="text-yellow-400 font-semibold">
                  Find your perfect tool in under 2 minutes.
                </span>
              </p>
            </div>

            <div className="mt-6">
              <div className="flex w-full max-w-2xl items-center gap-3 bg-white/6 rounded-xl p-2 shadow-lg">
                <div className="px-3 text-gray-400">�</div>
                <input
                  id="search"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && onSearch && onSearch()}
                  placeholder="Search AI tools, e.g. summarization, image generation..."
                  className="flex-1 bg-transparent outline-none px-3 py-3 text-white placeholder-gray-400 text-base"
                />
                <button
                  onClick={() => onSearch && onSearch()}
                  className="ml-2 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  Search
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                {tags.map((t) => {
                  const active = selectedTag === t;
                  return (
                    <button
                      key={t}
                      onClick={() => onTagClick && onTagClick(t)}
                      className={`px-3 py-1 text-sm rounded-full transition-all duration-150 ${
                        active
                          ? "bg-indigo-500 text-white shadow"
                          : "bg-white/6 text-gray-200 hover:bg-white/10"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/6 rounded-2xl p-6 border border-white/10 hover:border-yellow-400/50 transition-all group cursor-pointer">
              <div className="text-5xl mb-3">�</div>
              <div className="text-4xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform">
                $0
              </div>
              <div className="text-gray-400">100% Free Access</div>
              <div className="text-xs text-yellow-400/70 mt-1">
                No credit card needed
              </div>
            </div>
            <div className="bg-white/6 rounded-2xl p-6 border border-white/10 hover:border-blue-400/50 transition-all group cursor-pointer">
              <div className="text-5xl mb-3">⚡</div>
              <div className="text-4xl font-bold text-blue-400 mb-2 group-hover:scale-110 transition-transform">
                &lt;2min
              </div>
              <div className="text-gray-400">Average Find Time</div>
              <div className="text-xs text-blue-400/70 mt-1">
                vs 2 hours of research
              </div>
            </div>
            <div className="bg-white/6 rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-all group cursor-pointer">
              <div className="text-5xl mb-3">🎯</div>
              <div className="text-4xl font-bold text-purple-400 mb-2 group-hover:scale-110 transition-transform">
                98%
              </div>
              <div className="text-gray-400">Satisfaction Rate</div>
              <div className="text-xs text-purple-400/70 mt-1">
                Based on user surveys
              </div>
            </div>
            <div className="bg-white/6 rounded-2xl p-6 border border-white/10 hover:border-green-400/50 transition-all group cursor-pointer">
              <div className="text-5xl mb-3">🔄</div>
              <div className="text-4xl font-bold text-green-400 mb-2 group-hover:scale-110 transition-transform">
                Daily
              </div>
              <div className="text-gray-400">Updates</div>
              <div className="text-xs text-green-400/70 mt-1">
                Fresh tools added
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
