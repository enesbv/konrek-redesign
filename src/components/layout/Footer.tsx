import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="text-2xl font-black tracking-wider text-white">
                Kon<span className="text-blue-500">rek</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400/90 mt-2">
              Hayallerinizi gerçeğe dönüştürüyoruz. Yenilikçi ve sürdürülebilir teknoloji çözümlerimiz ile projelerinizi yarınlara taşıyoruz.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-900 hover:bg-blue-600 hover:text-white rounded-lg text-slate-400 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-900 hover:bg-pink-600 hover:text-white rounded-lg text-slate-400 transition-all duration-200"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-900 hover:bg-blue-800 hover:text-white rounded-lg text-slate-400 transition-all duration-200"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-900 hover:bg-red-600 hover:text-white rounded-lg text-slate-400 transition-all duration-200"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.163c-.272-1.016-1.07-1.815-2.085-2.087-1.839-.495-9.213-.495-9.213-.495s-7.375 0-9.213.495c-1.015.272-1.813 1.071-2.085 2.087-.495 1.839-.495 5.673-.495 5.673s0 3.834.495 5.674c.272 1.015 1.07 1.814 2.085 2.086 1.838.495 9.213.495 9.213.495s7.374 0 9.213-.495c1.015-.272 1.813-1.071 2.085-2.086.495-1.84.495-5.674.495-5.674s0-3.834-.495-5.673zm-14.998 8.837v-6l6 3-6 3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-5">
              HIZLI MENÜ
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Kurumsal", href: "/kurumsal" },
                { label: "Ürünlerimiz", href: "/urunler" },
                { label: "Referanslar", href: "/referanslar" },
                { label: "Kariyer", href: "/kariyer" },
                { label: "Haberler & Duyurular", href: "/haberler" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white hover:underline transition-all underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-5">
              ÜRÜN GRUPLARI
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Dijital Reklam Üniteleri", href: "/urunler?cat=dijital" },
                { label: "Endüstriyel Paneller", href: "/urunler?cat=endustriyel" },
                { label: "Akıllı Şehir Çözümleri", href: "/urunler?cat=akilli-sehir" },
                { label: "Özel Tasarım Ürünler", href: "/urunler?cat=ozel" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white hover:underline transition-all underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-5">
              İLETİŞİM BİLGİLERİ
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">
                  Konrek Merkez Ofisi, Organize Sanayi Bölgesi, 41. Cadde No: 74, Kocaeli, Türkiye
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <a href="tel:+902624174174" className="text-sm hover:text-white transition-colors">
                  +90 (262) 417 41 74
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <a href="mailto:info@konrek.com" className="text-sm hover:text-white transition-colors">
                  info@konrek.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Konrek A.Ş. Tüm Hakları Saklıdır.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <Link href="/gizlilik-politikasi" className="hover:text-slate-400">Gizlilik Politikası</Link>
            <Link href="/kullanim-kosullari" className="hover:text-slate-400">Kullanım Koşulları</Link>
            <Link href="/kvkk" className="hover:text-slate-400">KVKK Metni</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
