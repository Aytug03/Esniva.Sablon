# Esniva Technologies · Kabul raporu

**1.0.0-alpha.1 · 13 Aralık 2026 · Yerel SSR önizlemesi**

**Genel karar REVALIDATION_REQUIRED.** On mağazanın yerel işlev ve görünüm testleri tamamlandı. Performans kapısı geçilmedi. Platform dağıtımı ve production release için onay verilmedi.

## Son kabul kapıları

Buradaki tema bazlı PASS yalnızca paket içindeki çalışan demo, katalog, navigasyon ve yakalama kapsamını gösterir. Performans, hak sahipliği, manuel inceleme ve platform ayrı değerlendirilir.

| Kapı | Durum | Kanıt veya kalan iş |
|---|---|---|
| SOURCE_ARCHITECTURE_DISCOVERY | PASS | [Yerel kaynak keşfi](Architecture.md) |
| SHARED_THEME_FOUNDATION | PASS | themes/shared, [derleme](../reports/build.log), [lint](../reports/lint.log) |
| THEME_CONTRACT_COMPATIBILITY | PASS | Sınırlı kapsamda 10 mevcut kod, yayın gövdeleri, profiller ve 300 ürün izdüşümü [platform fonksiyonlarıyla sınandı](../reports/unit.log). Paket manifesti geçici. |
| THEME_01_AUREL | PASS | [Masaüstü](../themes/aurel/previews/desktop-home.jpg) · [Mobil](../themes/aurel/previews/mobile-home.jpg) · [Modül](../themes/aurel/README.md) |
| THEME_02_VOLTEX | PASS | [Masaüstü](../themes/voltex/previews/desktop-home.jpg) · [Mobil](../themes/voltex/previews/mobile-home.jpg) · [Modül](../themes/voltex/README.md) |
| THEME_03_FORMA | PASS | [Masaüstü](../themes/forma/previews/desktop-home.jpg) · [Mobil](../themes/forma/previews/mobile-home.jpg) · [Modül](../themes/forma/README.md) |
| THEME_04_LUMEA | PASS | [Masaüstü](../themes/lumea/previews/desktop-home.jpg) · [Mobil](../themes/lumea/previews/mobile-home.jpg) · [Modül](../themes/lumea/README.md) |
| THEME_05_VERDANT | PASS | [Masaüstü](../themes/verdant/previews/desktop-home.jpg) · [Mobil](../themes/verdant/previews/mobile-home.jpg) · [Modül](../themes/verdant/README.md) |
| THEME_06_VELORA | PASS | [Masaüstü](../themes/velora/previews/desktop-home.jpg) · [Mobil](../themes/velora/previews/mobile-home.jpg) · [Modül](../themes/velora/README.md) |
| THEME_07_STRIDE | PASS | [Masaüstü](../themes/stride/previews/desktop-home.jpg) · [Mobil](../themes/stride/previews/mobile-home.jpg) · [Modül](../themes/stride/README.md) |
| THEME_08_LITTLE_BLOOM | PASS | [Masaüstü](../themes/little-bloom/previews/desktop-home.jpg) · [Mobil](../themes/little-bloom/previews/mobile-home.jpg) · [Modül](../themes/little-bloom/README.md) |
| THEME_09_NEXORA | PASS | [Masaüstü](../themes/nexora/previews/desktop-home.jpg) · [Mobil](../themes/nexora/previews/mobile-home.jpg) · [Modül](../themes/nexora/README.md) |
| THEME_10_AXIOM | PASS | [Masaüstü](../themes/axiom/previews/desktop-home.jpg) · [Mobil](../themes/axiom/previews/mobile-home.jpg) · [Modül](../themes/axiom/README.md) |
| DESIGN_DIVERSITY | PASS | [Merkezi vitrin](../reports/showcase.jpg), on ayrı ana kampanya bileşeni, font ve token sistemleri. Ticari tasarım onayı ayrıca gerekli. |
| RESPONSIVE_VALIDATION | PASS | 10 × 28 × 10 = 2.800 Chrome düzen kontrolü. [Ayrıntılar](../reports/qa-capture.json) |
| ACCESSIBILITY_VALIDATION | REVALIDATION_REQUIRED | 330 axe-core 4.14.1 taraması, otomatik ihlal 0. Manuel WCAG ve yardımcı teknoloji incelemesi bekleniyor. |
| PERFORMANCE_VALIDATION | FAIL | [20 Lighthouse ölçümü](Performance.md). SEO tüm sayfalarda hedefin altında, Stride mobil LCP 2,576 sn. Saha INP NOT_RUN. |
| SSR_COMPATIBILITY | PASS | Node üzerinde render, tarayıcıda hydration, iki dilli testler. [Birim testleri](../reports/unit.log) |
| TENANT_ISOLATION_READINESS | PASS | İki farklı mağaza ayarı ile istek başına render, örnek bazlı durum, private/no-store HTML. Ağ ve backend izolasyonu kapsam dışı. |
| THEME_CUSTOMIZATION_READINESS | PASS | [Doğrulama ve bölüm sözleşmesi](Customization.md), sıralama, gizleme, kontrast ve geçersiz ayar testleri. |
| ASSET_LICENSE_VALIDATION | REVALIDATION_REQUIRED | [480 medya kaydı ve 15 lisans metni](Assets.md). Oluşturulan medya ve marka için ticari kullanım incelemesi açık. |
| VISUAL_ACCEPTANCE | PASS | 100 gerçek Chrome JPEG, SHA-256 ve [yeniden yakalama karşılaştırması](../reports/qa-regression.json). Görsel tasarımın iş sahibi onayı kapsam dışı. |
| PACKAGE_INTEGRITY | PASS | scripts/pack.ps1 ZIP girdilerini yeniden okuyup her birini kaynak SHA-256 ile karşılaştırır. Arşiv özeti ZIP yanındadır. |
| LOCAL_ACCEPTANCE | REVALIDATION_REQUIRED | İşlevsel kontroller geçti. SEO, LCP ve manuel kabul açık. |
| PLATFORM_INTEGRATION | NOT_RUN | Platformun aktif SSR sunucusuna, kimlik, ödeme veya veri tabanına dağıtılmadı. [Entegrasyon adımları](SSR.md) |
| PRODUCTION_RELEASE | BLOCKED | Yayın öncesi [açık konular](Known-Issues.md), gerçek servisler, güvenlik, CI, lisans ve operasyon kabulü tamamlanmalı. |

