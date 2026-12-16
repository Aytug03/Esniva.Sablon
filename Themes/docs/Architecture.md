# Teknik mimari ve kaynak keşfi

## İncelenen sürüm

13 Aralık 2026 tarihinde yerel Documents/Esniva.Platform kaynakları salt okunur incelendi. Bu çalışma ayrı bir klasörde yürütüldü.

| Kanıt | Gözlem ve uygulama kararı |
|---|---|
| Esniva.Platform.slnx, backend/src/Esniva.Infrastructure/Esniva.Infrastructure.csproj, infra/compose.yaml | .NET 10, MySql.EntityFrameworkCore 10.0.12 ve mysql:8.4 tanımı mevcut. Bu pakette veri tabanı ve servis gereksinimi yok. |
| backend/src/Esniva.Application/Catalog/StorefrontCatalog.cs | Ürün özetinde Id, Name, Slug bulunuyor. Varyantın fiyatı, para birimi ve stok alanı ayrı. Medya, zengin ürün alanları ve seçenek etiketleri yerel demoda tutuluyor. |
| frontend/admin/package.json | React 19, TypeScript, Vite, oidc-client-ts ve özel UI paketi kullanılıyor. Kimlik servisinin canlı yapılandırması sınanmadı. |
| frontend/storefront/package.json, server/main.mjs, server/render.mjs | Aktif giriş Node SSR foundation 0.1.0. src/app altında boş dosyalar var. Next.js veya Vite'ın canlı mağaza sunucusunda kullanıldığı varsayılmadı. |
| server/policy.mjs, themes.mjs, compositions.mjs | On izinli kod, beş alanlı yayın gövdesi, doğrulama ve sabit profil seçimi var. Yeni manifest biçimi paket içi geçici tanımdır. |
| storefront/esniva-ui.config.json ve admin/vendor/esniva-ui-0.5.0-rc.3.tgz | Platformun kullandığı kapsamlı CSS üreticisi ve mountComponents kök sözleşmesi incelendi. Masaüstündeki rc.2 ile ayrı geliştirme ağacındaki 0.6.0-alpha.2 sürümleri farklı. Özel tgz pakete kopyalanmadı. |

## Çalışma modeli

Vitrin `showcase/Showcase.tsx` kendi stilleri ve yalnızca vitrine ait kaydedilenler listesiyle çalışır. Yerel ölçüm JSON'u dışında bir servise bağlanmaz. Mağaza kodu istek yolundaki izinli modüle göre dinamik yüklenir. Derleme ortak CSS ve modül bazlı JS parçaları üretir.

- **Bağımsız modül** her temada manifest, giriş, kendi fotoğrafları, katalog adaptörü, ana kampanya bileşeni, metin, token ve stil dosyaları içerir. Paylaşılan bağımlılıklar nedeniyle tek başına bir alt dizinin kopyalanması yeterli olmaz.
- **Sunum** katmanında `Store.tsx` tek mağaza oturumunu oluşturur. `shop.tsx` bağlamı, yerel bağlantıyı, resmi ve kartları sağlar. `navigation.tsx` arama ve yerel HTML dialog kullanır. `Home.tsx` bölüm sırasını uygular. `Catalogue.tsx` filtre, karşılaştırma, teklif, detay ve galeriyi yönetir. `Flows.tsx` hesap, satın alma ve içerik sayfalarını seçer.
- **Veri** katmanında `themes/*/demo/catalog.ts` her dil için yeni bir katalog üretir. Bir SKU'nun seçenek dizinleri sepet satırını ayırır. Canlı fiyat, vergi veya stok garantisi yoktur. Arama, sıralama ve sayfalama bellekteki 30 kayıt üzerinde çalışır.
- **Durum** her mağaza örneğine aittir. Tenant ve tema değişince React anahtarı değişir. Sepet, favoriler, kayıtlı örnek adresler, karşılaştırma ve tamamlanan işlem bellekte tutulur. Sayfa yenileme oturumu sıfırlar. Vitrin favorileri bu akıştan ayrıdır.
- **SSR** yerel HTTP sunucusunda Vite'ın iki çıktısını kullanır. HTML yanıtları private, no-store taşır. İçerik sunucuda üretilir, ilk istemci render'ı aynı yol ve dil ile başlar. Gzip, parmak izli derleme dosyaları ve yerel fontlar kullanılır.
- **Erişilebilirlik** odak halkası, içerik atlama, gerçek bağlantılar, başlık hiyerarşisi, etiketli alanlar, Escape ile kapanan dialog, ok tuşlu sekmeler, azaltılmış hareket ve bildirim bölgesi içerir. Otomatik analiz elle incelemenin yerini tutmaz.

Tasarım ayrımları görsel sahne, ana sayfa bölüm sırası, navigasyon yoğunluğu, kart biçimi, detay alanı ve ticaret işlevlerinde uygulanır. Ortak hesap, yasal ve satın alma sayfaları paylaşılan şablonlardan token alır. Her tema için ayrı backend veya ödeme kodu üretilmedi.

