# Theme Customization Guide

Tema modülünü `themes/registry.ts` içindeki izinli yükleyiciyle seçin. Düzenleyici verisini yalnızca geçerli mağazaya ait bir ayar nesnesi olarak `Store` bileşenine aktarın. Bu önizlemede yönetim paneli veya kalıcı yayın işlemi yoktur.

```tsx
import type { Settings } from '../themes/shared/settings'
import { loaders } from '../themes/registry'
import { Store } from '../themes/shared/Store'

const {default: theme} = await loaders.forma()
const settings: Settings = {
  name: 'İz Atölye',
  announcement: 'Kış seçkisi mağazada',
  headline: 'Yaşam alanında yeni dokular',
  cta: 'Salonu keşfet',
  columns: 3,
  navigation: [0, 1, 3, 2],
  featured: [1, 2],
  order: ['hero', 'collections', 'products', 'custom', 'newsletter'],
  hidden: ['newsletter'],
  custom: [{title: 'Atölyeden', body: 'Ceviz yüzeyleri kuru bezle silin.'}]
}
const store = <Store theme={theme} tenant="preview-atelier" href="/forma/" settings={settings}/>
```

Yerel deneme için app.tsx içindeki Store çağrısına seçili temaya göre koşullu settings prop’u ekleyin. SSR ile istemcide aynı veriyi kullanın. Kaynak dosyalarındaki tema nesnesini değiştirmeyin.

## Alanlar

| Alan | Varsayılan ve kısıt |
|---|---|
| name, logo, favicon | Manifest adı ve yerel simge. Medya yolu tek / ile başlar. Dosya uzantıları png, webp, svg, ico. Güvenilir, önceden yayımlanmış dosya gerektirir. |
| published | Yalnızca themeCode, primaryColor, backgroundColor, textColor, font. Renkler #RRGGBB. Font system, serif veya sans-serif. Gövde verilmezse yerel token tipografisi kullanılır. |
| accent, header, footer | İkincil renk HEX. Düzen standard veya compact. |
| announcement, banner, newsletter | İsteğe bağlı düz metin. Duyuru çubuğu, koleksiyon başlığı ve bülten başlığı. |
| headline, cta, campaign | Yerelleştirilmiş başlık, çağrı, kampanya görseli 0–2. |
| navigation, featured | Sıralı, tekrarsız kategori ve koleksiyon dizinleri. Sırasıyla 0–5 ve 0–2. |
| columns, card | Masaüstünde 2–6 hedef sütun, compact veya portrait kart. Özel kompozisyon ve dar ekran kuralları önceliklidir. |
| order, hidden | Tekrarsız bölüm adları. order verilirse yalnızca sıralanan bölümler çizilir. hidden daha sonra uygulanır. |
| recommendations, social | Öneriler varsayılan olarak açık. Sosyal bağlantılar HTTPS href ve label nesneleri alır. |
| custom | title ve body alanları en fazla 120 ve 2000 karakter. HTML kabul edilmez. |

## Bölüm kaydı

`themes/shared/settings.ts` içindeki sectionSchema anahtarı tekil bölüm kimliği ve tipidir. properties düzenlenebilir alanları, blocks alt türleri, requires gerekli veriyi belirtir. Varsayılan sıra her theme.manifest.json içinde bulunur. Aynı tip bölümden birden fazla örnek yerine custom blok dizisi kullanılabilir.

| Bölüm | Varsayılan içerik |
|---|---|
| hero | sections/Hero ve locales/copy, kampanya 0 |
| products | Yerel katalogdan tema yoğunluğuna göre ilk ürünler |
| categories | Altı kategori |
| collections | Üç kampanya kartı |
| journal | İki yazı |
| newsletter | Örnek doğrulama, sunucuya gönderim yok |
| custom | Veri verilene kadar boş |

Token değerlerini tema klasöründeki tokens/index.css dosyasında yönetin. CSS özel değişkenleri mağaza köküne kapsamlanır. Medya sorgularında doğrudan CSS değişkeni çözümlenmediği için sınırları styles/theme.css ve ortak base.css ile birlikte değiştirin. Yeni renk eşleşmelerinde otomatik kontrast düzeltmesi gövde ve ana düğmelerle sınırlıdır. Fotoğraf üstü yazıları ve özel zeminleri ayrıca denetleyin.

