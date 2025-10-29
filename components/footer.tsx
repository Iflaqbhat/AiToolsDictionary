import React from "react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              AI Tools <span className="text-yellow-400">Dictionary</span>
            </h3>
            <p className="text-gray-400 mb-6">
              Discover and compare the best AI tools for any task. Your ultimate guide to the AI ecosystem.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/6 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span className="text-xl">𝕏</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/6 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span className="text-xl">in</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/6 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span className="text-xl">G</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/6 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <span className="text-xl">ⓘ</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-400">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tools" className="text-gray-400 hover:text-blue-400 transition-colors">
                  All Tools
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-400">Popular Categories</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/categories/nlp" className="text-gray-400 hover:text-blue-400 transition-colors">
                  NLP & Chatbots
                </Link>
              </li>
              <li>
                <Link href="/categories/image" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Image Generation
                </Link>
              </li>
              <li>
                <Link href="/categories/code" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Code Assistance
                </Link>
              </li>
              <li>
                <Link href="/categories/video" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Video Editing
                </Link>
              </li>
              <li>
                <Link href="/categories/audio" className="text-gray-400 hover:text-blue-400 transition-colors">
                  Audio & Voice
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-yellow-400">Stay Updated</h4>
            <p className="text-gray-400 mb-4">
              Get the latest AI tools and updates delivered to your inbox.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 bg-white/6 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} AI Tools Dictionary. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
