# Açık konular ve önceki test bulguları

## Yayın öncesi

- Uygulama bir alfa önizlemesidir. Gerçek tenant çözümlemesi, katalog okuma, stok, fiyat, indirim, kargo, vergi, oturum, ödeme, sipariş ve müşteri verileri ile uçtan uca çalıştırılmadı. Özel backend deposunda değişiklik yapılmadı.
- Mevcut tema kodlarını kullanma önerisi ve paket manifesti için platform ekibi onayı gerekir. Ana sayfa bileşenleri ve görsel sistemler ayrı modüllerdir. Ortak sayfa bileşenleri kullanıldığından dağıtım ortak çalışma zamanını gerektirir.
- Önizleme özelinde sayfa yenilenince mağaza durumu kaybolur. Vitrin favorileri tarayıcıda tutulur. Örnek hesap ve sipariş bilgileri kurgusaldır. Adres formu Türkiye örneğine göre beş haneli posta kodu kullanır. Dil ve para birimi seçimi ülke veya ödeme sağlayıcısı yapılandırması yapmaz.
- TRY fiyatlardan USD, EUR, GBP gösterimi sırasıyla 40, 46 ve 53 sabit örnek bölenlerini kullanır. Gerçek kur ve varyant bazlı fiyat uygulanmaz. Stok doğrulaması yoktur. Birincil ürün fotoğrafı seçenekle değişmez. İkinci galeri görseli bir kampanya bağlamıdır.
- Harici font/görsel isteği yoktur. 60 öne çıkan ürünün görselleri 512 piksel, diğer 240 ürün yaklaşık 223 piksel genişliğindedir. Yakınlaştırmada ayrıntı kaybı, bazı ürünlerde sıkı kadraj ve görsel ile örnek ürün niteliği arasında fark olabilir. Yetkili katalog medyası, marka, güvenlik bilgileri, bakım önerileri, yasal metinler ve lisanslar kullanıcıya yayımlanmadan gözden geçirilmelidir.
- Apple Safari ve fiziksel mobil cihaz çalıştırılmadı. Playwright WebKit ayrıca raporlanır. Otomatik axe testi ekran okuyucu, manuel odak sırası, görsel denetim veya WCAG 2.2 AA belgesi sağlamaz. Özel renkler ve uzun mağaza içerikleri için ayrıca regresyon kontrolü gerekir.
- İndekslenmeyen demo ortamının SEO skoru hedefin altındadır. Üretim URL'leri ve içerik olmadan indeksleme açılmadı. Yerel Lighthouse değerleri tekil laboratuvar ölçümleridir. Gerçek kullanıcı INP ve saha metrikleri yoktur.
- Görsel regresyon aynı sürümün ikinci oturumuyla karşılaştırılır. Ayrı bir tasarım ekibinin ticari kalite onayı alınmadı. Büyük katalog, yük, güvenlik, tenantlar arası gerçek ağ/önbellek izolasyonu ve felaket kurtarma sınanmadı.

## Düzeltmelerin izi

| Bulgu | Yapılan işlem ve kanıt |
|---|---|
| İlk SSR testinde Vite modül çalıştırıcısı erken kapandı | Modüller test kaydından önce yükleniyor. İlk günlük reports/first-unit.log, tekrar reports/unit.log |
| İlk mobil kontrollerde kontrast, Aurel görsel odağı ve ürün keskinliği | Renkler ve mobil kadraj değişti. 60 büyük ürün görüntüsü eklendi. Son yakalamalar ve axe ayrıntıları reports/qa-capture.json içinde |
| Pilot ölçümde robots.txt HTML dönüyordu, mobil tarayıcılar büyük kampanya dosyasını istiyordu | Metin yanıtı ve 832 piksel AVIF seçeneği eklendi. Kısmi pilot günlükleri reports/perf-pilot.log ve reports/qa-history altında |
| İlk vitrin testinde boş sayfa başlığı, Stride'da büyük harf farkı | Başlık tek React metin düğümü olarak düzeltildi. Stride çeviri testi CSS dönüşümünden bağımsız kaynak metni okur. İlk kayıt reports/qa-history/special-initial.json, güncel sonuç reports/special.json |

