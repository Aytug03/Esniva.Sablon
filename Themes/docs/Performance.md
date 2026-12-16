# Laboratuvar performansı

**FAIL** · 13 Aralık 2026 · Lighthouse 13.8.0 · yerel üretim derlemesi, SSR ve gzip. Her mağazanın giriş sayfası telefon ve masaüstü profillerinde çalıştırıldı. Her satır ilgili sürümün tek ölçümüdür. Mobil simülasyon gerçek cihaz, kullanıcı yüzdeliği veya yük testi değildir.

| Tema | Profil | Performans | Erişilebilirlik | İyi uygulama | SEO | LCP sn | CLS | TBT ms | Hedef altında kalan |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| aurel | Mobil | 99 | 100 | 100 | 66 | 2.272 | 0.0001 | 27 | SEO |
| aurel | Masaüstü | 100 | 100 | 100 | 66 | 0.431 | 0.0005 | 0 | SEO |
| voltex | Mobil | 100 | 100 | 100 | 66 | 1.209 | 0.0002 | 21 | SEO |
| voltex | Masaüstü | 100 | 100 | 100 | 66 | 0.578 | 0.0006 | 0 | SEO |
| forma | Mobil | 99 | 100 | 100 | 66 | 1.656 | 0.0008 | 80 | SEO |
| forma | Masaüstü | 100 | 100 | 100 | 66 | 0.751 | 0.0006 | 0 | SEO |
| lumea | Mobil | 100 | 100 | 100 | 66 | 1.660 | 0.0016 | 25 | SEO |
| lumea | Masaüstü | 100 | 100 | 100 | 66 | 0.587 | 0.0014 | 0 | SEO |
| verdant | Mobil | 98 | 100 | 100 | 66 | 2.416 | 0.0001 | 15 | SEO |
| verdant | Masaüstü | 99 | 100 | 100 | 66 | 0.932 | 0.0270 | 0 | SEO |
| velora | Mobil | 100 | 100 | 100 | 66 | 1.286 | 0.0004 | 15 | SEO |
| velora | Masaüstü | 100 | 100 | 100 | 66 | 0.506 | 0.0003 | 0 | SEO |
| stride | Mobil | 97 | 100 | 100 | 66 | 2.576 | 0.0036 | 19 | SEO, LCP |
| stride | Masaüstü | 100 | 100 | 100 | 66 | 0.633 | 0.0135 | 0 | SEO |
| little-bloom | Mobil | 99 | 100 | 100 | 66 | 2.206 | 0.0015 | 12 | SEO |
| little-bloom | Masaüstü | 100 | 100 | 100 | 66 | 0.690 | 0.0067 | 0 | SEO |
| nexora | Mobil | 100 | 100 | 100 | 66 | 1.285 | 0.0001 | 34 | SEO |
| nexora | Masaüstü | 100 | 100 | 100 | 66 | 0.478 | 0.0009 | 0 | SEO |
| axiom | Mobil | 100 | 100 | 100 | 66 | 1.356 | 0.0001 | 85 | SEO |
| axiom | Masaüstü | 100 | 100 | 100 | 66 | 0.610 | 0.0002 | 0 | SEO |

## Karar

- Her kategori için eşik 95, LCP 2,5 saniye, CLS 0,1. SEO 20 ölçümün tamamında 66. Lighthouse is-crawlable kontrolü, platformun önizleme politikasına uygun noindex nedeniyle başarısız. Demo fiyatlarını ve mağazaları dizine açmak için bu koruma kaldırılmadı.
- Stride mobil LCP hedefi yaklaşık 76 ms aştı. Diğer 19 ölçüm LCP hedefine ulaştı. İlk Stride mobil CLS ölçümü 0,117 idi. Başlığın ve altındaki ürün satırının yükleme sırasında kaplayacağı alan düzenlendi. Son CLS 0,0036.
- İlk pilotta 832 piksel ara boyut bulunmuyordu ve robots.txt çağrısı HTML dönüyordu. Güncel testte iki konu da düzeltildi. Önceki ve kısmi ölçümler reports/qa-history ile reports/qa-lhr altında korunur. Stride için son tekrar reports/qa-lhr-subset altındadır.
- INP ve gerçek kullanıcı saha ölçümleri **NOT_RUN**. TBT yalnızca ek laboratuvar verisidir. Üretimde en azından cihaz bazında p75 INP, CLS ve LCP için gerçek kullanıcı ölçümü gerekir.

[Ölçüm zamanı, URL, tarayıcı ve ham dosya yolları](../reports/qa-performance.json) · [Vitrinin mobil veri dosyası](../public/metrics.json)

