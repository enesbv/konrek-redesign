# Yeni Konrek Sitesi Walkthrough

Bu dokuman, Konrek icin tamamen sifirdan, modern ve performans odakli yeni bir web sitesi gelistirmek icin Codex'e verilecek uygulama rehberidir.

Eski site dosyalari, eski ASP kodu, eski veritabani veya eski admin paneli bu projeye dahil edilmeyecektir. Proje temiz bir klasorde, sifirdan kurulacak yeni bir sistem olarak ele alinmalidir.

## Ana Hedef

Konrek icin 2026 standartlarina uygun, hizli, guvenli, responsive, SEO dostu ve yonetilebilir bir kurumsal web sitesi gelistir.

Site sadece gorsel olarak modern gorunmemeli; kod kalitesi, performans, accessibility, guvenlik, veri yonetimi ve deploy edilebilirlik acisindan da modern bir temele sahip olmalidir.

## Beklenen Genel Kapsam

Yeni sitede asagidaki bolumler bulunmalidir:

- Ana sayfa
- Kurumsal
- Vizyon / Misyon
- Kalite
- Urunler
- Urun kategorileri
- Urun detay sayfalari
- Referanslar
- Haberler / Duyurular
- Haber detay sayfalari
- Kariyer / insan kaynaklari
- Iletisim
- Iletisim formu
- Teklif / tasarim talep formu gerekiyorsa bunun modern karsiligi
- Admin panel

Kapsam, kullanicinin verecegi frontend gorsel referansi ve marka ihtiyacina gore netlestirilmelidir.

## Onerilen Teknoloji Yigini

Varsayilan tercih:

- Framework: Next.js App Router
- Dil: TypeScript
- Stil: Tailwind CSS
- Veritabani: PostgreSQL
- ORM: Prisma
- Validasyon: Zod
- Auth: Guvenli session tabanli auth veya modern auth kutuphanesi
- Form/mail: Server action veya API route uzerinden SMTP/provider entegrasyonu
- Medya: Optimize edilmis WebP/AVIF gorseller

Alternatif:

- Site buyuk oranda statik kalacaksa Astro dusunulebilir.
- Ancak urunler, haberler, referanslar, admin panel ve form yonetimi gerektigi icin varsayilan tercih Next.js olmalidir.

## Frontend Tasarim Beklentisi

Kullanici yeni frontend icin gorsel referans veya tasarim gorseli saglayacak. Yeni arayuz bu referansa gore uygulanmalidir.

Frontend icin beklentiler:

- Mobil-first responsive tasarim
- Semantic HTML
- Accessibility uyumlu navigasyon, form ve butonlar
- Modern, sade, guven veren kurumsal gorsel dil
- Gereksiz animasyon ve gereksiz client-side JavaScript kullanmama
- Component tabanli mimari
- Header, footer, navigasyon, urun kartlari, haber kartlari, referans kartlari ve formlar ayrik componentler olmali
- Desktop, tablet ve mobil gorunumler dusunulerek tasarlanmali
- Gorseller lazy-load edilmeli ve responsive boyutlarla sunulmali
- Fontlar optimize edilmeli
- Layout shift yaratacak belirsiz boyutlardan kacinilmali

Site ilk acilista gercek ve kullanilabilir bir kurumsal site gibi gorunmelidir. Landing page hissi yerine dogrudan marka, hizmetler, urunler ve iletisim odakli bir deneyim kurulmalidir.

## Gorsel ve UI Kurallari

- Tasarim kullanicinin verecegi referansa sadik kalmali.
- UI tutarli spacing, renk, tipografi ve grid sistemiyle kurulmalidir.
- Buton, form, menu, dropdown, modal ve admin tablo durumlari eksiksiz tasarlanmalidir.
- Hover, focus, disabled, loading ve error durumlari uygulanmalidir.
- Kartlar, listelemeler ve detay sayfalari profesyonel ve okunabilir olmalidir.
- Metinler buton veya kart disina tasmamalidir.
- Mobile menude erisilebilir ac/kapat davranisi olmalidir.
- Ikon gerekiyorsa lucide-react tercih edilebilir.

## Veri Modeli

Yeni veritabani sifirdan tasarlanmalidir.

Beklenen temel modeller:

- SiteSetting
- Page
- ProductCategory
- Product
- ProductImage
- ProductAttribute veya ProductTechnicalSpec
- NewsPost
- Reference
- SliderItem
- ContactMessage
- CareerApplication
- AdminUser

Ihtiyac varsa ek modeller:

- ProductDocument
- GalleryImage
- SeoMetadata
- UploadedFile
- FormSubmission

Prisma schema temiz, iliskileri net ve migration uyumlu olmalidir.

## Admin Panel Beklentisi

Admin panel yeni sistemin icinde modern ve guvenli sekilde gelistirilmelidir.

Olmasi gerekenler:

- Guvenli login
- Hashlenmis sifre
- HttpOnly, Secure, SameSite cookie/session
- Admin kullanici modeli
- Urun yonetimi
- Urun kategori yonetimi
- Haber/duyuru yonetimi
- Referans yonetimi
- Slider/anasayfa icerigi yonetimi
- Iletisim mesajlarini goruntuleme
- Kariyer basvurularini goruntuleme
- Gorsel yukleme ve silme
- Form validasyonu
- Basit rol/yetki altyapisi

Admin panelde tablo, filtre, arama, create/edit/delete akislarinin temel halleri dusunulmelidir.

## Public Site Sayfalari

### Ana Sayfa

Ana sayfa, markayi ve ana faaliyet alanini ilk bakista anlatmalidir.

