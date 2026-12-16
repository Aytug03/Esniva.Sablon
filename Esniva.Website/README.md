# Esniva.Website

14 Aralık 2026 · Yerel önizleme · Türkçe ve İngilizce

**Hızlı açılış** ZIP'in tamamını bir klasöre çıkarın ve kökteki `index.html` dosyasına çift tıklayın. Sayfalar ve mağazalar çevrimdışı açılır. Formların sunucu kontrolü için aşağıdaki sunucuyu kullanın. Örnek veri girin. Formlar CRM'e veya e-posta servisine bağlı değildir.

## Windows'ta geliştirme

Node.js 24.24.0 ile çalıştırıldı. Uygulama ve derleme Node'un yerleşik modüllerini kullanır. Test bağımlılıkları olmadan çalıştırmak için proje kökünde PowerShell açın.

```powershell
node scripts/build.ts
node scripts/server.ts
```

Aynı işlem için `.\Baslat.ps1` kullanılabilir. [Yerel siteyi açın](http://127.0.0.1:4390/). Ayrı mağaza önizlemesi 4391 portunda açılır. Ctrl+C iki sunucuyu durdurur. Kaynak değişikliklerinden sonra yeniden derleyin. `node scripts/portable.mjs` mevcut önizleme derlemesinden çevrimdışı kopya üretir.

## Test ortamı

Node 24 ve npm, kurulum sırasında ağ erişimi, tarayıcı testlerinde Chrome gerekir. Edge denemesi ayrı raporlanır. Yerel sunucuyu önce kapatın. `.\Dogrula.ps1` kurulumu ve kontrolleri sırasıyla çalıştırır.

```powershell
npm.cmd ci
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd test
npm.cmd run verify
npm.cmd run acceptance
npm.cmd run visual
npm.cmd run performance
npm.cmd run portable
```

`npm.cmd run dev` derleyip çalıştırır, `npm.cmd run preview` son derlemeyi sunar. Testler previews ve validation-results içeriklerini yeniler. Önceki ekranları korumak için ayrı bir çalışma kopyası kullanın. Çalışma ortamında npm komutu yoktu. Test araçları mevcut yerel bağımlılıklardan çalıştırıldı. Temiz kurulum ayrıca doğrulanmalıdır.

## Dosyalar

- [Kabul raporu](docs/Acceptance.md) ve [sınırlar](docs/Known-Issues.md)
- [Mimari ve içerik](docs/Architecture.md), [dağıtım](docs/Deployment.md), [varlıklar](docs/Assets.md)
- `src` içerik, tema kaydı, stiller, etkileşimler ve form şemaları
- `dist` sunucu önizlemesi, `offline` dosya sürümü, `demos` ayrı mağaza uygulaması
- `previews` gerçek Chrome görüntüleri, `validation-results` ölçümler ve test çıktıları

Yayın izni verilmedi. Bu paketin tümünü web köküne kopyalamayın.
