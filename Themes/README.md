# Esniva Technologies · Premium Storefront Collection

**1.0.0-alpha.1** · Türkçe / English · Ocak 2027 lansmanı için bağımsız önizleme.

Ana giriş [Tema vitrini](http://127.0.0.1:4173/). Bir tema kartına basarak masaüstü ve mobil ekranları, özellikleri ve ölçülen laboratuvar değerlerini karşılaştırın. Canlı demo bağlantısı o mağazayı açar. Dil ve para birimi mağazanın altındadır. Mobilde menüden de değiştirilebilir.

## Çevrimdışı açılış

Hazır pakette `index.html` dosyasına çift tıklayın. Tek dosya olarak taşımak için `dist/Esniva.html` yeterlidir. Kaynakları değiştirdikten sonra kurulu bağımlılıklarla `npm.cmd run offline` komutunu çalıştırın. Tam derleme de bu dosyayı yeniler.

## Windows PowerShell

ZIP'i normal bir klasöre açın ve kök dizinde çalıştırın. Node 26.10.0 ve npm 12.2.3 ile doğrulandı. İlk kurulum npm kayıt deposuna erişim ister.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd run preview
```

Geliştirmede `npm.cmd run dev` Vite'ı başlatır. Terminalin gösterdiği yerel adrese gidin. Üretim derlemesinin SSR önizlemesi için `npm.cmd run preview` kullanın. Sunucu yalnızca 127.0.0.1 üzerinde dinler. Farklı bir bağlantı noktası için önce `$env:PORT = '4190'` ayarlayın. Durdurmak için Ctrl+C kullanın.

## Mağazalar

| Tema | Sektör | Demoda denenebilir |
|---|---|---|
| [AUREL](http://127.0.0.1:4173/aurel/) | Moda ve giyim | Lookbook · Sezon koleksiyonları · Beden seçimi |
| [Voltex](http://127.0.0.1:4173/voltex/) | Elektronik | Karşılaştırma · Teknik tablolar · Marka filtreleri |
| [forma](http://127.0.0.1:4173/forma/) | Mobilya ve dekorasyon | Oda seçimi · Materyaller · Ölçüler |
| [Luméa](http://127.0.0.1:4173/lumea/) | Güzellik ve bakım | Cilt tipi · İçerik rehberi · Bakım setleri |
| [Verdant](http://127.0.0.1:4173/verdant/) | Organik gıda | Hızlı sepet · Gramaj · Besin bilgileri |
| [VELORA](http://127.0.0.1:4173/velora/) | Mücevher ve aksesuar | Taş detayları · Yüzük ölçüsü · Hediye seçkisi |
| [STRIDE](http://127.0.0.1:4173/stride/) | Spor ve outdoor | Spor dalı · Performans · Beden filtreleri |
| [little bloom](http://127.0.0.1:4173/little-bloom/) | Bebek ve oyuncak | Yaşa göre filtre · Hediye · Güvenlik notları |
| [nexora](http://127.0.0.1:4173/nexora/) | Çok kategorili mağaza | Mega menü · Marka arama · Kampanyalar |
| [AXIOM](http://127.0.0.1:4173/axiom/) | Endüstri ve toptan | SKU arama · Toplu sipariş · Teklif taslağı |

## Hızlı doğrulama

```powershell
npm.cmd ls --all
npm.cmd run lint
npm.cmd test
```

Platform sözleşmesi de erişilebiliyorsa test komutundan önce konumunu verin. Ayar yoksa platforma bağlı on kontrol açıkça atlanır.

```powershell
$env:ESNIVA_STOREFRONT = "$HOME\Documents\Esniva.Platform\frontend\storefront"
npm.cmd test
```

Tarayıcılar ve Lighthouse için [QA komutları](scripts/QA.md). Ayrıca `node scripts/qa-special.mjs` vitrin ve sektör akışlarını sınar. Yeni yakalama sonrasında `node scripts/previews.mjs` ile vitrin kopyalarını güncelleyin, ardından yeniden derleyin.

## Paket haritası

- [Mimari ve kaynak keşfi](docs/Architecture.md)
- [SSR entegrasyonu](docs/SSR.md)
- [Tema özelleştirme](docs/Customization.md)
- [Sayfa ve akış haritası](docs/Routes.md)
- [Kabul kapıları](docs/Acceptance.md) ve [performans](docs/Performance.md)
- [Sınırlamalar](docs/Known-Issues.md) ve [varlık kaydı](docs/Assets.md)
- [Ham test kayıtları](reports/) ve [tema modülleri](themes/)

Fiyatlar, örnek müşteri, sipariş, ürün nitelikleri, teslimat ve yasal metinler demoya aittir. Yalnızca örnek veri kullanın. Ödeme, üyelik, teklif ve ileti gönderimi yapılmaz. Canlı yayıma açılmamıştır.