Icerik onerileri:

- Hero bolumu
- One cikan urun/hizmet kategorileri
- Kisa kurumsal tanitim
- Referans veya uygulama ornekleri
- Kalite/guven unsurlari
- Haberler veya duyurular
- Iletisim cagri alani

### Urunler

Urunler bolumu katalog mantiginda calismalidir.

Olmasi gerekenler:

- Kategori listeleme
- Urun kartlari
- Filtreleme veya kategoriye gore gezinme
- Urun detay sayfasi
- Urun gorselleri
- Teknik ozellikler
- Iletisim/teklif talebi CTA'si

### Haberler

Haberler veya duyurular listelenmeli ve detay sayfalari olmalidir.

Her haber icin:

- Baslik
- Slug
- Ozet
- Icerik
- Kapak gorseli
- Yayin tarihi
- SEO metadata

### Iletisim

Iletisim sayfasinda:

- Adres
- Telefon
- E-posta
- Harita
- Iletisim formu
- Form basari/hata durumlari

Form submit islemi server tarafinda validate edilmeli ve gerekirse mail olarak iletilmelidir.

## SEO Stratejisi

Temiz URL yapisi kullan:

- `/`
- `/kurumsal`
- `/vizyon-misyon`
- `/kalite`
- `/urunler`
- `/urunler/[kategori]`
- `/urunler/[kategori]/[urun]`
- `/referanslar`
- `/haberler`
- `/haberler/[slug]`
- `/kariyer`
- `/iletisim`

Her sayfada:

- Title
- Description
- Canonical URL
- Open Graph metadata
- Uygun heading hiyerarsisi
- Dinamik sitemap
- Robots ayarlari
- Gerekirse schema.org structured data

## Performans Hedefleri

Hedef:

- Lighthouse Performance 90+
- Lighthouse Accessibility 90+
- Lighthouse Best Practices 90+
- Lighthouse SEO 90+

Uygulama prensipleri:

- Gereksiz client component kullanma
- Server components ve static/ISR rendering tercih et
- Gorselleri optimize et
- Font loading'i optimize et
- Bundle boyutunu kontrol et
- Critical layout shift yaratma
- CDN/cache stratejisini dusun

## Guvenlik Hedefleri

Yeni projede:

- Secret ve config degerleri `.env` ile yonetilmeli
- Sifreler hashlenmeli
- SQL string birlestirme kullanilmamali
- ORM veya parametreli query kullanilmali
- Tum formlar Zod veya benzeri schema ile validate edilmeli
- Login ve formlarda rate limit uygulanmali
- Dosya yukleme turu ve boyutu kisitlanmali
- XSS riskine karsi HTML ciktilari dikkatli uretilmeli
- Admin route'lari korunmali
- Production'da detayli hata mesaji gosterilmemeli
- Guvenlik header'lari eklenmeli

## Kod Kalitesi

Beklenenler:

- TypeScript strict ayarlari
- Temiz klasor yapisi
- Reusable componentler
- Server/client component ayrimina dikkat
- Form ve veri islemlerinde ortak validasyon
- Anlasilir isimlendirme
- Gereksiz abstraction eklememe
- Lint ve format ayarlari
- Build alinabilir durumda teslim

## Onerilen Klasor Yapisi

Ornek:

```txt
src/
  app/
    (public)/
    admin/
    api/
  components/
    layout/
    ui/
    sections/
    product/
    news/
    admin/
  lib/
    auth/
    db/
    mail/
    validators/
    seo/
  styles/
prisma/
  schema.prisma
public/
  images/
```

Klasor yapisi framework ve proje ihtiyacina gore uyarlanabilir.

## Uygulama Sirasi

1. Yeni projeyi kur.
2. TypeScript, Tailwind, lint ve format ayarlarini yap.
3. Prisma + PostgreSQL altyapisini kur.
4. Veri modellerini tasarla.
5. Frontend gorsel referansi incele.
6. Public layout, header ve footer'i kur.
7. Ana sayfa componentlerini gelistir.
8. Urun, haber, referans ve iletisim sayfalarini gelistir.
9. Admin auth altyapisini kur.
10. Admin panel layout'unu kur.
11. Admin CRUD ekranlarini gelistir.
12. Form/mail entegrasyonunu ekle.
13. SEO metadata ve sitemap'i ekle.
14. Gorsel optimizasyonlarini yap.
15. Desktop ve mobil browser testi yap.
16. Lint, test ve production build calistir.

## Test ve Dogrulama

Teslimden once:

- `npm run lint`
- `npm run build`
- Varsa test komutlari
- Desktop browser kontrolu
- Mobil viewport kontrolu
- Form submit kontrolu
- Admin login kontrolu
- Admin CRUD akis kontrolu
- Lighthouse veya benzeri performans kontrolu

## Dikkat Edilecekler

- Eski ASP kodu kullanilmayacak.
- Eski veritabani kullanilmayacak.
- Eski admin panel mantigi kullanilmayacak.
- Eski jQuery pluginleri veya legacy frontend kutuphaneleri kullanilmayacak.
- Tasarim gorsel referansa gore uygulanacak.
- Kod sifirdan, temiz ve modern yazilacak.
- Site sadece statik mockup olarak kalmayacak; yonetilebilir veri modeli ve admin temeli olacak.

## Beklenen Sonuc

Sonuc olarak Konrek icin sifirdan gelistirilmis, ASP kullanmayan, modern, performansli, guvenli, SEO dostu ve admin paneliyle yonetilebilir bir kurumsal web sitesi ortaya cikmalidir.