## Test özeti

| Denetim | Durum | Kanıt |
|---|---|---|
| Bağımlılık ağacı ve npm audit | PASS | [Ağaç](../reports/dependencies.json), [audit](../reports/audit.json) raporunda 0 bulgu. Tam güvenlik incelemesi değildir. |
| TypeScript, ESLint, istemci ve SSR üretim derlemesi | PASS | reports/build.log ve reports/lint.log |
| Yerel birim, bileşen, kontrat ve medya testleri | PASS | 41/41, [günlük](../reports/unit.log) |
| Vitrin, İngilizce mobil arama ve özel sektör akışları | PASS | 15/15, [özel testler](../reports/special.json) |
| Menü, sayfalama, varyant, favoriler, filtre, kur seçimi, sepet ve demo sipariş | PASS | [Chrome raporu](../reports/qa-capture.json) ve özel testler |
| Chrome 158.0.8127.108, Edge 160.0.4443.13, Playwright Firefox 144.0.2, WebKit 26.0 | PASS | [40 tema ve tarayıcı eşleşmesi](../reports/qa-compat.json). Her eşleşmede beş ana ekran ve sepet akışı |
| Apple Safari | NOT_RUN | Windows ortamında Apple Safari yok. WebKit ayrı değerlendirildi. |
| Kanıt bütünlüğü | PASS | [Sayım ve hash kontrolleri](../reports/evidence.json) |

Ekran genişlikleri 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 ve 2560 CSS pikselidir. Görünümler Türkçe, masaüstü 1440 × 960 ve mobil 390 × 844'tür. [Komutlar ve yöntem](../scripts/QA.md) ile [geçmiş bulgular](Known-Issues.md) dosyalarına bakın. Stride iyileştirmeleri sonrası o temanın yakalama ve tarayıcı testleri yeniden yapıldı. Birleştirilmiş raporlarda retested alanı tekrar zamanını verir.

