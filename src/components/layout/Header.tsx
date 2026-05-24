"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Box,
  Award,
  UserCheck,
  Megaphone,
  PhoneCall,
  Search,
  Menu,
  X,
  ChevronRight
} from "lucide-react";

interface NavItem {
  label: string;
  sublabel: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  {
    label: "KURUMSAL",
    sublabel: "Hakkımızda",
    href: "/kurumsal",
    icon: Building2,
  },
  {
    label: "ÜRÜNLER",
    sublabel: "Portföy",
    href: "/urunler",
    icon: Box,
  },
  {
    label: "REFERANSLAR",
    sublabel: "Başarılarımız",
    href: "/referanslar",
    icon: Award,
  },
  {
    label: "KARİYER",
    sublabel: "İş Olanakları",
    href: "/kariyer",
    icon: UserCheck,
  },
  {
    label: "HABERLER",
    sublabel: "Duyurular",
    href: "/haberler",
    icon: Megaphone,
  },
  {
    label: "İLETİŞİM",
    sublabel: "Bize Ulaşın",
    href: "/iletisim",
    icon: PhoneCall,
  },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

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
                width="140"
                height="50"
                viewBox="0 0 160 55"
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
                  y="48"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  fontWeight="800"
                  fontSize="28"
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

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 group/nav py-2 text-left focus:outline-none"
                >
                  <div className={`p-1.5 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "bg-slate-100/60 text-slate-500 group-hover/nav:bg-blue-50 group-hover/nav:text-blue-600"
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className={`text-[12px] font-extrabold tracking-wider transition-colors ${
                      isActive ? "text-blue-900" : "text-slate-800 group-hover/nav:text-blue-900"
                    }`}>
                      {item.label}
                    </div>
                    <div className="text-[10px] text-slate-400 font-medium group-hover/nav:text-slate-500">
                      {item.sublabel}
                    </div>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Actions & Buttons */}
          <div className="flex items-center gap-3">
            {/* Search Toggle */}
            <div className="relative">
              {searchOpen && (
                <div className="absolute right-12 top-1/2 -translate-y-1/2 w-64 md:w-80 bg-white shadow-lg border border-slate-200 rounded-full px-4 py-1.5 flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-200">
                  <input
                    type="text"
                    placeholder="Sitede ara..."
                    className="w-full text-sm text-slate-800 bg-transparent border-none outline-none focus:ring-0"
                    autoFocus
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 bg-white border border-slate-200/80 rounded-full text-slate-600 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2.5 bg-white border border-slate-200/80 rounded-full text-slate-600 hover:text-blue-600 hover:border-blue-200 shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label="Menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Additional Contact CTA button on desktop */}
            <Link
              href="/iletisim"
              className="hidden lg:inline-flex items-center justify-center p-2.5 bg-slate-900 border border-slate-800 rounded-full text-white hover:bg-blue-600 hover:border-blue-500 shadow-md transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <Menu className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer content */}
          <div className="fixed top-0 right-0 bottom-0 w-80 max-w-sm bg-white shadow-xl flex flex-col p-6 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-bold text-slate-900">MENÜ</span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile links */}
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 ${
                      isActive
                        ? "bg-blue-50/55 border-blue-100 text-blue-700"
                        : "bg-slate-50/50 border-slate-100 text-slate-700 hover:bg-slate-50 hover:text-blue-700 hover:border-blue-100"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        isActive ? "bg-white text-blue-600 shadow-sm" : "bg-white text-slate-500 shadow-xs"
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <div className="text-[13px] font-bold tracking-wide">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {item.sublabel}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 opacity-40" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto pt-6 border-t border-slate-100">
              <Link
                href="/iletisim"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md transition-colors duration-200"
              >
                <PhoneCall className="w-4 h-4" />
                Bize Ulaşın
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
