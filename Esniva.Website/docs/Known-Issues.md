# Açık konular

- Site bağımsız yerel önizlemedir. Domain, DNS, TLS, CDN, staging, yayın ve Search Console yapılandırılmadı. Üretim servislerine bağlanılmadı.
- Formlar yalnızca doğrulanır. CRM, e-posta, kayıt, kimlik, abonelik, film, çerez sağlayıcısı, pazarlama ve izleme servisleri bağlı değildir. Giriş düğmesi doğrulanmış URL olmadan oluşturulmaz.
- Önizlemede 120 sayfa vardır. 16 taslak üretimden çıkarılır. Üretim derlemesinde 94 içerik ve 10 sistem sayfası vardır. Yasal, kariyer, basın, UI ve API içerikleri için inceleme gerekir. Yeni dil eklenirken iki dilli şema genişletilmelidir.
- Katalog ve vitrin demo düzeyinde doğrulandı. Yönetim işlevleri, güvenlik güvenceleri ve fiyatlar ticari özellik olarak sunulmadı. Kurumsal kimlik için hazır simge dışında resmi marka dosyası sağlanmadı.
- TypeScript, Prettier biçim kontrolü ve testler doğrudan Node ile çalıştırıldı. npm.cmd bulunmadığı için npm ci, npm audit ve npm komutlarının temiz ortamda doğrulanması bekliyor. Kilit dosyası mevcut bağımlılık kayıtlarından türetildi. Otomatik kod kalitesi denetimi biçim ve tip kontrolüyle sınırlıdır.
- Edge başlatma sırasında kapandı. Firefox, Safari, fiziksel cihaz, ekran okuyucu ve saha ölçümleri doğrulanmadı. Chrome genişlik testleri fiziksel cihaz kapsamı sağlamaz.
- Lighthouse ilk çalıştırmasında Chrome başlatıcı port alamadı. Playwright ile tekrar çalıştırılan raporlar geçerlidir. Önizleme dizine kapalı olduğundan SEO hedefi karşılanmadı. Üretimde tekrar ölçün.
- Görsel regresyonda JPEG baytları yerine pikseller de karşılaştırılır. Tam eşitlik sonuçlarını regression-initial.json içerir. Çözünürlük eşit olmak şartıyla kanal farkı 25’i geçen piksel oranı %0,1 altında kabul edilir.
- Canlıya çıkmadan önce ayrı demo alanını onaylayın. Çevrimdışı sürümde form için sunucu gerekir. Doğrulama uç noktası tek süreçli bir önizleme içindir. KVKK ve veri saklama süreçleri satışa açılmadan önce incelenmelidir.
