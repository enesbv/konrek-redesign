"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Plus, Heart, Users, Award } from "lucide-react";

export default function HomePage() {
  return (
    <div className="w-[1920px] h-[1080px] relative overflow-hidden bg-transparent">

      {/* Hero Content */}
      <div className="absolute top-[180px] left-[180px] z-10 w-[700px]">
        <h1 className="text-[68px] font-bold text-[#0B1354] leading-[1.15] tracking-tight flex flex-col">
          <div className="flex items-center gap-4">
            <span>Hayalinizi gerçeğe</span>
            {/* Thought bubble SVG */}
            <svg width="70" height="50" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="-mt-10">
              <path d="M22 18 C20 18, 18 20, 18 22 C18 23.5, 19 24.8, 20.2 25.4 C19.5 26.5, 19 27.8, 19 29 C19 32.3, 21.7 35, 25 35 L48 35 C52.4 35, 56 31.4, 56 27 C56 22.6, 52.4 19, 48 19 C47.7 19, 47.3 19, 47 19.1 C45.8 15.6, 42.2 13, 38 13 C35.4 13, 33 14, 31.2 15.8 C30 14.7, 28.3 14, 26.5 14 C23.5 14, 22 16, 22 18 Z" fill="white"/>
              <circle cx="13" cy="38" r="4.5" fill="white"/>
              <circle cx="6" cy="44" r="2.5" fill="white"/>
            </svg>
          </div>
          <span className="text-[#1D4ED8]">dönüştürüyoruz</span>
        </h1>
        <p className="mt-6 text-[22px] text-[#3B4E7A] font-medium max-w-[450px] leading-relaxed">
          Yenilikçi çözümlerimizle projelerinizi geleceğe taşıyoruz.
        </p>
        <div className="mt-12">
          <Link
            href="/kurumsal"
            className="inline-flex items-center gap-4 bg-white/20 hover:bg-white/40 backdrop-blur-md border border-white/50 text-[#0B1354] hover:text-[#1D4ED8] px-8 py-4 rounded-full font-bold text-[17px] transition-all"
          >
            <span>Daha Fazla Keşfet</span>
            <ArrowRight className="w-5 h-5 stroke-[2]" />
          </Link>
        </div>
      </div>

      {/* The 6-Grid */}
      <div className="absolute top-[440px] left-[180px] w-[1560px] z-20">
        <div className="grid grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <Link href="/urunler" className="group relative h-[220px] bg-gradient-to-r from-[#006EAD] to-[#0089C9] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden hover:shadow-lg transition-all">
            <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-90 transition-transform group-hover:scale-105">
              <Image src="/images/card_reklam.png" alt="Reklam" fill className="object-contain object-right-bottom" />
            </div>
            <div className="relative z-10">
              <h3 className="text-[17px] font-bold mb-3 tracking-wide">NELER YAPARIZ?</h3>
              <p className="text-[14px] text-white/90 leading-relaxed font-medium max-w-[200px]">
                Hayallerinize ulaşmanız için projeler geliştiriyor, çözümler üretiyoruz.
              </p>
            </div>
            <div className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#006EAD]">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

          {/* Card 2 */}
          <Link href="/referanslar" className="group relative h-[220px] bg-gradient-to-r from-[#A50E5B] to-[#C91A72] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden hover:shadow-lg transition-all">
            <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-30 mix-blend-overlay">
              <div className="w-full h-full bg-white transform rotate-12 scale-150 translate-x-10 translate-y-10" />
            </div>
            <div className="relative z-10">
              <h3 className="text-[17px] font-bold mb-3 tracking-wide">REFERANSLAR</h3>
              <p className="text-[14px] text-white/90 leading-relaxed font-medium max-w-[200px]">
                Çalışmalarımızı ve referans projelerimizi inceleyin.
              </p>
            </div>
            <div className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#A50E5B]">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

          {/* Card 3 */}
          <Link href="/haberler" className="group relative h-[220px] bg-[#16213B] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden hover:shadow-lg transition-all">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-[17px] font-bold mb-3 tracking-wide text-white">BİZDEN HABERLER</h3>
                <p className="text-[14px] text-white/70 leading-relaxed font-medium max-w-[200px]">
                  Tüm duyuru ve gelişmeler burada.
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Plus className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="border-t border-white/10 pt-4 mt-4 flex items-center justify-between text-[#8E95A8] text-[13px] font-medium">
              <span>Vaka: Stratejik Yönetim Hizmetleri...</span>
              <span>22 / 5</span>
            </div>
          </Link>

          {/* Card 4 */}
          <Link href="/iletisim" className="group relative h-[220px] bg-gradient-to-r from-[#E68817] to-[#F1A235] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden hover:shadow-lg transition-all">
            <div className="absolute right-4 bottom-2 w-[180px] h-[160px] opacity-90 transition-transform group-hover:scale-105">
              <Image src="/images/card_map.png" alt="Harita" fill className="object-contain object-bottom" />
            </div>
            <div className="relative z-10">
              <h3 className="text-[17px] font-bold mb-3 tracking-wide">BİZE ULAŞIN</h3>
              <p className="text-[14px] text-white/90 leading-relaxed font-medium max-w-[200px]">
                İletişim bilgilerimiz, ulaşım ve tüm sorularınız için bize yazın.
              </p>
            </div>
            <div className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#E68817]">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

          {/* Card 5 */}
          <Link href="/kariyer" className="group relative h-[220px] bg-gradient-to-r from-[#44388B] to-[#594AA8] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden hover:shadow-lg transition-all">
            <div className="absolute right-0 bottom-0 w-[200px] h-[150px] opacity-40 mix-blend-screen transition-transform group-hover:scale-105">
              <Image src="/images/card_career.png" alt="Kariyer" fill className="object-cover object-bottom" />
            </div>
            <div className="relative z-10">
              <h3 className="text-[17px] font-bold mb-3 tracking-wide">KARİYER</h3>
              <p className="text-[14px] text-white/90 leading-relaxed font-medium max-w-[240px]">
                Bizimle çalışmak ister misiniz?<br/>Açık pozisyonlar ve başvuru süreci hakkında bilgi alın.
              </p>
            </div>
            <div className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#44388B]">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

          {/* Card 6 */}
          <Link href="/kurumsal" className="group relative h-[220px] bg-gradient-to-r from-[#008BB4] to-[#00A7D4] rounded-3xl p-8 text-white flex flex-col justify-between overflow-hidden hover:shadow-lg transition-all">
            <div className="absolute right-0 bottom-0 w-[200px] h-full opacity-60 mix-blend-overlay transition-transform group-hover:scale-105">
              <Image src="/images/card_about.png" alt="Hakkımızda" fill className="object-cover object-center" />
            </div>
            <div className="relative z-10">
              <h3 className="text-[17px] font-bold mb-3 tracking-wide">HAKKIMIZDA</h3>
              <p className="text-[14px] text-white/90 leading-relaxed font-medium max-w-[200px]">
                Misyonumuz, vizyonumuz ve değerlerimiz.
              </p>
            </div>
            <div className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#008BB4]">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-[30px] left-[180px] w-[1560px] h-[120px] bg-white rounded-[2rem] shadow-xl z-30 flex items-center justify-between px-20">
        
        {/* Stat 1 */}
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/55 flex items-center justify-center text-slate-800 shadow-sm shrink-0">
            <Heart className="w-7 h-7 text-slate-800" strokeWidth={1.5} />
          </div>
          <div>
            <h4 className="text-[20px] font-bold text-slate-900">20+ Yıl Tecrübe</h4>
            <p className="text-[15px] text-slate-500 font-medium">Sektörde güven ve istikrar</p>
          </div>
        </div>

        {/* Stat 2 */}
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/55 flex items-center justify-center text-slate-800 shadow-sm shrink-0">
            <Users className="w-7 h-7 text-slate-800" strokeWidth={1.5} />
          </div>
          <div>
            <h4 className="text-[20px] font-bold text-slate-900">500+ Mutlu Müşteri</h4>
            <p className="text-[15px] text-slate-500 font-medium">Başarıyla birlikte ulaştık</p>
          </div>
        </div>

        {/* Stat 3 */}
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/55 flex items-center justify-center text-slate-800 shadow-sm shrink-0">
            <Award className="w-7 h-7 text-slate-800" strokeWidth={1.5} />
          </div>
          <div>
            <h4 className="text-[20px] font-bold text-slate-900">Yenilikçi Çözümler</h4>
            <p className="text-[15px] text-slate-500 font-medium">Geleceğe değer katıyoruz</p>
          </div>
        </div>
        
      </div>
    </div>
  );
}
