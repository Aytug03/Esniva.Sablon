# Mimari ve içerik yönetimi

## Sınırlar

Kurumsal sayfalar Node 24'te doğrudan TypeScript çalıştıran statik bir üreticiyle derlenir. Astro ve React için yeni bir kurulum gerekmedi. Mağaza uygulaması React kullanır, ancak kodu kurumsal sayfalara girmez. Tarayıcı düzen ve içeriği statik HTML olarak alır. Menü, sekme, filtre, sayaç ve form davranışları tek bir ertelenmiş betikte çalışır. Sunucu yalnızca statik yanıtlar ve doğrulama sağlar. Veritabanı, oturum ve kimlik sistemi yoktur.

İncelenen kaynaklar Themes içindeki public/esniva.svg, themes/registry.ts, on theme.manifest.json, public/previews, docs/Assets.md ve dist/Esniva.html dosyalarıdır. Ekli index.html bir Vite giriş şablonudur. Bağımsız kurumsal sitenin kendi giriş dosyası vardır. Platform yönetim uygulaması, Esniva.UI, resmi marka filmi, onaylı sosyal hesaplar ve API sözleşmeleri sağlanmadı. Yönetim, stok, sipariş ve müşteri ekranlarında kavramsal akışlar kullanıldı.

## İçerik düzenleme

1. src/content.ts satırlarında alanları dikey çizgi ile ayırın. Sıra adres, Türkçe başlık, İngilizce başlık, Türkçe özet, İngilizce özet, Türkçe adımlar ve İngilizce adımlardır. Adımlar eğik çizgi ile ayrılır. Yalnızca güvenilir düz metin kullanın. İçerik deposuna HTML veya kullanıcı girdisi eklemeyin.
2. Yeni bir yazı için blog/ ile başlayan sabit bir adres tanımlayın. Özet arama sonucunda görünür. Yayın onayı olmayan içeriği draft kuralına ekleyin. Taslaklara menü bağlantısı vermeyin. Otomatik yayın tarihi yoktur.
3. src/themes.ts içindeki Theme kaydına benzersiz kimlik, ad, iki dilde sektör ve özellikler, sürüm ve Foundation sürümü ekleyin. public/images altına kimlik-desktop.webp, kimlik-mobile.webp ve kimlik-small.webp ekleyin. Canlı demoyu ayrıca dağıtın. Tema kaydı ile ayrı demo paketi aynı sürüme ait olmalıdır.
4. src/config.ts menü gruplarını ve yayın tarihini belirler. scripts/build.ts içindeki gezinme, üst alan, sekmeler, form ve alt alan fonksiyonlarını ortak kullanın. Yeni yerelleştirmeler için mevcut iki dilli veri yapısını ve çeviri yardımcılarını genişletin.
5. src/style.css renk, yazı tipi, boşluk, gölge ve katman değerlerini tanımlar. Koyu orman yeşili metin ve arka planlarda, açık yeşil vurgularda kullanılır. Dar ekranlarda menü ayrı açılır. Hareketler reduced-motion tercihini izler.
6. Derleyip testleri çalıştırın. Kaynak envanteri ve dağıtım özetini yenileyin.

## İletişim ve ölçüm

POST /requests yalnızca doğrular. Uygun istek için valid=true ve delivered=false döner. İletişim girdileri dosyaya yazılmaz. Üretimde onaylı veri işleme metinleri, doğrulanmış teslim adaptörü ve sağlayıcı teslim kanıtı olmadan başarı ekranına yönlendirme eklemeyin. Oran sınırı tek süreç içindir.

src/client.js içindeki event işlevi yalnızca production aşamasında ve kullanıcı izin verdiyse window.esnivaAnalytics işlevini çağırabilir. Kişi bilgisi veya sorgu parametreleri taşınmaz. Sayfa, ürün, tema, önizleme, CTA, dil ve demo başlangıcı olayları bulunur. Teslim olayları ve film oynatma gerçek entegrasyon bekler. Analiz sağlayıcısı yoktur.
