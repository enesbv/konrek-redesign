"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex flex-col items-start select-none">
              {/* Stylized ribbon-like Konrek SVG Logo */}
              <svg
                width="130"
                height="60"
                viewBox="0 0 160 75"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transform group-hover:scale-[1.02] transition-transform duration-200"
              >
                {/* Ribbon Path */}
                <path
                  d="M10 20 L25 10 L45 25 L35 35 Z"
                  fill="url(#ribbon-gradient-1)"
                />
                <path
                  d="M25 10 L55 10 L65 25 L45 25 Z"
                  fill="url(#ribbon-gradient-2)"
                />
                <path
                  d="M45 25 L65 25 L50 42 L30 42 Z"
                  fill="url(#ribbon-gradient-3)"
                />
                <path
                  d="M50 42 L65 25 L85 30 L65 42 Z"
                  fill="url(#ribbon-gradient-4)"
                />
                
                {/* Wordmark "Konrek" */}
                <text
                  x="20"
                  y="70"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  fontWeight="800"
                  fontSize="26"
                  fill="#0B1354"
                  letterSpacing="-0.5"
                >
                  Kon
                  <tspan fill="#1D4ED8">rek</tspan>
                </text>

                {/* Gradients */}
                <defs>
                  <linearGradient id="ribbon-gradient-1" x1="10" y1="20" x2="45" y2="25" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                  <linearGradient id="ribbon-gradient-2" x1="25" y1="10" x2="65" y2="25" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#EC4899" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                  <linearGradient id="ribbon-gradient-3" x1="45" y1="25" x2="30" y2="42" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#EF4444" />
                  </linearGradient>
                  <linearGradient id="ribbon-gradient-4" x1="50" y1="42" x2="85" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#EF4444" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
