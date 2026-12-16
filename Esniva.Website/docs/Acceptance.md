# Esniva.Website · Yerel kabul raporu

14 Aralık 2026 · Node 24.24.0 · Windows · Google Chrome

**Karar** Yerel tanıtım ve mağaza önizlemesi kullanılabilir. Ticari yayın onayı verilmedi. Aşağıdaki kanıt dosyaları validation-results klasöründedir.

| Alan | Durum | Kanıt ve sınır |
|---|---|---|
| SOURCE_DISCOVERY | PASS | Architecture.md mevcut tema kaynaklarını ve eksik sistemleri ayırır |
| BRAND_IDENTITY_COMPLIANCE | REVALIDATION_REQUIRED | Özgün simge ve beş ana renk kullanıldı. Kurumsal onay bekliyor |
| DESIGN_SYSTEM | PASS | src/style.css, yerel Manrope ve ortak bileşenler |
| CORPORATE_ARCHITECTURE | PASS | Bağımsız SSG ve ayrı demo portu |
| HOMEPAGE | PASS | previews/home-1440.jpg ve home-390.jpg. Resmi film sağlanmadı |
| PRODUCT_PAGES | PASS | Her dilde genel bakış ve 9 ürün alanı. Konseptler etiketli |
| SOLUTION_PAGES | PASS | Genel bakış ve 6 iş senaryosu |
| THEME_SHOWCASE | PASS | 10 kayıt, 20 detay rotası, arama, filtre, cihaz sekmeleri ve AUREL demo testi |
| DEVELOPER_PAGES | REVALIDATION_REQUIRED | Tema rehberi mevcut. API ve UI taslak |
| CORPORATE_PAGES | REVALIDATION_REQUIRED | Kariyer ve basın yayıma kapalı |
| BLOG_SYSTEM | PASS | İki özgün yazı, liste ve detay sayfaları |
| LEGAL_CONTENT_READINESS | BLOCKED | Dört taslak, onay yok |
| TURKISH_LOCALIZATION | PASS | Türkçe kök, dil ve rota kontrolü |
| ENGLISH_LOCALIZATION | PASS | /en/ altında eşleşen yollar ve geçiş testi |
| RESPONSIVE_VALIDATION | PASS | browser.json, 120 rota × 10 genişlik, yatay taşma yok |
| ACCESSIBILITY_VALIDATION | REVALIDATION_REQUIRED | İlk region ve heading-order bulguları düzeltildi. 25 axe taramasında sıfır ihlal. Manuel WCAG kabulü bekliyor |
| FORM_LOCAL_VALIDATION | PASS | unit.log ve requests.json. Doğrulama 200, hatalı veri 422, köken 403, sınır 429 |
| FORM_DELIVERY_INTEGRATION | BLOCKED | Sağlayıcı ve teslim sözleşmesi yok |
| ANALYTICS_READINESS | REVALIDATION_REQUIRED | İzin koşullu adaptör var. Dış sağlayıcı ve gerçek dönüşümler yok |
| SEO_VALIDATION | FAIL | Kanonik URL, hreflang, başlık, site haritası mevcut. Lighthouse 69. Tek başarısız SEO denetimi is-crawlable, önizleme noindex |
| SECURITY_VALIDATION | REVALIDATION_REQUIRED | Başlık ve form kontrolleri geçti. Bağımlılık taraması, vekil ve TLS kontrolleri bekliyor |
| PERFORMANCE_VALIDATION | REVALIDATION_REQUIRED | Ana sayfa laboratuvar ölçümü aşağıda. Saha INP yok |
| PRODUCTION_BUILD | PASS | production.json, üç modda 104 HTML ve taslak dışlama testi |
| AUTOMATED_TESTS | PASS | 17/17 birim testi. TypeScript, biçim kontrolü, Chrome menü ve form testleri |
| VISUAL_ACCEPTANCE | REVALIDATION_REQUIRED | 50 tam sayfa görüntüsü. 8 karşılaştırmanın 3’ü bayt düzeyinde, 8’i piksel toleransında geçti. Edge engelli |
| ASSET_LICENSE_VALIDATION | REVALIDATION_REQUIRED | Assets.md ve lisanslar dahil. Yayın hakları ayrıca incelenmeli |
| PACKAGE_INTEGRITY | PASS | SHA256SUMS ile paket içi karşılaştırma |
| LOCAL_ACCEPTANCE | REVALIDATION_REQUIRED | Chrome ve çevrimdışı akışlar geçti. Edge açılamadı, Firefox ve Safari NOT_RUN |
| STAGING_DEPLOYMENT | NOT_RUN | Harici dağıtım yapılmadı |
| DOMAIN_CONFIGURATION | NOT_RUN | DNS değiştirilmedi |
| PRODUCTION_RELEASE | BLOCKED | Entegrasyonlar, kabul ve yayın yetkisi bekleniyor |

## Ana sayfa laboratuvar ölçümü

| Chrome Lighthouse | Performans | Erişilebilirlik | İyi uygulamalar | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Masaüstü | 100 | 100 | 100 | 69 | 0,49 sn | 0,00088 |
| Mobil | 100 | 100 | 100 | 69 | 1,66 sn | 0,00154 |

Her ayar için bir yerel ölçüm alındı. Saha deneyimini temsil etmez. Ham Lighthouse çıktıları desktop.json.gz ve mobile.json.gz içindedir. browser.json dosyasında rota başına HTML ve yüklenen kaynak boyutları, genişlik sonuçları ve erişilebilirlik bulguları bulunur. Temsilî sayfalar elle incelendi. Tüm görseller için insan onayı alınmadı.
