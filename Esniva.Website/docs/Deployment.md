# Yayın rehberi

Yerel, staging ve production için ayrı yapılandırma kullanın. .env.example örnektir, otomatik okunmaz. PowerShell ile ortam değişkeni ayarlanabilir. Üretim artefaktını ayrı kopyada oluşturun.

```powershell
$env:STAGE = 'production'
$env:MODE = 'PRE_LAUNCH'
$env:INDEX_APPROVED = 'no'
node scripts/build.ts
```

PRE_LAUNCH duyurusu ve geri sayımı 1 Ocak 2027 İstanbul gece yarısında kapanır. LAUNCH ve POST_LAUNCH aynı onay sınırlarını korur, otomatik satış veya giriş açmaz. SIGN_IN_URL ve DEMO_ORIGIN yalnızca doğrulanmış HTTPS adresleri için derleme zamanında ayarlanır. INDEX_APPROVED yalnızca içerik ve yayın onayıyla yes yapılır. Taslakları dışarıda bırakmak için STAGE=production zorunludur.

**Önerilen kurulum** Dockerfile bağımsız Node sunucusunu üretir. TLS, tek yetkili ters vekil üzerinde sonlandırılır. Uygulama portunu internete açmayın. Vekil gelen X-Forwarded-Proto değerini kendisi yazmalı ve Host alanını esniva.com.tr olarak doğrulamalıdır. Servis düz HTTP ve diğer alan adlarını kanonik adrese yönlendirir. Çoklu sunucularda istek sınırlamasını uç katmana taşıyın. / ve /en/ yanıtlarını, 404 durumunu, kaynak hatalarını ve 5xx oranını izleyin. Form içeriğini kaydetmeyin.

Statik hosting yalnız tanıtım sayfalarında daha az bakım gerektirir. Formlar için ayrı işlev ve başlık kuralları ister. Sunucusuz işlevlerde oran sınırı ortak depo gerektirir. Mevcut Node sürümü tek konteynerde doğrulamayı ve statik sayfaları birlikte taşır. CSS ve JS dosyaları içerik özetli, metin yanıtları gzip desteklidir.

Staging ortamında noindex, IP erişim kısıtı ve sentetik test girdileri kullanın. Kimlik, CRM, hukuki onaylar, tarayıcı testleri, bağımlılık taraması ve alan adı doğrulaması tamamlanana kadar yayımlamayın. Son başarılı değişmez imajı ve yapılandırmasını tutun. Sorunda önceki imaja dönüp aynı HTTP kontrollerini çalıştırın. CI iş akışı yalnız doğrulama içindir. Hiçbir harici dağıtım yapılmadı.
