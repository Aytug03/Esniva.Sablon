# Esniva SSR Integration Guide

## Yayın gövdesi ve eşleme

`themes/shared/platform.ts` mevcut doğrulayıcılardan geçmiş bir tema gövdesini bekler. Mevcut kodları değiştirmemek için aşağıdaki eşleme önerildi. Platformun mevcut görünümünü otomatik değiştirmez. Paket etkinleştirmesi açık bir sürüm kararı olmalıdır.

| Paket kimliği | Mevcut themeCode |
|---|---|
| aurel | fashion |
| voltex | electronics |
| forma | lifestyle |
| lumea | editorial |
| verdant | modern |
| velora | luxury |
| stride | boutique |
| little-bloom | minimal |
| nexora | marketplace |
| axiom | default |

`tests/collection.test.tsx` yerel platform verildiğinde her manifestin defaults nesnesini decodeBootstrap, themeVisual ve compositionFor ile sınar. 300 ürünün üç alanlı izdüşümü decodeProduct ve route doğrulamasından geçer. Aktif platform sunucusu ve veri tabanı bu test sırasında başlatılmaz.

## Sunucu tarafında izlenecek sıra

1. Host'u platformun kendi config ve resolveHost mekanizmasıyla sınırlandırın. Sunucu yanıtını decodeRoute ile doğrulayın. Sorgu veya tarayıcıdan tenant kimliği almayın.
2. İzinli yola karşılık gelen yayımlanmış içeriği platform istemcisiyle okuyup decodeBootstrap kullanın. Header, footer ve page bloklarını o sözleşmeye göre ayrı okuyun. Ek manifest alanlarını yayımlanmış theme body içine eklemeyin.
3. `selectPublished(bootstrap.theme)` ve `loaders[id]()` ile izinli modülü seçin. `resolveSettings` için published alanına doğrulanmış renk ve font bilgilerini geçin. Varsayılan görsel kimlik ile mağaza tarafından yayımlanan renkler farklı olabilir.
4. GET sonuçlarını sunucuda doğrulayın. Mevcut liste sözleşmesi sayfa başına 20 öğeyi temel alır. Yerel vitrin sayfa büyüklüklerini sunucu kontratına taşımayın. Eksik içerik için yetkili medya ve kategori kaynağı belirlenene kadar mevcut platformun eksik medya gösterimini koruyun.
5. React renderer için yeni bir entegrasyon katmanı gereklidir. `tests/ssr.tsx` salt render örneğidir. `theme.catalog` yerel örnek adaptörünü, mağaza kataloğuna göre doğrulanmış sunucu verisinden beslenen bir adaptörle değiştirin. Her istek için yeni nesne ve ayrı React ağacı oluşturun. İstemciye yalnızca yayımlanabilir alanları gönderin. Uygulamanın yerel /tema önekini gerçek host yönlendirmesinden ayırın.
6. Aynı başlangıç verisiyle hydrate edin. HTML ve hesap yanıtlarını paylaşılan önbelleğe almayın. Kamuya açık önbellek gerekiyorsa tenant, yayın sürümü, dil, para birimi ve yol temelinde ayrı anahtarlar tanımlayın. İstekler arası mutable mağaza nesnesi tutmayın.
7. Yerel ödeme ve hesap ekranlarını gerçek servis bağlantısı olmadan yayımlamayın. Kimlik yönlendirmesi, yetkilendirme, sepet doğrulama, sipariş ve ödeme sağlayıcısı platformun mevcut güvenlik kararlarına bağlıdır. Platformda yalnızca izin verilen sayfaları etkinleştirin.
8. `origin` güvenilir HTTPS mağaza kökünden gelirse canonical, Open Graph görsel adresi ve JSON-LD üretilir. Yerel demo varsayılan olarak noindex,nofollow kullanır, canonical ve JSON-LD vermez. Gerçek ürün kaynağı doğrulanmadan teklif, stok veya yorum eklemeyin. Yayın öncesi robots, hreflang, URL eşlemesi ve sayfa durum kodlarını doğrulayın.

## Esniva.UI sınırı

Kök düğüm `data-es-ui="storefront"` taşır. Platformun özel 0.5.0-rc.3 bileşen çalışma zamanı native dialog ve data-esui-tabs işaretlemesini yönetebilir. Burada React kendi sekmelerini ve dialog yaşam döngüsünü yönetir. Platforma taşınırken aynı kontrolü iki ayrı yöneticiye bağlamayın. Profil CSS'ini aktif mağaza üreticisiyle ayrıca derleyip çakışmaları test edin.

Mevcut sunucu /, /products, /products/:slug ve /pages/:slug yollarını sınırlar. Yerel ek sayfalar veya query parametreleri API desteği göstermez. Gerçek navigasyon, CI ve operasyon kabulü tamamlanmadan otomatik devreye alma yoktur.

