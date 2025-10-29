"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ResizableNavbar() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Tools", link: "/tools" },
    { name: "Categories", link: "/categories" },
    { name: "Pricing", link: "/pricing" },
    { name: "Blog", link: "/blog" },
    { name: "About", link: "/about" },
  ];

  const isActive = (link: string) => {
    if (link === "/") return pathname === "/";
    return pathname.startsWith(link);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/95 backdrop-blur-xl border-b border-white/20 shadow-lg shadow-blue-500/10"
          : "bg-black/60 backdrop-blur-md border-b border-white/5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="text-2xl">🤖</div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                AI Tools
              </span>
              <span className="text-[10px] text-gray-400 -mt-1">
                Dictionary
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.link}
                className={`relative px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium group ${
                  isActive(item.link)
                    ? "text-white bg-blue-600 shadow-lg shadow-blue-500/30"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.name}
                {!isActive(item.link) && (
                  <span className="absolute inset-0 rounded-lg bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors" />
                )}
              </Link>
            ))}
          </div>

          {/* Auth & Search Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all">
              <span className="text-xl">🔍</span>
            </button>
            <button
              onClick={() => setIsLoggedIn(!isLoggedIn)}
              className="px-6 py-2 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/40 transition-all text-sm font-semibold"
            >
              {isLoggedIn ? "Dashboard" : "Sign In"}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white text-2xl p-2 hover:bg-white/5 rounded-lg transition-all"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 animate-slideDown">
          <div className="px-6 py-6 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className={`block px-4 py-3 rounded-lg transition-all text-sm font-medium ${
                  isActive(item.link)
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-white/10 space-y-2">
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all text-sm">
                <span className="text-lg">🔍</span>
                <span>Search Tools</span>
              </button>
              <button
                onClick={() => {
                  setIsLoggedIn(!isLoggedIn);
                  setOpen(false);
                }}
                className="w-full px-6 py-3 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-lg shadow-lg shadow-blue-500/30 text-sm font-semibold"
              >
                {isLoggedIn ? "Dashboard" : "Sign In"}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
