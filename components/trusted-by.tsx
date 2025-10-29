import React from "react";

export default function TrustedBy() {
  const companies = [
    { name: "Google", color: "from-blue-500 to-green-500" },
    { name: "Microsoft", color: "from-blue-600 to-cyan-500" },
    { name: "Amazon", color: "from-orange-500 to-yellow-500" },
    { name: "Meta", color: "from-blue-500 to-purple-500" },
    { name: "Apple", color: "from-gray-400 to-gray-600" },
    { name: "Netflix", color: "from-red-600 to-red-500" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 border-b border-white/5">
      <div className="text-center">
        <p className="text-gray-500 text-sm mb-8 uppercase tracking-wider">
          Trusted by teams from
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center group cursor-pointer"
            >
              <div className={`text-2xl font-bold bg-linear-to-r ${company.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform`}>
                {company.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
