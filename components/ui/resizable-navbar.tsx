"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ResizableNavbar() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navItems = [
    { name: "Tools", link: "/tools" },
    { name: "Categories", link: "/categories" },
    { name: "Pricing", link: "/pricing" },
    { name: "About", link: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-lg font-bold text-white">
            AI Tools
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.link}
                className="text-gray-500 hover:text-white transition-colors text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Auth Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => setIsLoggedIn(!isLoggedIn)}
              className="px-5 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              {isLoggedIn ? "Sign Out" : "Sign In"}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-white/10">
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="block text-gray-500 hover:text-white text-sm"
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <button
              onClick={() => {
                setIsLoggedIn(!isLoggedIn);
                setOpen(false);
              }}
              className="w-full px-5 py-2 bg-white text-black rounded-full text-sm font-medium"
            >
              {isLoggedIn ? "Sign Out" : "Sign In"}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
