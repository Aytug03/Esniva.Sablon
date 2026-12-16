import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  return buildCatalog({
    namespace: 9,
    prefix: "NXR",
    brand: "Nexora",
    collections: [
      t("Haftanın seçkisi", "Weekly edit"),
      t("Yeni ev", "New home"),
      t("Tatil listesi", "Holiday list"),
    ],
    series: [
      {
        category: t("Elektronik", "Electronics"),
        description: t(
          "Telefonunuza kablosuz bağlanır ve USB üzerinden şarj olur. Kısa şarj kablosu kutuya dahildir.",
          "Pair with your phone wirelessly and recharge over USB. A short charging cable comes in the box.",
        ),
        models: [
          {
            name: t("Beyaz kablosuz kulaklık", "White wireless earbuds"),
            slug: "white-wireless-earbuds",
            price: 1390,
            collection: 0,
            brand: "Veylo",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Kulak içi", "Earbuds"),
              [t("Özellik", "Feature")]: "Bluetooth 5.3",
              [t("Ağırlık", "Weight")]: "46 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Beyaz", "White"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Siyah Bluetooth kulaklık", "Black earbuds"),
            slug: "black-earbuds",
            price: 1690,
            collection: 0,
            brand: "Orvix",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Kulak içi", "Earbuds"),
              [t("Özellik", "Feature")]: "Bluetooth 5.2",
              [t("Ağırlık", "Weight")]: "53 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Mavi kulak üstü kulaklık", "Blue over-ear headphones"),
            slug: "blue-over-ear-headphones",
            price: 2550,
            collection: 0,
            brand: "Sonarist",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Kulak üstü", "Headphones"),
              [t("Özellik", "Feature")]: "40 mm",
              [t("Ağırlık", "Weight")]: "220 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Mavi", "Blue"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Taşınabilir hoparlör", "Portable speaker"),
            slug: "portable-speaker",
            price: 2149,
            collection: 2,
            brand: "Sonarist",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Ses", "Audio"),
              [t("Özellik", "Feature")]: "20 W",
              [t("Ağırlık", "Weight")]: "390 g",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Grafit", "Graphite"),
                t("Mavi", "Blue"),
              ],
            },
          },
          {
            name: t("Siyah akıllı saat", "Black smartwatch"),
            slug: "black-smartwatch",
            price: 2890,
            collection: 2,
            brand: "Orvix",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Saat", "Watch"),
              [t("Özellik", "Feature")]: "44 mm",
              [t("Ağırlık", "Weight")]: "55 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Gümüş", "Silver")],
            },
          },
        ],
      },
      {
        category: t("Mutfak", "Kitchen"),
        description: t(
          "Yıkanabilir parçaları yerinden çıkararak tezgâh üzerinde günlük temizliği kolaylaştırın.",
          "Removable washable parts simplify everyday counter clean-up.",
        ),
        options: {
          [t("Gövde", "Finish")]: [t("Siyah", "Black"), t("Çelik", "Steel")],
        },
        models: [
          {
            name: t("Espresso makinesi", "Espresso machine"),
            slug: "espresso-machine",
            price: 9490,
            collection: 0,
            brand: "Kivela",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Kahve", "Coffee"),
              [t("Özellik", "Feature")]: "1450 W",
              [t("Ağırlık", "Weight")]: "5.8 kg",
            },
          },
          {
            name: t("Su ısıtıcı", "Electric kettle"),
            slug: "electric-kettle",
            price: 1249,
            collection: 1,
            brand: "Brinnie",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Çay", "Tea"),
              [t("Özellik", "Feature")]: "2100 W",
              [t("Ağırlık", "Weight")]: "1.1 kg",
            },
          },
          {
            name: t("Sürahi blender", "Blender"),
            slug: "blender",
            price: 3490,
            collection: 1,
            brand: "Kivela",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Hazırlık", "Prep"),
              [t("Özellik", "Feature")]: "850 W",
              [t("Ağırlık", "Weight")]: "1.9 kg",
            },
          },
          {
            name: t("Ekmek kızartıcı", "Toaster"),
            slug: "toaster",
            price: 2450,
            collection: 1,
            brand: "Brinnie",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Kahvaltı", "Breakfast"),
              [t("Özellik", "Feature")]: "900 W",
              [t("Ağırlık", "Weight")]: "2 kg",
            },
          },
          {
            name: t("Kahve öğütücü", "Coffee grinder"),
            slug: "coffee-grinder",
            price: 1980,
            collection: 0,
            brand: "Varello",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Kahve", "Coffee"),
              [t("Özellik", "Feature")]: "180 W",
              [t("Ağırlık", "Weight")]: "920 g",
            },
          },
        ],
      },
      {
        category: t("Ev ve yaşam", "Living"),
        description: t(
          "Küçük alanlarda sade bir görünüm için mat yüzeyler ve ince kenarlar tercih edildi.",
          "Matte surfaces and a narrow profile give smaller rooms a clean outline.",
        ),
        options: {
          [t("Renk", "Color")]: [
            t("Beyaz", "White"),
            t("Siyah", "Black"),
            t("Gri", "Grey"),
          ],
        },
        models: [
          {
            name: t("Masa lambası", "Desk lamp"),
            slug: "desk-lamp",
            price: 890,
            collection: 1,
            brand: "Kivela",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Aydınlatma", "Lighting"),
              [t("Özellik", "Feature")]: "8 W",
              [t("Ağırlık", "Weight")]: "540 g",
            },
          },
          {
            name: t("Lambader", "Floor lamp"),
            slug: "floor-lamp",
            price: 2350,
            collection: 1,
            brand: "Brinnie",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Aydınlatma", "Lighting"),
              [t("Özellik", "Feature")]: "15 W",
              [t("Ağırlık", "Weight")]: "3.5 kg",
            },
          },
          {
            name: t("Sarkıt lamba", "Pendant light"),
            slug: "pendant-light",
            price: 1590,
            collection: 1,
            brand: "Kivela",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Aydınlatma", "Lighting"),
              [t("Özellik", "Feature")]: "12 W",
              [t("Ağırlık", "Weight")]: "960 g",
            },
          },
          {
            name: t("Çalar saat", "Alarm clock"),
            slug: "alarm-clock",
            price: 670,
            collection: 0,
            brand: "Brinnie",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Saat", "Clock"),
              [t("Özellik", "Feature")]: "LED",
              [t("Ağırlık", "Weight")]: "180 g",
            },
          },
          {
            name: t("Masa vantilatörü", "Table fan"),
            slug: "table-fan",
            price: 1250,
            collection: 1,
            brand: "Varello",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Serinletme", "Cooling"),
              [t("Özellik", "Feature")]: "25 W",
              [t("Ağırlık", "Weight")]: "980 g",
            },
          },
        ],
      },
      {
        category: t("Seyahat", "Travel"),
        description: t(
          "İç bölmeleri kullanarak yolculuk boyunca sık eriştiğiniz eşyaları kolayca bulun.",
          "Separate the things you reach for often with dedicated inner compartments.",
        ),
        models: [
          {
            name: t("Turuncu bavul", "Orange travel suitcase"),
            slug: "orange-travel-suitcase",
            price: 3190,
            collection: 2,
            brand: "Tavero",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Valiz", "Suitcases"),
              [t("Özellik", "Feature")]: "78 L",
              [t("Ağırlık", "Weight")]: "3.9 kg",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Turuncu", "Orange"),
                t("Siyah", "Black"),
              ],
            },
          },
          {
            name: t("Lacivert kabin valizi", "Navy cabin suitcase"),
            slug: "navy-cabin-suitcase",
            price: 2590,
            collection: 2,
            brand: "Mariso",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Valiz", "Suitcases"),
              [t("Özellik", "Feature")]: "38 L",
              [t("Ağırlık", "Weight")]: "2.8 kg",
            },
            options: {
              [t("Renk", "Color")]: [t("Lacivert", "Navy"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Taba seyahat çantası", "Tan duffle bag"),
            slug: "tan-duffle-bag",
            price: 2290,
            collection: 2,
            brand: "Varello",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Çanta", "Bags"),
              [t("Özellik", "Feature")]: "45 L",
              [t("Ağırlık", "Weight")]: "1.4 kg",
            },
            options: {
              [t("Renk", "Color")]: [t("Taba", "Tan"), t("Kahve", "Brown")],
            },
          },
          {
            name: t("Siyah sırt çantası", "Black backpack"),
            slug: "black-backpack",
            price: 1450,
            collection: 0,
            brand: "Tavero",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Çanta", "Bags"),
              [t("Özellik", "Feature")]: "23 L",
              [t("Ağırlık", "Weight")]: "650 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Gri düzenleyici", "Grey travel pouch"),
            slug: "grey-travel-pouch",
            price: 495,
            collection: 2,
            brand: "Mariso",
            specs: {
              [t("Alt kategori", "Subcategory")]: t(
                "Düzenleyici",
                "Organisers",
              ),
              [t("Özellik", "Feature")]: "3 L",
              [t("Ağırlık", "Weight")]: "120 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Gri", "Grey"), t("Taba", "Tan")],
            },
          },
        ],
      },
      {
        category: t("Aksesuar", "Accessories"),
        description: t(
          "İnce saplı gözlük saklama kılıfı ve mikrofiber bezle birlikte gelir.",
          "Each slender pair comes with a storage case and a microfibre cloth.",
        ),
        options: { [t("Ekartman", "Lens width")]: ["50 mm", "52 mm", "54 mm"] },
        models: [
          {
            name: t("Siyah güneş gözlüğü", "Black sunglasses"),
            slug: "black-sunglasses",
            price: 1790,
            collection: 2,
            brand: "Tavero",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Gözlük", "Eyewear"),
              [t("Özellik", "Feature")]: t("Asetat", "Acetate"),
              [t("Ağırlık", "Weight")]: "24 g",
            },
          },
          {
            name: t("Kahve güneş gözlüğü", "Brown sunglasses"),
            slug: "brown-sunglasses",
            price: 1390,
            collection: 2,
            brand: "Mariso",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Gözlük", "Eyewear"),
              [t("Özellik", "Feature")]: t("Asetat", "Acetate"),
              [t("Ağırlık", "Weight")]: "28 g",
            },
          },
          {
            name: t("Altın pilot gözlük", "Gold aviators"),
            slug: "gold-aviators",
            price: 2390,
            collection: 2,
            brand: "Varello",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Gözlük", "Eyewear"),
              [t("Özellik", "Feature")]: "Metal",
              [t("Ağırlık", "Weight")]: "22 g",
            },
          },
          {
            name: t("Yuvarlak güneş gözlüğü", "Round sunglasses"),
            slug: "round-sunglasses",
            price: 1690,
            collection: 2,
            brand: "Tavero",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Gözlük", "Eyewear"),
              [t("Özellik", "Feature")]: t("Çelik", "Steel"),
              [t("Ağırlık", "Weight")]: "21 g",
            },
          },
          {
            name: t("Şeffaf çerçeve gözlük", "Clear framed sunglasses"),
            slug: "clear-framed-sunglasses",
            price: 1450,
            collection: 0,
            brand: "Mariso",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Gözlük", "Eyewear"),
              [t("Özellik", "Feature")]: t("Asetat", "Acetate"),
              [t("Ağırlık", "Weight")]: "25 g",
            },
          },
        ],
      },
      {
        category: t("Sofra", "Tableware"),
        description: t(
          "Geniş ağızlı form doldurma ve durulama sırasında rahat bir tutuş sunar.",
          "A broad opening leaves room to grip, fill and rinse with ease.",
        ),
        options: {
          [t("Paket", "Pack")]: [t("Tekli", "Single"), t("İkili", "Pair")],
        },
        models: [
          {
            name: t("Seramik kupa", "Ceramic mug"),
            slug: "ceramic-mug",
            price: 289,
            collection: 0,
            brand: "Kivela",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Kupa", "Mugs"),
              [t("Özellik", "Feature")]: "350 ml",
              [t("Ağırlık", "Weight")]: "295 g",
            },
          },
          {
            name: t("Yol bardağı", "Travel tumbler"),
            slug: "travel-tumbler",
            price: 659,
            collection: 1,
            brand: "Brinnie",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Termos", "Insulated"),
              [t("Özellik", "Feature")]: "450 ml",
              [t("Ağırlık", "Weight")]: "255 g",
            },
          },
          {
            name: t("Cam demlik", "Glass teapot"),
            slug: "glass-teapot",
            price: 890,
            collection: 1,
            brand: "Kivela",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Çay", "Tea"),
              [t("Özellik", "Feature")]: "900 ml",
              [t("Ağırlık", "Weight")]: "510 g",
            },
          },
          {
            name: t("Porselen fincan", "Porcelain tea cup"),
            slug: "porcelain-tea-cup",
            price: 390,
            collection: 1,
            brand: "Brinnie",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Kupa", "Mugs"),
              [t("Özellik", "Feature")]: "180 ml",
              [t("Ağırlık", "Weight")]: "160 g",
            },
          },
          {
            name: t("Çelik termos", "Steel thermos"),
            slug: "steel-thermos",
            price: 1150,
            collection: 2,
            brand: "Varello",
            specs: {
              [t("Alt kategori", "Subcategory")]: t("Termos", "Insulated"),
              [t("Özellik", "Feature")]: "750 ml",
              [t("Ağırlık", "Weight")]: "420 g",
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Masa üstünde yer açmak", "Making desk space"),
        intro: t(
          "Masanın genişliği kadar prizlerin yeri de seçiminizi etkiler.",
          "Socket placement matters as much as desk width.",
        ),
        paragraphs: [
          t(
            "Bir iş günü boyunca elinizin kaç kez aynı nesneye gittiğini gözlemleyin. En yakın alanı bu parçalara ayırın.",
            "Watch which objects you reach for throughout a workday. Keep those within easy reach.",
          ),
          t(
            "Yeni lambanın tabanını bir kâğıda çizin. Bantla yerini belirleyip ekranla arasında kalan boşluğa bakın.",
            "Trace the base of your new lamp on paper. Tape it down and check the space left beside the monitor.",
          ),
        ],
      },
      {
        image: 1,
        title: t("Kahve köşesi kurarken", "Your coffee corner"),
        intro: t(
          "Günün ilk fincanı için tezgâhta küçük bir düzen kurun.",
          "Set aside a small corner for your morning cup.",
        ),
        paragraphs: [
          t(
            "Makinenin ölçülerine bakarken su haznesini çıkarmak için gereken yüksekliği hesaba katın.",
            "Allow enough clearance above the machine to remove the water tank.",
          ),
          t(
            "Kullandığınız kupanın yüksekliğini fincan boşluğuyla karşılaştırın. Öğütücüyü yanına koyduğunuzda çekirdek kavanozuna yer kaldığını kontrol edin.",
            "Compare your mug height with the space under the spout. Leave room beside the grinder for your bean jar.",
          ),
        ],
      },
    ],
  });
}
