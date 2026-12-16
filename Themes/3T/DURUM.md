# 3T · Teknik durum ve riskler

14 Aralık 2026 · Yerel müşteri demosu. Üretim ve merkezi platform kabulü açık.

## Mimari ve API matrisi

Themes altında React 19, TypeScript, Vite, React DOM SSR ve temaya özel yerel adaptörler doğrulandı. Esniva.Website ayrı tanıtım projesi. Themes/docs/Architecture.md önceki bir platform incelemesinden söz ediyor. Bu çalışma alanında .NET 10, ASP.NET Core, EF Core, MySQL 8.4, modüler monolit, Esniva.Identity, özel UI paketi veya merkezi yönetim kaynakları doğrulanamadı. Platformdaki onaylı tema listesini, var olan temaları ve kimlik politikasını değiştirmedik.

3T ayrı bir vitrin girişidir. Sabit demo anahtarı esniva.3t.demo.v1 URL’den gelmez. Platformda gerçek tenant oluşturulmadı. demo.ts içindeki seed fonksiyonu her çağrıda aynı başlangıç kayıtlarını üretir. Sadece bu anahtar yenilenir. Diğer pencerelerle eşzamanlı kayıt ve güvenli çok kiracılı erişim sağlanmaz.

| Alan | Durum | Kanıt veya gerekli sözleşme |
|---|---|---|
| Tasarım ve vitrin | IMPLEMENTED | React, Vite, yerel medya, SSR ana sayfa ve çevrimdışı HTML |
| Katalog, arama ve varyant | PARTIALLY_IMPLEMENTED | contracts.ts, Themes/themes/shared/platform.ts içindeki PublicProduct, PublicVariant ve PublicPage şekillerini taşır. Fiyatlar demo içinde kuruştur. Canlı para birimi ölçeği, sayfalama, medya ve arama yanıtı doğrulanmalıdır. Filtreler URL fragmentinde çalışır. |
| Tenant ve tema yayımlama | BLOCKED | Bootstrap.theme, sunucuda onaylı tema eşlemesi, tenant çözümleme ve Esniva.UI sürümü gerekli |
| Fiyat ve stok | DEMO_ADAPTER_REQUIRED | price, quote ve submit yerel örneklerdir. 14990 kuruş bazına göre varyant farkı kademeye eklenir. Varsayılan 10’lu paket ve 750 TL alt sınır varsayımdır. Siparişte geçici stok düşer, teklifte düşmez. Gerçek sepet için sunucuda grup, kampanya, vergi, stok rezervasyonu ve fiyat yeniden doğrulanmalıdır. |
| Checkout, Payment, Settlement | BLOCKED | Yetkili işlem yanıtı ve idempotent sipariş sözleşmesi bekleniyor. Kart alanı yok. Yerel talep ödeme bekler. |
| Hesap ve bayi | PARTIALLY_IMPLEMENTED | Senaryo geçişi, örnek profil, tek adres, başvuru ve tekrar sipariş var. Vergi alanı gösterim amaçlı. Misafir aynı demo geçmişini kullanır. Gerçek oturum, onay yetkisi ve grup fiyatları için Identity gereklidir. |
| Merkezi yönetim | BLOCKED | Yerel konsolda fiyat, stok, kategori adı, durum, bayi onayı, kapak, vurgu ve duyuru değişir. Gerçek CRUD, medya yükleme, yönetici rolleri, ticari raporlar ve denetim kayıtları eksik. |
| İade, iletişim ve bülten | DEMO_ADAPTER_REQUIRED | Yalnızca yerel durum değişir. Harici gönderim yok. Hukuk metinleri taslaktır. |
| SEO ve performans | PARTIALLY_IMPLEMENTED | Ana sayfa SSR, diğer ekranlar istemci geçişleri. Başlık, noindex ve robots mevcut. Sayfa başına SSR, canonical, JSON-LD, site haritası, parçalı yükleme, bağımsız alternatif fotoğraflar ve API yükleme durumları eksik. |
| ERP, CRM, sadakat, kargo, pazaryeri, mağaza senkronizasyonu | NOT_IMPLEMENTED | Müşteri kapsamı ve gerçek API erişimi bekleniyor. |

## Test ve performans

Node 24.24.0, kurulu üst proje bağımlılıkları ve Chrome. Derleme, tsc, ESLint ve dört birim testi geçti. Lucide modüllerinde use client yönergesi için iki derleyici uyarısı var. Dokuz genişlikte ana sayfa, liste, detay, toptan ve demo yönetimi için 45 yatay taşma kontrolü geçti. 390 px üzerinde katalogdan ödeme bekleyen kayda, yönetimde kaydı görmeye ve bayi toplu siparişine kadar tarayıcı testi yapıldı. Çevrimdışı dosyadan kataloğa geçiş doğrulandı. Ana sayfada axe ihlali bulunmadı. Manuel ekran okuyucu ve tüm sayfalarda WCAG denetimi yapılmadı.

| Lighthouse yerel ana sayfa | Performans | Erişilebilirlik | İyi uygulamalar | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Mobil | 96 | 100 | 100 | 66 | 2647 ms | 0,00035 |
| Masaüstü | 100 | 100 | 100 | 66 | 648 ms | 0,00036 |

Tekil laboratuvar ölçümleri reports/mobile.json ve desktop.json içindedir. Mobil LCP 2500 ms hedefinin üzerinde. SEO taranabilirlik kontrolü noindex nedeniyle başarısız. INP için saha ölçümü yok. Bunlar üretim garantisi değildir.

## Güvenlik ve bağımlılıklar

Kritik risk, yerel verilerin herkesçe değiştirilebilir olmasıdır. Gerçek yetki ve satış kararları için kullanmayın. Test adresi sipariş notuna yazılır. Sunumdan sonra sıfırlayın. Uygulama ödeme anahtarı, canlı API bağlantısı ve HTML enjeksiyonu kullanmaz. SSR önizleme sunucusu sabit dosya listesi, CSP, nosniff, frame-ancestors ve noindex uygular. Dosyadan açılışta HTTP başlıkları yoktur. Yönetim bağlantısı açık demo ekranıdır. Yetkili sunucu tarafı oturum, CSRF, tenant izolasyonu, hız sınırı ve güvenli çerezler gerçek entegrasyonda test edilmelidir.

Kilit dosyasında 286 bağımlılık girdisinin tümünde bütünlük alanı var. Kurulum betiği işaretli dört girdi esbuild ve üç fsevents kaydıdır. Bu inceleme CVE taraması sağlamaz. Ortamda npm bulunmadığı için npm audit ve temiz npm ci doğrulanamadı. Docker imajı denenmedi. Yayından önce izole CI içinde temiz kurulum, npm audit, imaj taraması, canlı sözleşme testleri ve hukuki onay gereklidir.
