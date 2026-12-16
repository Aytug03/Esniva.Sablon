export type Page = {
  path: string;
  title: string;
  summary: string;
  steps: string[];
  draft: boolean;
};
export function content(en: boolean) {
  const tr = (a: string, b: string) => (en ? b : a);
  // path | TR title | EN title | TR lead | EN lead | TR sequence | EN sequence
  const data = `
|Esniva Technologies|Esniva Technologies|Mağazanızı kurmak, yönetmek ve büyütmek için geliştirdiğimiz Esniva Platform’u sektörünüze uygun vitrinlerle keşfedin.|Explore the storefronts of Esniva Platform, designed to help you build, manage and scale your digital business.
platform|Esniva Platform|Esniva Platform|Ürünün katalogdan müşterinin sepetine uzanan yolunu tek bir mağaza deneyiminde birleştiriyoruz. İlk olarak vitrinleri deneyebilirsiniz.|We’re bringing the journey from catalog to cart into one store experience. Start with a working storefront preview.
platform/storefront|Mağaza vitrini|Storefront|Ürünlerinizi müşterinizin gözünden inceleyin. Telefonda bir beden seçin, favorilere ekleyin ve masaüstündeki ürün sunumuyla karşılaştırın.|Explore your products as a shopper. Pick a size on mobile, save a favorite and compare the product presentation on desktop.|Sektörünüze uygun temayı açın/Bir ürün seçeneği belirleyin/Örnek sepette tutarı kontrol edin|Open a theme for your industry/Choose a product option/Review the total in the sample cart
platform/catalog|Ürün kataloğu|Product catalog|Bir ceketi kumaşıyla, bir bilgisayarı belleğiyle anlatın. Tema örneklerinde kategoriye göre değişen ürün bilgilerini keşfedin.|Show the fabric of a coat or the memory of a computer. Explore how product details change across categories.|Kategori seçin/Özellikleri filtreleyin/Ürün detayını açın|Select a category/Filter attributes/Open the product detail
platform/store-management|Mağaza yönetimi|Store management|Mağaza ekiplerinin günlük kararlarını tek çalışma alanında toplamak istiyoruz. Yönetim paneli henüz önizlemeye açık değil.|We aim to bring daily store decisions into one workspace. The management console is not open for preview.|Mağaza profili/Katalog kontrolü/Yayın incelemesi|Store profile/Catalog review/Publication review
platform/inventory|Stok yönetimi|Inventory|Bir ürünün her bedenini ayrı takip etmek, stokta olmayan seçenekleri fark etmeyi kolaylaştırır. Planlanan akış varyant düzeyinde başlar.|Tracking sizes separately helps identify unavailable options. The planned workflow starts with individual variants.|Varyant seçimi/Mevcut adet/Kritik stok incelemesi|Variant selection/Available units/Low stock review
platform/orders|Siparişler|Orders|Sipariş hazırlayan ekibin hangi ürünün hangi pakete ait olduğunu görebileceği bir akış tasarlıyoruz.|We’re designing a workflow that helps fulfillment teams match items to packages.|Sepet özeti/Hazırlık/Teslimat durumu|Cart summary/Packing/Delivery status
platform/payments|Ödeme altyapısı|Payments|Önizleme mağazalarında ödeme alınmaz. Ödeme sağlayıcıları ve desteklenen pazarlar doğrulandıktan sonra açıklanacak.|Preview stores do not take payments. Providers and supported markets will be announced after verification.|Tutar kontrolü/Sağlayıcı seçimi/Sonuç kontrolü|Amount review/Provider selection/Result review
platform/customers|Müşteriler|Customers|Müşteri hizmetleri için sipariş bağlamını korurken gereksiz kişisel verileri sınırlandırmayı hedefliyoruz.|Our goal is to give support teams order context while limiting unnecessary personal data.|Talep/Sipariş eşleştirme/Destek yanıtı|Request/Order matching/Support response
platform/security|Güvenlik|Security|Bu önizleme mağaza arka ucundan bağımsız çalışır. Demo siparişleri ticari işleme dönüşmez. Yalnızca örnek veri kullanın.|This preview runs independently from the commerce backend. Demo orders are not transactions. Use sample data only.|Yerel doğrulama/Sınırlı veri/İzole önizleme|Local validation/Minimal data/Isolated preview
platform/integrations|Entegrasyonlar|Integrations|Stok ve sipariş sistemlerini bağlamadan önce veri sahipliğini belirleyin. Henüz doğrulanmış bir bağlayıcı listesi yok.|Decide which system owns each record before connecting stock and order tools. A verified connector list is not yet available.|Kaynak sistem/Alan eşleştirme/Hata yönetimi|Source system/Field mapping/Error handling
solutions|İşletmenize göre çözümler|Solutions for your business|Satış biçiminize uygun bir mağaza akışı seçin. Her öneriyi örnek ürünlerle sınayın.|Choose a storefront flow to match how you sell. Test each approach with sample products.
solutions/small-business|Yeni işletmeler|New businesses|Küçük bir ürün grubuyla başlayın. Müşterinin ilk bakışta fiyatı, seçenekleri ve sepete ekleme adımını bulabildiğini kontrol edin.|Start with a small range. Check that shoppers can find prices, options and the cart at a glance.|İlk koleksiyon/Beden seçimi/Sepet|First collection/Size selection/Cart
solutions/growing-business|Büyüyen markalar|Growing brands|Katalog genişledikçe alışverişin başlangıç noktası değişir. Koleksiyonlardan kategori filtrelerine geçişi test edin.|As the catalog grows, shoppers need different entry points. Test the path from collections to filters.|Koleksiyon/Kategori/Filtreleme|Collection/Category/Filtering
solutions/enterprise|Kurumsal ekipler|Enterprise teams|Birden çok mağaza için ortak tasarım kararlarını ve mağazaya özel gereksinimleri ayrı değerlendirin. Kurumsal kurulumlar henüz sunulmuyor.|Separate shared design decisions from individual store needs. Enterprise deployments are not yet available.|Marka kuralları/Erişim ihtiyaçları/Kabul planı|Brand guidelines/Access needs/Acceptance plan
solutions/retail|Perakende|Retail|Mağazada yan yana incelenen ürünleri çevrimiçi karşılaştırın. Teknik tabloların nasıl okunduğunu Voltex’te deneyin.|Compare products online as you would in store. Try reading technical tables in Voltex.|Ürün arama/İki ürün seçimi/Karşılaştırma|Product search/Select two items/Compare
solutions/b2b|Toptan ticaret|B2B commerce|Ürün koduyla aramadan toplu sipariş taslağına kadar satın alma sürecini AXIOM’da inceleyin. Taslaklar gönderilmez.|Explore purchasing from SKU search to a bulk order draft in AXIOM. Drafts are not sent.|Stok kodu/Adet/Teklif taslağı|SKU/Quantity/Quote draft
solutions/agencies|Dijital ajanslar|Digital agencies|Müşterinizle aynı mağazayı iki ekran boyutunda inceleyin. Görsel kararları gerçek ürün kartları üzerinden alın.|Review a storefront with your client across two screen sizes. Discuss design choices using real product cards.|Tema seçimi/Mobil inceleme/Müşteri sunumu|Theme selection/Mobile review/Client presentation
themes|Tema koleksiyonu|Theme collection|Sektörünüzü seçin, vitrinleri karşılaştırın ve örnek mağazaları deneyin.|Choose your industry, compare storefronts and explore sample shops.
developers|Geliştiriciler|Developers|Vitrin yapısının temelinde tema kaydı, katalog ve sayfa bileşenleri var. İlk örneği bir tema manifestosu üzerinden inceleyin.|A theme registry, a catalog and page components underpin the storefront. Start with a theme manifest.
developers/documentation|Tema rehberi|Theme guide|Her temanın manifestosu sürümünü, uyumluluk bilgisini ve sayfa bölümlerini tanımlar. Aşağıdaki alanlar AUREL’in gerçek önizleme kaydından alınmıştır.|A manifest declares the version, compatibility and sections of each theme. These fields come from the AUREL preview manifest.|Kimliği doğrulayın/Sürümü karşılaştırın/İki cihazda test edin|Verify the ID/Compare versions/Test on two devices
developers/api|API sözleşmeleri|API contracts|Kamuya açık bir API sözleşmesi doğrulanmadı. Tema manifestosu yalnızca yerel bir veri modelidir.|No public API contract is verified. The theme manifest is a local data model only.
developers/ui|Esniva.UI|Esniva.UI|Bileşen kütüphanesi için dağıtım ve sürüm bilgileri bekleniyor.|Distribution and version details are pending.
developers/integrations|Bağlantı planı|Integration planning|Önce kayıt sahibini ve güncelleme yönünü belirleyin. Çakışan stok değişikliklerinde hangi kaynağın geçerli olduğunu belgeleyin.|Identify the record owner and update direction first. Document which source wins when stock updates conflict.
about|Esniva Technologies hakkında|About Esniva Technologies|Esniva, dijital ticaret için yazılım geliştiren bir teknoloji girişimidir. İlk çalışmalarımız, farklı sektörlerin ürünlerini internette nasıl sunduğuna odaklanıyor.|Esniva is a technology startup building software for digital commerce. Our first work focuses on how different industries present products online.
vision|Vizyonumuz|Our vision|Bir giyim mağazasıyla endüstriyel bir tedarikçi aynı yazılımı kullanırken kendi satış dilini koruyabilmeli. Ortak altyapı ve özgün vitrinler bu hedefin iki parçası.|A fashion store and an industrial supplier should share software while keeping their own sales language. Common foundations and distinct storefronts serve that goal.
technology|Teknoloji|Technology|Temalar ortak ürün modelini farklı gezinme, filtre ve detay bileşenleriyle sunar. Kurumsal sayfalar ise mağaza servislerine bağlanmadan derlenir.|Themes present a shared product model through different navigation, filters and detail views. Corporate pages build without commerce services.
careers|Kariyer|Careers|Doğrulanmış açık pozisyon bulunmuyor.|No verified vacancies are listed.
press|Basın|Press|Onaylı basın kiti bekleniyor.|An approved press kit is pending.
brand|Marka|Brand|Esniva simgesi kaynak dosyadaki özgün oranlarıyla kullanılır. Bu önizlemede Manrope yazı ailesi ve orman yeşili tonları kullanıldı.|The Esniva mark retains its source proportions. This preview uses Manrope and a forest green palette.
pricing|Fiyatlandırma|Pricing|Paketler ve ücretler henüz açıklanmadı. Değerlendirme için mağaza sayınızı, katalog büyüklüğünüzü ve entegrasyon ihtiyaçlarınızı belirleyin.|Plans and prices have not been announced. Prepare your store count, catalog size and integration needs for a discussion.
demo|Demo talebi|Request a demo|Görüşmede incelemek istediğiniz mağaza akışını tarif edin.|Describe the store journey you would like to explore.
contact|Satış ekibiyle iletişim|Contact sales|Mağazanızla ilgili sorunuzu ve önceliğinizi paylaşın.|Describe your store and the question you want to address.
partners|İş ortaklığı|Partnerships|Ajansınızın veya teknoloji ekibinizin katkısını anlatın.|Tell us how your agency or technology team could contribute.
launch|Esniva lansmanı|Esniva launch|Planlanan lansman tarihi 1 Ocak 2027. Ürün erişimi ayrıca duyurulacak.|The planned launch date is January 1, 2027. Product access will be announced separately.
resources|Kaynak merkezi|Resources|Tema kılavuzları, mühendislik notları ve ürün değişiklikleri.|Theme guides, engineering notes and product updates.
changelog|Ürün günlüğü|Changelog|Storefront 1.0.0-alpha.1 önizlemesi on sektör temasını içeriyor. AUREL örneğinde kampanya bağlantısı ve Yeni ürünler seçkisi bulunuyor.|Storefront 1.0.0-alpha.1 previews ten industries. AUREL includes a promotion link and a New arrivals selection.
help|Yardım|Help|Temalar sayfasında sektör seçin. Bir tema açın, cihaz görünümünü değiştirin ve mağaza demosunda örnek ürünlerle gezinin.|Select an industry on the themes page. Open a theme, switch devices and try the store demo with sample products.
blog|Ticaret ve mühendislik|Commerce and engineering|Mağaza tasarımı ve ürün geliştirme üzerine Esniva ekibinden notlar.|Notes on store design and product development from Esniva.
blog/variants|Beden seçimi neden sepette de görünmeli?|Why show sizes in the cart?|Bir gömleğin iki bedenini sepete ekleyin. Yalnızca ürün adı ve fotoğrafı varsa müşteri hangi satırı sileceğini bilemez.|Add two sizes of one shirt to a cart. A name and image alone don’t tell the customer which row to remove.|Ürün sayfasında beden seçimini fiyatın yakınında gösterin. Seçili seçenek klavyeyle de anlaşılabilsin./Sepette beden ve rengi ürünün adından hemen sonra tekrarlayın. Aynı ürünün farklı bedenlerini ayrı satırlarda tutun./AUREL demosunda iki beden seçip birini sepetten çıkarın. Kalan satırda doğru bedenin korunduğunu kontrol edin.|Place size selection near the price. Make the selected option clear with a keyboard too./Repeat size and color next to the product name in the cart. Keep different sizes on separate lines./Try two sizes in AUREL and remove one. Check that the remaining line keeps the right size.
blog/registry|On mağaza, tek tema kaydı|Ten stores, one registry|Tema kartlarıyla detay sayfalarını ayrı düzenlemek sürüm bilgisini hızla eskitebilir. Esniva önizlemesi iki görünümü aynı kayıttan üretir.|Editing cards and detail pages separately can leave versions out of date. Esniva generates both from a shared record.|Önce temaya sabit bir kimlik verin. Çeviri değişse bile adres aynı kalır./Görselleri bu kimlik ve cihaz adıyla eşleyin. Eksik dosyayı derleme sırasında yakalayın./Mobil önizlemeyi masaüstü görüntüsünden kırpmayın. Menü ve ürün sıralaması değişebileceği için her iki ekranı ayrı yakalayın.|Start with a stable identifier so that translating a name does not change the address./Match images to that ID and device. Catch missing files during the build./Capture mobile separately instead of cropping a desktop image. Navigation and product order may change.
legal/privacy|Gizlilik|Privacy|Taslak. Veri sorumlusu, amaçlar, alıcılar ve saklama süreleri onay bekliyor.|Draft. Controller, purposes, recipients and retention periods need review.
legal/terms|Kullanım koşulları|Terms|Taslak. Önizlemede gerçek satış yapılmaz. Kullanım ve lisans şartları onay bekliyor.|Draft. No purchases are made in this preview. Usage and licensing terms await approval.
legal/cookies|Çerezler|Cookies|Taslak. Tercihler bu tarayıcıda saklanır. Analiz sağlayıcısı bağlı değildir.|Draft. Preferences are kept in this browser. No analytics provider is connected.
legal/kvkk|KVKK aydınlatma metni|KVKK notice|Taslak. Başvuru kanalı ve işleme gerekçeleri yetkili incelemesi bekliyor.|Draft. Contact channels and processing grounds require review.
404|Sayfa bulunamadı|Page not found|Bağlantı değişmiş olabilir. Ana sayfadan devam edin.|The link may have changed. Continue from the home page.
500|Sayfa yüklenemedi|Page unavailable|Lütfen daha sonra yeniden deneyin.|Please try again later.
maintenance|Bakım sürüyor|Maintenance|Kısa süre sonra yeniden deneyin.|Please check back soon.
form-success|Talebiniz iletildi|Request delivered|Gönderim onayı alındı.|Delivery was confirmed.
form-error|Talep gönderilemedi|Delivery failed|Bilgilerinizi kontrol edip yeniden deneyin.|Check your details and try again.
`;
  return data
    .trim()
    .split("\n")
    .map((line) => {
      const [path, a, b, c, d, e = "", f = ""] = line.split("|");
      return {
        path,
        title: tr(a, b),
        summary: tr(c, d),
        steps: tr(e, f).split("/").filter(Boolean),
        draft: /^(careers|press|legal\/|developers\/(api|ui))/.test(path),
      };
    });
}
