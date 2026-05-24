"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Plus, Heart, Users, ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-slate-100 flex flex-col justify-between overflow-x-hidden pt-24">
      {/* Background Scenic Image with Clouds, Balloons, Rainbow */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_background.png"
          alt="Konrek Scenic Background"
          fill
          priority
          className="object-cover object-bottom"
        />
        {/* Soft overlay to ensure overall premium color tone */}
        <div className="absolute inset-0 bg-sky-900/5 mix-blend-multiply" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex flex-col justify-between pt-8 pb-12">
        
        {/* Hero Section Typography */}
        <div className="max-w-2xl text-left mt-8 mb-12 lg:mt-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0B1354] tracking-tight leading-tight">
            Hayalinizi gerçeğe <br />
            <div className="inline-block relative">
              <span className="text-blue-700">dönüştürüyoruz</span>
              {/* Floating Thought Bubble Cartoon Graphic */}
              <div className="absolute left-[calc(100%+0.8rem)] bottom-[30%] hidden md:block select-none pointer-events-none animate-bounce" style={{ animationDuration: '4s' }}>
                <svg width="55" height="40" viewBox="0 0 60 45" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
                  {/* Thought bubble cloud */}
                  <path d="M22 18 C20 18, 18 20, 18 22 C18 23.5, 19 24.8, 20.2 25.4 C19.5 26.5, 19 27.8, 19 29 C19 32.3, 21.7 35, 25 35 L48 35 C52.4 35, 56 31.4, 56 27 C56 22.6, 52.4 19, 48 19 C47.7 19, 47.3 19, 47 19.1 C45.8 15.6, 42.2 13, 38 13 C35.4 13, 33 14, 31.2 15.8 C30 14.7, 28.3 14, 26.5 14 C23.5 14, 22 16, 22 18 Z" fill="white"/>
                  <circle cx="13" cy="38" r="4.5" fill="white"/>
                  <circle cx="6" cy="44" r="2.5" fill="white"/>
                </svg>
              </div>
            </div>
          </h1>
          <p className="mt-4 text-base md:text-lg text-slate-600 font-bold leading-relaxed max-w-md">
            Yenilikçi çözümlerimizle projelerinizi geleceğe taşıyoruz.
          </p>
          <div className="mt-8">
            <Link
              href="/kurumsal"
              className="inline-flex items-center gap-3 bg-white text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white px-6 py-3.5 rounded-full font-bold shadow-md hover:shadow-lg transition-all duration-200 group hover:scale-105 active:scale-95"
            >
              <span>Daha Fazla Keşfet</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* 6-Grid Feature Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
          
          {/* Card 1: Neler Yaparız? */}
          <Link
            href="/urunler"
            className="group relative h-64 bg-[#1d70b8] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            {/* Billboard Mockup Bottom Right */}
            <div className="absolute right-0 bottom-0 w-1/2 h-36 opacity-95 group-hover:scale-105 transition-transform duration-300 select-none">
              <Image
                src="/images/card_reklam.png"
                alt="Reklam Billboard"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-contain object-bottom right-0"
              />
            </div>
            <div>
              <span className="text-[12px] font-extrabold tracking-widest text-blue-100 block mb-2">NELER YAPARIZ?</span>
              <p className="text-sm font-semibold leading-relaxed max-w-[65%]">
                Hayallerinize ulaşmanız için projeler geliştiriyor, çözümler üretiyoruz.
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1d70b8] shadow-md group-hover:scale-110 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

          {/* Card 2: Referanslar */}
          <Link
            href="/referanslar"
            className="group relative h-64 bg-[#b91c1c] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            {/* Abstract Overlay Graphic */}
            <div className="absolute right-0 bottom-0 w-[45%] h-[60%] opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-300">
              <div className="w-full h-full bg-white rotate-45 transform translate-x-8 translate-y-8 rounded-2xl" />
            </div>
            <div>
              <span className="text-[12px] font-extrabold tracking-widest text-pink-100 block mb-2">REFERANSLAR</span>
              <p className="text-sm font-semibold leading-relaxed max-w-[80%]">
                Çalışmalarımızı ve referans projelerimizi inceleyin.
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#b91c1c] shadow-md group-hover:scale-110 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

          {/* Card 3: Bizden Haberler */}
          <div className="relative h-64 bg-[#131c38] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden shadow-md border border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[12px] font-extrabold tracking-widest text-slate-400 block mb-1">BİZDEN HABERLER</span>
                <p className="text-xs text-slate-400">Tüm duyuru ve gelişmeler burada.</p>
              </div>
              <Link
                href="/haberler"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center text-slate-300 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
              </Link>
            </div>

            {/* News Detail Item at the bottom */}
            <div className="border-t border-slate-800/80 pt-4 flex items-end justify-between">
              <div className="max-w-[70%]">
                <Link
                  href="/haberler/vaka-stratejik-yonetim"
                  className="text-sm font-bold hover:text-blue-450 hover:underline transition-colors line-clamp-2 leading-snug"
                >
                  Vaka: Stratejik Yönetim Hizmetleri...
                </Link>
              </div>
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">22 / 5</span>
            </div>
          </div>

          {/* Card 4: Bize Ulaşın */}
          <Link
            href="/iletisim"
            className="group relative h-64 bg-[#ea580c] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            {/* Map illustration Bottom Right */}
            <div className="absolute right-0 bottom-0 w-1/2 h-36 opacity-95 group-hover:scale-105 transition-transform duration-300 select-none">
              <Image
                src="/images/card_map.png"
                alt="Harita Konumu"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-contain object-bottom right-0"
              />
            </div>
            <div>
              <span className="text-[12px] font-extrabold tracking-widest text-amber-100 block mb-2">BİZE ULAŞIN</span>
              <p className="text-sm font-semibold leading-relaxed max-w-[65%]">
                İletişim bilgilerimiz, ulaşım ve tüm sorularınız için bize yazın.
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#ea580c] shadow-md group-hover:scale-110 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

          {/* Card 5: Kariyer */}
          <Link
            href="/kariyer"
            className="group relative h-64 bg-[#522e91] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            {/* Graphic Silhouette */}
            <div className="absolute right-0 bottom-0 w-[45%] h-[60%] opacity-20 mix-blend-overlay group-hover:scale-110 transition-transform duration-350">
              <div className="w-full h-full bg-white rotate-12 transform translate-x-12 translate-y-12 rounded-full" />
            </div>
            <div>
              <span className="text-[12px] font-extrabold tracking-widest text-indigo-200 block mb-2">KARİYER</span>
              <p className="text-sm font-semibold leading-relaxed max-w-[85%]">
                Bizimle çalışmak ister misiniz? Açık pozisyonlar ve başvuru süreci hakkında bilgi alın.
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#522e91] shadow-md group-hover:scale-110 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

          {/* Card 6: Hakkımızda */}
          <Link
            href="/kurumsal"
            className="group relative h-64 bg-[#00a4e4] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            {/* Machinery Mockup bottom right */}
            <div className="absolute right-0 bottom-0 w-1/2 h-36 opacity-95 group-hover:scale-105 transition-transform duration-300 select-none">
              <Image
                src="/images/card_about.png"
                alt="Üretim Hakkımızda"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-center rounded-tl-3xl border-t border-l border-white/20"
              />
            </div>
            <div>
              <span className="text-[12px] font-extrabold tracking-widest text-cyan-100 block mb-2">HAKKIMIZDA</span>
              <p className="text-sm font-semibold leading-relaxed max-w-[60%]">
                Misyonumuz, vizyonumuz ve değerlerimiz.
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#00a4e4] shadow-md group-hover:scale-110 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

        </div>
      </div>

      {/* Bottom White Stats Bar Panel */}
      <div className="relative z-10 w-full bg-white/95 backdrop-blur-md rounded-t-[2.5rem] shadow-xl border-t border-slate-200/50 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Stat 1 */}
            <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-slate-200/60 pb-6 md:pb-0 md:pr-8 last:border-0 last:pb-0 last:pr-0">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-800 shadow-xs shrink-0">
                <Heart className="w-6 h-6 text-red-500 fill-red-500/10" />
              </div>
              <div>
                <h4 className="text-lg font-black text-indigo-950">20+ Yıl Tecrübe</h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Sektörde güven ve istikrar</p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-slate-200/60 pb-6 md:pb-0 md:pr-8 last:border-0 last:pb-0 last:pr-0">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-800 shadow-xs shrink-0">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="text-lg font-black text-indigo-950">500+ Mutlu Müşteri</h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Başarıyla birlikte ulaştık</p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex items-center gap-4 last:border-0">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-800 shadow-xs shrink-0">
                <ShieldCheck className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h4 className="text-lg font-black text-indigo-950">Yenilikçi Çözümler</h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Geleceğe değer katıyoruz</p>
              </div>
            </div>

          </div>
        </div>
      </div>
      
    </div>
  );
}
