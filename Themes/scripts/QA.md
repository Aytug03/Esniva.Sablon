# Tarayıcı doğrulaması

Proje kökünde, ayrı bir PowerShell penceresinde üretim önizlemesini başlatın. Chrome ve Edge sistem kanalları yerel kurulum gerektirir. Playwright için Firefox ve WebKit ikilileri önceden kurulmadıysa ikinci komutu çalıştırın.

```powershell
npm.cmd ci
npx.cmd playwright install firefox webkit
npm.cmd run build
npm.cmd run preview
```

İkinci bir pencerede önce mevcut görüntülerle karşılaştırın. Yeni referans kümesi üretmek istiyorsanız `capture` adımını çalıştırın. Bu adım **100 referans JPEG dosyasını günceller**. Paketle karşılaştırma yaparken önce özgün referansları koruyun.

```powershell
node scripts/qa.mjs regression
node scripts/qa.mjs compat
node scripts/qa.mjs capture
node scripts/qa.mjs regression
node scripts/qa-performance.mjs
```

Ölçümleri aynı anda çalışan başka testler olmadan alın. Sonuçları vitrine aktarmak için derlemeyi tekrarlayın. Tam koşularda JSON özetleri `reports/qa-*.json` konumuna yazılır. Başarısız ve engellenmiş eski özetler tekrar çalıştırmada `reports/qa-history` altına alınır.

## Kapsam ve sınırlar

| Komut               | Ölçüm                                                                                                                                                                                                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| capture             | Chrome'da tema başına 28 sayfa. 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 ve 2560 CSS pikselinde yatay taşma ve görünür kontrol sınırları. Ayrıca başlık, açıklama, H1, tarayıcı hataları, mobil menü, Escape, ürün seçme, sepete ekleme, adet ve örnek sipariş denetlenir.      |
| capture · axe       | axe-core ile WCAG 2.0, 2.1 ve 2.2 A/AA etiketli otomatik kurallar. Tüm sayfalar 1440, beş ana ekran ayrıca 390 pikselde. `review` alanları elle doğrulanacak kural kimliklerini gösterir. Klavye, dokunma ve ekran okuyucu kabulü ayrıca yapılmalı.                                    |
| capture · görseller | Ana sayfa, liste, ürün, dolu sepet, ödeme. 1440 × 960 ve 390 × 844, DPR 1, Türkçe, hareket azaltılmış, görünür alan JPEG. Mobil görüntüler tarayıcının dar görünümüdür. Fiziksel cihaz testi yapılmaz. Her görsel için URL ve SHA-256 kaydedilir.                                      |
| regression          | Bağımsız tarayıcı oturumundaki yeni JPEG'lerle mevcut dosyalar karşılaştırılır. En az bir renk kanalındaki farkı 20'yi aşan piksellerin oranı %0,1'i geçerse FAIL. Yeni görüntü `reports/qa-diffs` altında saklanır. İlk referans kümesinin tutarlılığı görsel tasarım onayı sağlamaz. |
| compat              | Chrome ve Edge kanalları, Playwright Firefox ve WebKit ile beş ana sayfanın 390 ve 1440 pikselde davranışı ve sepet akışı. Windows'ta Apple Safari NOT_RUN. Bu nedenle diğer tarayıcılar başarılı olsa bile genel durum REVALIDATION_REQUIRED.                                         |
| performance         | Her tema ana sayfasında ayrı mobil ve masaüstü Lighthouse laboratuvar ölçümü. Kategori hedefleri ≥95, LCP ≤2500 ms, CLS ≤0,1. TBT ve FCP milisaniye cinsinden. INP ve saha ölçümleri NOT_RUN. Demo indekslemeye kapalıysa SEO puanı düşebilir.                                         |

Lighthouse kanıtları `reports/qa-lhr` altında sıkıştırılmış JSON olarak saklanır. `public/metrics.json` yalnızca geçerli mobil ölçümleri içerir. LCP bu özette saniye cinsindendir. Tek çalıştırma bir cihaz dağılımını veya kalıcı bir performans düzeyini temsil etmez.

## Tekrar ve hata inceleme

İzole alt küme incelemeleri ana referansları değiştirmez. Görüntü adayları `reports/qa-candidate` içinde, sonuçlar `-subset.json` son ekli dosyalarda yer alır.

```powershell
$env:QA_URL = 'http://127.0.0.1:4173'
$env:QA_THEMES = 'aurel,axiom'
$env:QA_WORKERS = '2'
node scripts/qa.mjs capture
Remove-Item Env:QA_THEMES,Env:QA_WORKERS,Env:QA_URL
```

Tarayıcı açılamadığında BLOCKED, tamamlanmamış ölçümde NOT_RUN, gözlenen hata veya aşılmış hedefte FAIL kullanılır. Test komutu FAIL veya BLOCKED durumunda sıfırdan farklı çıkış kodu döndürür. Her temanın hata ve ölçümlerini ayrıca inceleyin.
