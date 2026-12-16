import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  return buildCatalog({
    namespace: 4,
    prefix: "LUM",
    brand: "Luméa",
    collections: [
      t("Sabah ritüeli", "Morning ritual"),
      t("Gece bakımı", "Night care"),
      t("Seyahat boyu", "Travel edit"),
    ],
    series: [
      {
        category: t("Serumlar", "Serums"),
        description: t(
          "Hafif dokulu serum, tonikten sonra ve kremden önce rutine eklenir.",
          "A lightweight layer to follow toner and precede moisturiser.",
        ),
        options: { [t("Hacim", "Volume")]: ["15 ml", "30 ml", "50 ml"] },
        models: [
          {
            name: t("Gül suyu serumu", "Rose water serum"),
            slug: "rose-water-serum",
            price: 1350,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Kuru", "Dry"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Gül suyu",
                "Rose water",
              ),
              [t("Rutin", "Routine")]: "2 · Serum",
            },
          },
          {
            name: t("Kehribar çay serumu", "Amber tea serum"),
            slug: "amber-tea-serum",
            price: 1460,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Karma", "Combination"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Çay özü",
                "Tea extract",
              ),
              [t("Rutin", "Routine")]: "2 · Serum",
            },
          },
          {
            name: t("Nem serumu", "Moisture serum"),
            slug: "moisture-serum",
            price: 1150,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: "Normal",
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Gliserin",
                "Glycerin",
              ),
              [t("Rutin", "Routine")]: "2 · Serum",
            },
          },
          {
            name: t("Yeşil çay serumu", "Green tea serum"),
            slug: "green-tea-serum",
            price: 980,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Yağlı", "Oily"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Yeşil çay",
                "Green tea",
              ),
              [t("Rutin", "Routine")]: "2 · Serum",
            },
          },
          {
            name: t("Mor pirinç serumu", "Purple rice serum"),
            slug: "purple-rice-serum",
            price: 1230,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Hassas", "Sensitive"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Pirinç suyu",
                "Rice water",
              ),
              [t("Rutin", "Routine")]: "2 · Serum",
            },
          },
        ],
      },
      {
        category: t("Nemlendirici", "Moisturisers"),
        description: t(
          "Serumun üzerinden yumuşak hareketlerle yayılan krem, rutinin son katmanıdır.",
          "Smooth this soft finishing layer over your serum.",
        ),
        options: { [t("Hacim", "Volume")]: ["30 ml", "50 ml"] },
        models: [
          {
            name: t("Pamuk krem", "Cotton cream"),
            slug: "cotton-cream",
            price: 1280,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Kuru", "Dry"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Pamuk yağı",
                "Cottonseed oil",
              ),
              [t("Rutin", "Routine")]: t("3 · Nem", "3 · Moisturise"),
            },
          },
          {
            name: t("Gül jel krem", "Rose gel cream"),
            slug: "rose-gel-cream",
            price: 1130,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Karma", "Combination"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Gül özü",
                "Rose extract",
              ),
              [t("Rutin", "Routine")]: t("3 · Nem", "3 · Moisturise"),
            },
          },
          {
            name: t("Gece kremi", "Night cream"),
            slug: "night-cream",
            price: 1540,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: "Normal",
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Skualan",
                "Squalane",
              ),
              [t("Rutin", "Routine")]: t("3 · Nem", "3 · Moisturise"),
            },
          },
          {
            name: t("Adaçayı kremi", "Sage cream"),
            slug: "sage-cream",
            price: 990,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Yağlı", "Oily"),
              [t("Öne çıkan içerik", "Key ingredient")]: t("Adaçayı", "Sage"),
              [t("Rutin", "Routine")]: t("3 · Nem", "3 · Moisturise"),
            },
          },
          {
            name: t("Su jeli", "Water gel"),
            slug: "water-gel",
            price: 1050,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Hassas", "Sensitive"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Pantenol",
                "Panthenol",
              ),
              [t("Rutin", "Routine")]: t("3 · Nem", "3 · Moisturise"),
            },
          },
        ],
      },
      {
        category: t("Temizleyici", "Cleansers"),
        description: t(
          "Suyla durulanan formülü akşam bakımının ilk adımında kullanın.",
          "A rinse-off formula for the first step of an evening routine.",
        ),
        options: { [t("Hacim", "Volume")]: ["100 ml", "200 ml"] },
        models: [
          {
            name: t("Süt temizleyici", "Milk cleanser"),
            slug: "milk-cleanser",
            price: 820,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Kuru", "Dry"),
              [t("Öne çıkan içerik", "Key ingredient")]: t("Yulaf", "Oat"),
              [t("Rutin", "Routine")]: t("1 · Temizleme", "1 · Cleanse"),
            },
          },
          {
            name: t("Gül köpüğü", "Rose foam"),
            slug: "rose-foam",
            price: 760,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Karma", "Combination"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Gül suyu",
                "Rose water",
              ),
              [t("Rutin", "Routine")]: t("1 · Temizleme", "1 · Cleanse"),
            },
          },
          {
            name: t("Temizleme yağı", "Cleansing oil"),
            slug: "cleansing-oil",
            price: 910,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: "Normal",
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Badem yağı",
                "Almond oil",
              ),
              [t("Rutin", "Routine")]: t("1 · Temizleme", "1 · Cleanse"),
            },
          },
          {
            name: t("Çay jeli", "Tea cleansing gel"),
            slug: "tea-cleansing-gel",
            price: 860,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Yağlı", "Oily"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Yeşil çay",
                "Green tea",
              ),
              [t("Rutin", "Routine")]: t("1 · Temizleme", "1 · Cleanse"),
            },
          },
          {
            name: t("Misel su", "Micellar water"),
            slug: "micellar-water",
            price: 650,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Hassas", "Sensitive"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Gliserin",
                "Glycerin",
              ),
              [t("Rutin", "Routine")]: t("1 · Temizleme", "1 · Cleanse"),
            },
          },
        ],
      },
      {
        category: t("Tonikler", "Toners"),
        description: t(
          "Temizleme sonrası avuç içinde dağıtın ve nazikçe yüzünüze bastırın.",
          "After cleansing, spread between your palms and gently press onto the face.",
        ),
        options: { [t("Hacim", "Volume")]: ["50 ml", "100 ml"] },
        models: [
          {
            name: t("Gül toniği", "Rose toner"),
            slug: "rose-toner",
            price: 790,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Kuru", "Dry"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Gül suyu",
                "Rose water",
              ),
              [t("Rutin", "Routine")]: t("Serum öncesi", "Before serum"),
            },
          },
          {
            name: t("Lavanta spreyi", "Lavender mist"),
            slug: "lavender-mist",
            price: 810,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Karma", "Combination"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Lavanta",
                "Lavender",
              ),
              [t("Rutin", "Routine")]: t("Serum öncesi", "Before serum"),
            },
          },
          {
            name: t("Berrak tonik", "Clear toner"),
            slug: "clear-toner",
            price: 720,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: "Normal",
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Gliserin",
                "Glycerin",
              ),
              [t("Rutin", "Routine")]: t("Serum öncesi", "Before serum"),
            },
          },
          {
            name: t("Yeşil çay toniği", "Green tea toner"),
            slug: "green-tea-toner",
            price: 780,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Yağlı", "Oily"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Yeşil çay",
                "Green tea",
              ),
              [t("Rutin", "Routine")]: t("Serum öncesi", "Before serum"),
            },
          },
          {
            name: t("Altın öz", "Golden essence"),
            slug: "golden-essence",
            price: 930,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Hassas", "Sensitive"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Beta glukan",
                "Beta glucan",
              ),
              [t("Rutin", "Routine")]: t("Serum öncesi", "Before serum"),
            },
          },
        ],
      },
      {
        category: t("Dudak", "Lips"),
        description: t(
          "Çantaya sığan ince tüp, gün içinde dudak bakımını tazelemek için tasarlandı.",
          "A slim twist-up tube for touch-ups throughout the day.",
        ),
        options: { [t("Paket", "Pack")]: ["4 g", "2 × 4 g"] },
        models: [
          {
            name: t("Gül dudak balmı", "Rose lip balm"),
            slug: "rose-lip-balm",
            price: 455,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Kuru", "Dry"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Gül yağı",
                "Rose oil",
              ),
              [t("Rutin", "Routine")]: t("Gün içinde", "Daytime"),
            },
          },
          {
            name: t("Kiraz balmı", "Cherry lip balm"),
            slug: "cherry-lip-balm",
            price: 490,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Karma", "Combination"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Kiraz özü",
                "Cherry extract",
              ),
              [t("Rutin", "Routine")]: t("Gün içinde", "Daytime"),
            },
          },
          {
            name: t("Badem balmı", "Almond balm"),
            slug: "almond-balm",
            price: 430,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: "Normal",
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Badem yağı",
                "Almond oil",
              ),
              [t("Rutin", "Routine")]: t("Gün içinde", "Daytime"),
            },
          },
          {
            name: t("Erik balmı", "Plum balm"),
            slug: "plum-balm",
            price: 490,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Yağlı", "Oily"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Erik yağı",
                "Plum oil",
              ),
              [t("Rutin", "Routine")]: t("Gün içinde", "Daytime"),
            },
          },
          {
            name: t("Şeffaf balm", "Clear balm"),
            slug: "clear-balm",
            price: 420,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Hassas", "Sensitive"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Shea yağı",
                "Shea butter",
              ),
              [t("Rutin", "Routine")]: t("Gün içinde", "Daytime"),
            },
          },
        ],
      },
      {
        category: t("Bakım setleri", "Care sets"),
        description: t(
          "Küçük şişelerden oluşan bu seçki, bakım çantasını hazırlamayı kolaylaştırır.",
          "A compact edit of smaller bottles for a ready-to-pack routine.",
        ),
        options: {
          [t("Ambalaj", "Packaging")]: [t("Kutu", "Box"), t("Kese", "Pouch")],
        },
        models: [
          {
            name: t("Gül üçlüsü", "Rose trio"),
            slug: "rose-trio",
            price: 2150,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Kuru", "Dry"),
              [t("Öne çıkan içerik", "Key ingredient")]: t("Gül", "Rose"),
              [t("Rutin", "Routine")]: t("Sabah", "Morning"),
            },
          },
          {
            name: t("Mini seyahat ikilisi", "Mini travel duo"),
            slug: "mini-travel-duo",
            price: 1190,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Karma", "Combination"),
              [t("Öne çıkan içerik", "Key ingredient")]: t("Yulaf", "Oat"),
              [t("Rutin", "Routine")]: t("Seyahat", "Travel"),
            },
          },
          {
            name: t("Gece üçlüsü", "Night trio"),
            slug: "night-trio",
            price: 2600,
            collection: 1,
            specs: {
              [t("Cilt tipi", "Skin type")]: "Normal",
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Skualan",
                "Squalane",
              ),
              [t("Rutin", "Routine")]: t("Akşam", "Evening"),
            },
          },
          {
            name: t("Yeşil çay ikilisi", "Green tea duo"),
            slug: "green-tea-duo",
            price: 1700,
            collection: 0,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Yağlı", "Oily"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Çay özü",
                "Tea extract",
              ),
              [t("Rutin", "Routine")]: t("Sabah", "Morning"),
            },
          },
          {
            name: t("Lavanta seyahat seti", "Lavender travel kit"),
            slug: "lavender-travel-kit",
            price: 1490,
            collection: 2,
            specs: {
              [t("Cilt tipi", "Skin type")]: t("Hassas", "Sensitive"),
              [t("Öne çıkan içerik", "Key ingredient")]: t(
                "Lavanta",
                "Lavender",
              ),
              [t("Rutin", "Routine")]: t("Seyahat", "Travel"),
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Dokuları sıralamak", "Layering textures"),
        intro: t(
          "Bakım rafındaki ürünleri dokuya göre yan yana koyun.",
          "Line up your products in order of texture.",
        ),
        paragraphs: [
          t(
            "Avuca yayılan akışkan dokuları bir yana, kavanozdaki yoğun kremleri diğer yana ayırın. Şişelerin üzerindeki sıra önerilerini okuyun.",
            "Place fluid textures on one side and rich creams on the other. Read the directions on each bottle.",
          ),
          t(
            "Kullandığınız ürünlerin sırasını ve bitiş hissini küçük bir karta not edin. Böylece sevdiğiniz dokuları yeniden bulabilirsiniz.",
            "Note the order you used and how each finish felt. A small card makes favourite textures easy to find again.",
          ),
        ],
      },
      {
        image: 1,
        title: t("Kısa bir yolculuk için", "Packing for a short trip"),
        intro: t(
          "Hafta sonu çantasında her şişenin bir yeri var.",
          "Give every bottle a place in a weekend bag.",
        ),
        paragraphs: [
          t(
            "Sabah ve akşam kullandığınız ürünleri iki sıra dizin. Her iki sırada bulunan ürünlere önce yer açın.",
            "Set out your morning and evening products in two rows. Pack the items used in both routines first.",
          ),
          t(
            "Etiketli seyahat boyları bir arada tutun. Dönüşte hangi şişeleri gerçekten açtığınızı not edin.",
            "Keep labelled travel sizes together. On your return, note which bottles you actually opened.",
          ),
        ],
      },
    ],
  });
}
