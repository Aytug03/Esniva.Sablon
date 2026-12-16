# Lisans ve varlık envanteri

[Makine tarafından okunabilen kayıt](assets.json) dosya adlarını, boyutları, kaynağı ve SHA-256 özetlerini içerir. `node scripts/inventory.mjs` çalıştırıldığında yerel görsel dosyaları çözümlenerek liste ve çalışma zamanı lisans kopyaları yeniden üretilir.

| Varlık | Menşei | Kapsam |
|---|---|---|
| public/media/*/c0 | Bu çalışma için ImageGen ile üretilen ana kampanyalar | 10 kompozisyon |
| public/media/*/c1 ve c2 | Her sektör için oluşturulan ikili fotoğraf setlerinden ayrıldı | 20 ek kampanya |
| public/media/*/p0–p29 | Bu çalışma için ImageGen ile üretilen ürün fotoğraf dizilerinden ayrıldı | 300 ürün. Her temanın 0, 5, 10, 15, 20 ve 25 numaralı ürünleri için daha büyük set kullanıldı |
| *-sm, *-md | Yerel Sharp ile mağaza için kodlanan boyutlar | Kampanyalarda AVIF ve WebP, ürünlerde WebP. Toplam 480 medya dosyası |
| themes/*/previews/*.jpg | Gerçek yerel SSR önizlemesinden Playwright ile yakalanan Chrome ekranları | 100 referans. Dosya bazında kanıt reports/qa-capture.json içinde |
| public/previews/* | Ana sayfa yakalamalarının vitrin kopyaları | 20 kopya, ayrı kabul kanıtı sayılmaz |
| public/esniva.svg | Bu vitrin için çizilen geçici stilize E simgesi | Kurumsal logo onayı yok |
| Fontsource Variable | On bir yerel font ailesi | Dağıtım metinleri licenses/ altında |
| React, React DOM, Scheduler, Lucide React | npm paket kilidindeki sürümler | Çalışma zamanı lisansları licenses/ altında |

Uzak görsel CDN'i veya kopyalanmış mağaza şablonu kullanılmadı. ZIP'te derlenmiş türevler yerine kaynak uygulama ve yerel medya taşınır. Paket bağımlılıklarının sürüm, indirme adresi ve integrity alanları package-lock.json ile izlenir.

Üretilmiş demo medyası için üçüncü taraf marka, kişilik, tasarım hakkı veya özgünlük konusunda bağımsız hak incelemesi yapılmadı. Lansmandan önce mağaza sahibinin lisanslı ürün görselleri ve gerçek marka dosyaları ile değiştirilmesi veya ticari kullanım onayının belgelenmesi gerekir. Kaynak kod için açık kaynak lisansı tanımlanmadı. Ticari dağıtım koşulları Esniva tarafından belirlenmelidir.

