# 3T Turan Takı Toka
## Esniva Technologies · 4 Ocak 2027 müşteri demosu

ZIP arşivinin tamamını çıkarın. **dist/index.html** dosyasına çift tıklayın. İnternet, kurulum ve ödeme bilgisi gerekmez. Sunum boyunca aynı tarayıcı ve adresi kullanın. Dosya ve localhost kayıtları birbirinden ayrıdır. Demo verileri bu cihazda kalır. Gerçek müşteri bilgisi girmeyin.

Üstteki Demo bağlantısından veya alt menüden demo yönetimine geçin. Yeni sunum öncesi yönetim sayfasının sonundaki **Demoyu sıfırla** düğmesi yalnızca bu tarayıcıdaki 3T kaydını yeniler. Toplu siparişe geçerken dolu sepetin temizlenmesi için onay istenir.

## Geliştirme ve yerel SSR

Node.js 24 ve npm ile proje dizininde çalıştırın. İlk kurulum için npm kayıt deposuna erişim gerekir.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd test
npm.cmd run preview
```

[Mağazayı açın](http://127.0.0.1:4393/). Sunucuyu Ctrl+C ile durdurun. Portu değiştirmek için önce $env:PORT = '4395' yazın. .env.example ortam değişkenlerini listeler, otomatik yüklenmez. Chrome kuruluysa npm.cmd run qa ve node measure.mjs ayrı portlarda test sunucularını başlatır. reports içindeki önceki kanıtları günceller. TS ve ESLint derlemenin parçasıdır.

## 18 dakikalık sunum

| Dakika | Ekran ve anlatım |
|---|---|
| 0–2 | 3T kimliğini, yeni sezon kapağını ve editör seçkilerini gösterin. Görsellerin ve rakamların örnek olduğunu belirtin. |
| 2–4 | Mobil menüyü açın. Küpeleri seçin. Materyal ve fiyat filtrelerini değiştirin. Liste görünümüne geçin. |
| 4–6 | Filtreleri temizleyin, Lina Halka Küpe’yi açın. Yakın planı, iki ölçüyü, favoriyi ve 149,90 TL örnek fiyatı gösterin. İlk ölçüyü sepete ekleyin. |
| 6–8 | Sepette adedi değiştirin. DEMO10 kodunu deneyin. Örnek adres girip onay kutusunu işaretleyin. D-51 kaydı ödeme bekler. Tahsilat yapılmaz. |
| 8–11 | Demo yönetiminde D-51’i açın. 3T-001-A stok değişimini inceleyin. İkinci varyantın fiyatını düzenleyin ve mağazada kontrol edin. |
| 11–13 | Toptan Satış ekranında örnek bir bayi başvurusu açın. Yönetimde başvuruyu onaylayın, bayi senaryosuna geçin. Bu geçiş bir oturum açma işlemi değildir. |
| 13–16 | İlk SKU için 10, 50 ve 100 adet değerlerini karşılaştırın. Hazır iki satırı toplu ekleyin. Teklif oluşturun, hesabınızda kaydı inceleyin. |
| 16–18 | Kampanya başlığını ve kapağı değiştirin. Merkezi panel ve Identity için beklenen bağlantıları anlatın. Müşteriden paket, vergi, minimum sepet ve fiyat onay kurallarını alın. |

## Tasarım ve kaynaklar

App.tsx mağaza, hesap, sepet ve yönetim görünümlerini içerir. Logo, Link, Boundary, kart, galeri, ürün sırası ve sipariş listesi ortak kullanılır. style.css içinde kâğıt, mürekkep, kum, çizgi ve boşluk değişkenleri bulunur. Bordo vurgu demo ayarından değişir. Cormorant Garamond ve DM Sans yerel sunulur. Mobilde 2, tablette 3, geniş ekranda 4 ürün sütunu kullanılır.

Görseller mevcut Themes projesinin public/media/velora ve aurel klasörlerinden alınan sentetik içeriktir. Kaynak kaydı Themes/docs/Assets.md içindedir. Otuz ürün fotoğrafı farklı modellere ve setlere temsilen atanmıştır. Saç aksesuarları için de takı detayları kullanılır. Yakın plan aynı görselin büyütülmüş halidir. Gerçek kataloğu, markayı ve kullanım haklarını satıştan önce firma doğrulamalıdır. Yazı tipi ve paket lisansları licenses klasöründedir.

## Dağıtım

Docker bulunan bir makinede docker build -t esniva-3t:demo . ardından docker run --rm -p 127.0.0.1:4393:4393 esniva-3t:demo komutuyla yerel kullanım hedeflenir. GET /health yanıtı OK olmalıdır. SSR isteği gövde ve müşteri bilgisi yazmadan JSON olayı üretir. Geri dönüş için önceki imaj özetini ve ZIP sürümünü saklayın, ilgili imajı aynı yerel portta başlatıp sağlık ve sepet testini yineleyin.

3t.demo.esniva.com.tr öneridir. Dış erişimden önce izole ortam, erişim denetimli HTTPS proxy, oran sınırlama ve platform onayı gerekir. noindex erişim kontrolü sağlamaz. Canlı yayın, DNS kaydı ve üretim verisi değişikliği yapılmadı. Ayrıntılar için DURUM.md dosyasına bakın.
