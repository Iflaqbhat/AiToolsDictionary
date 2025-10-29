"use client";

import React from "react";

export default function TrustedBy() {
  const companies = [
    {
      name: "Google",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
      ),
      textColor: "#5F6368",
      font: "font-normal",
      fontFamily: "Product Sans, sans-serif",
    },
    {
      name: "Microsoft",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <rect x="1" y="1" width="10" height="10" fill="#F25022" />
          <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
          <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
          <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
        </svg>
      ),
      textColor: "#5E5E5E",
      font: "font-semibold",
      fontFamily: "Segoe UI, sans-serif",
    },
    {
      name: "Amazon",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M14.5 11.5c0 1.93-1.57 3.5-3.5 3.5s-3.5-1.57-3.5-3.5S9.07 8 11 8s3.5 1.57 3.5 3.5z"
            fill="#FF9900"
          />
          <path
            d="M20.47 18.82c-3.68 2.7-9 4.14-13.59 4.14-6.43 0-12.22-2.38-16.6-6.35-.34-.31-.04-.73.38-.49 4.74 2.76 10.6 4.42 16.65 4.42 4.08 0 8.58-.85 12.71-2.6.62-.27 1.14.41.54.88z"
            fill="#FF9900"
          />
        </svg>
      ),
      textColor: "#FF9900",
      font: "font-bold",
      fontFamily: "Amazon Ember, sans-serif",
    },
    {
      name: "Meta",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 13.5c-.83 1.24-2.08 2-3.5 2s-2.67-.76-3.5-2c-.83-1.24-1.5-3-1.5-5s.67-3.76 1.5-5c.83-1.24 2.08-2 3.5-2s2.67.76 3.5 2c.83 1.24 1.5 3 1.5 5s-.67 3.76-1.5 5z"
            fill="url(#metaGradient)"
          />
          <defs>
            <linearGradient
              id="metaGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#0081FB" />
              <stop offset="100%" stopColor="#0668E1" />
            </linearGradient>
          </defs>
        </svg>
      ),
      textColor: "#0081FB",
      font: "font-bold",
      fontFamily: "Optimistic Display, sans-serif",
    },
    {
      name: "Apple",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.09l-.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
            fill="#A6A6A6"
          />
        </svg>
      ),
      textColor: "#A6A6A6",
      font: "font-normal",
      fontFamily: "SF Pro Display, sans-serif",
    },
    {
      name: "Netflix",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M5.398 0v.006c3.028 8.556 5.37 15.175 8.348 23.596 2.344.058 4.85.398 4.854.398-2.8-7.924-5.923-16.747-8.487-24zm8.489 0v9.63L18.6 22.951c-.043-7.86-.004-15.913.002-22.95zM5.398 1.05V24c1.873-.225 2.81-.312 4.715-.398v-9.22z"
            fill="#E50914"
          />
        </svg>
      ),
      textColor: "#E50914",
      font: "font-bold",
      fontFamily: "Netflix Sans, sans-serif",
    },
    {
      name: "Tesla",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 5.362L2.003 8.405l.135 1.352s7.615-.132 9.865-.142c2.246.015 9.865.142 9.865.142l.132-1.352L12 5.362zm0 2.784c-.068 0-2.113.07-2.113.07v6.573l2.113.105 2.109-.105V8.216S12.072 8.146 12 8.146z"
            fill="#E82127"
          />
        </svg>
      ),
      textColor: "#CC0000",
      font: "font-bold",
      fontFamily: "Gotham, sans-serif",
    },
    {
      name: "Spotify",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"
            fill="#1DB954"
          />
        </svg>
      ),
      textColor: "#1DB954",
      font: "font-bold",
      fontFamily: "Circular, sans-serif",
    },
    {
      name: "Adobe",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M13.966 22.624l-1.69-4.281H8.122l3.892-9.144 5.662 13.425zM8.884 1.376H0v21.248zm15.116 0h-8.884L24 22.624z"
            fill="#FF0000"
          />
        </svg>
      ),
      textColor: "#FF0000",
      font: "font-bold",
      fontFamily: "Adobe Clean, sans-serif",
    },
    {
      name: "Slack",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z"
            fill="#E01E5A"
          />
          <path
            d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z"
            fill="#36C5F0"
          />
          <path
            d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z"
            fill="#2EB67D"
          />
          <path
            d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"
            fill="#ECB22E"
          />
        </svg>
      ),
      textColor: "#36164C",
      font: "font-bold",
      fontFamily: "Slack Lato, sans-serif",
    },
    {
      name: "Salesforce",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M10.006 5.412a3.395 3.395 0 0 1 5.082-2.855 5.555 5.555 0 0 1 8.395 5.64 4.47 4.47 0 0 1 .5 8.382 3.395 3.395 0 0 1-5.082 2.855 5.555 5.555 0 0 1-8.395-5.64 4.47 4.47 0 0 1-.5-8.382z"
            fill="#00A1E0"
          />
        </svg>
      ),
      textColor: "#00A1E0",
      font: "font-bold",
      fontFamily: "Salesforce Sans, sans-serif",
    },
    {
      name: "IBM",
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path
            d="M0 9.875h2.812v4.25H0zm4.031 0h7.938v4.25H4.03zm9.156 0H24v4.25H13.19zM0 6.656h2.812v2h0zm4.031 0h2.063v2H4.03zm3.282 0h1.812v2H7.31zm2.406 0h2.063v2H9.72zm3.282 0h1.812v2h-1.812zm2.406 0H24v2H15.41zm-11.378 9.5h2.063v2H4.03zm3.282 0h1.812v2H7.31zm2.406 0h2.063v2H9.72zm3.282 0h1.812v2h-1.812z"
            fill="#0F62FE"
          />
        </svg>
      ),
      textColor: "#0F62FE",
      font: "font-bold",
      fontFamily: "IBM Plex Sans, sans-serif",
    },
  ];

  return (
    <section className="max-w-full mx-auto px-4 sm:px-6 py-10 sm:py-12 border-b border-white/5 overflow-hidden relative">
      <div className="text-center mb-8 sm:mb-10">
        <p className="text-gray-400 text-sm sm:text-base mb-2 uppercase tracking-wider">
          Trusted by teams from
        </p>
      </div>

      {/* Infinite Scrolling Container */}
      <div className="relative">
        <div className="flex animate-scroll gap-4 sm:gap-6 md:gap-8 items-center">
          {/* First set of companies */}
          {companies.map((company, index) => (
            <div
              key={`first-${index}`}
              className="shrink-0 flex items-center gap-3 sm:gap-4 bg-white/5 px-5 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/8 transition-all duration-300 group cursor-pointer"
            >
              <div className="shrink-0 scale-90 sm:scale-100">
                {company.icon}
              </div>
              <span
                className={`text-lg sm:text-xl md:text-2xl ${company.font} group-hover:scale-105 transition-transform whitespace-nowrap`}
                style={{ color: company.textColor }}
              >
                {company.name}
              </span>
            </div>
          ))}

          {/* Duplicate set for infinite loop */}
          {companies.map((company, index) => (
            <div
              key={`second-${index}`}
              className="shrink-0 flex items-center gap-3 sm:gap-4 bg-white/5 px-5 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 rounded-xl border border-white/10 hover:border-white/20 hover:bg-white/8 transition-all duration-300 group cursor-pointer"
            >
              <div className="shrink-0 scale-90 sm:scale-100">
                {company.icon}
              </div>
              <span
                className={`text-lg sm:text-xl md:text-2xl ${company.font} group-hover:scale-105 transition-transform whitespace-nowrap`}
                style={{ color: company.textColor }}
              >
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Gradient Overlays for smooth edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-24 md:w-32 bg-linear-to-r from-black to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-24 md:w-32 bg-linear-to-l from-black to-transparent pointer-events-none z-10" />
    </section>
  );
}
