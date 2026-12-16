import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  const data = buildCatalog({
    namespace: 2,
    prefix: "VTX",
    brand: "Sonarist",
    collections: [
      t("Ses stüdyosu", "Sound studio"),
      t("Akıllı masa", "Smart desk"),
      t("Yolda", "On the move"),
    ],
    series: [
      {
        category: t("Kulaklık", "Headphones"),
        description: t(
          "Çift mikrofonlu tasarım, çevrim içi görüşmeden müzik dinlemeye tek dokunuşla geçer.",
          "Switch from calls to music with a single tap on this dual microphone design.",
        ),
        models: [
          {
            name: t("Pulse X1 kulak üstü", "Pulse X1 over-ear headphones"),
            slug: "pulse-x1-over-ear-headphones",
            price: 6890,
            collection: 0,
            brand: "Sonarist",
            specs: {
              [t("Sürücü", "Driver")]: "40 mm",
              [t("Bağlantı", "Connection")]: "Bluetooth 5.3",
              [t("Ağırlık", "Weight")]: "248 g",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Grafit", "Graphite"),
                t("Gümüş", "Silver"),
              ],
            },
          },
          {
            name: t("Halo Max kulaklık", "Halo Max headphones"),
            slug: "halo-max-headphones",
            price: 5990,
            collection: 0,
            brand: "Orvix",
            specs: {
              [t("Sürücü", "Driver")]: "42 mm",
              [t("Bağlantı", "Connection")]: "Bluetooth 5.2",
              [t("Ağırlık", "Weight")]: "235 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Gümüş", "Silver"), t("Beyaz", "White")],
            },
          },
          {
            name: t("Wave 7 stüdyo kulaklığı", "Wave 7 studio headphones"),
            slug: "wave-7-studio-headphones",
            price: 7490,
            collection: 0,
            brand: "Sonarist",
            specs: {
              [t("Sürücü", "Driver")]: "50 mm",
              [t("Bağlantı", "Connection")]: "3.5 mm",
              [t("Ağırlık", "Weight")]: "322 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Mavi", "Blue"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Dot Air kablosuz kulaklık", "Dot Air wireless earbuds"),
            slug: "dot-air-wireless-earbuds",
            price: 3890,
            collection: 2,
            brand: "Veylo",
            specs: {
              [t("Sürücü", "Driver")]: "11 mm",
              [t("Bağlantı", "Connection")]: "Bluetooth 5.4",
              [t("Ağırlık", "Weight")]: "48 g",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Beyaz", "White"),
                t("Grafit", "Graphite"),
              ],
            },
          },
          {
            name: t("Flux oyun kulaklığı", "Flux gaming headset"),
            slug: "flux-gaming-headset",
            price: 5190,
            collection: 1,
            brand: "Orvix",
            specs: {
              [t("Sürücü", "Driver")]: "48 mm",
              [t("Bağlantı", "Connection")]: "USB-C",
              [t("Ağırlık", "Weight")]: "350 g",
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Mavi", "Blue")],
            },
          },
        ],
      },
      {
        category: t("Bilgisayar", "Computing"),
        description: t(
          "Arkadan aydınlatmalı klavye, geniş dokunmatik yüzey ve iki USB-C bağlantısı hareketli çalışma düzeni için bir arada.",
          "A backlit keyboard, spacious trackpad and twin USB-C ports support a flexible workspace.",
        ),
        options: { ["SSD"]: ["512 GB", "1 TB", "2 TB"] },
        models: [
          {
            name: t("Atlas 14 dizüstü", "Atlas 14 laptop"),
            slug: "atlas-14-laptop",
            price: 45990,
            collection: 1,
            brand: "Orvix",
            specs: {
              [t("Ekran", "Display")]: "14″ IPS",
              [t("Bellek", "Memory")]: "16 GB",
              [t("Ağırlık", "Weight")]: "1.3 kg",
            },
          },
          {
            name: t("Forge 16 iş istasyonu", "Forge 16 workstation"),
            slug: "forge-16-workstation",
            price: 75990,
            collection: 1,
            brand: "Korden",
            specs: {
              [t("Ekran", "Display")]: "16″ OLED",
              [t("Bellek", "Memory")]: "64 GB",
              [t("Ağırlık", "Weight")]: "2.1 kg",
            },
          },
          {
            name: t("Airline 13 dizüstü", "Airline 13 notebook"),
            slug: "airline-13-notebook",
            price: 37490,
            collection: 2,
            brand: "Veylo",
            specs: {
              [t("Ekran", "Display")]: "13″ IPS",
              [t("Bellek", "Memory")]: "16 GB",
              [t("Ağırlık", "Weight")]: "1.1 kg",
            },
          },
          {
            name: t("Flip 14 dokunmatik", "Flip 14 convertible"),
            slug: "flip-14-convertible",
            price: 39990,
            collection: 1,
            brand: "Orvix",
            specs: {
              [t("Ekran", "Display")]: "14″ OLED",
              [t("Bellek", "Memory")]: "24 GB",
              [t("Ağırlık", "Weight")]: "1.4 kg",
            },
          },
          {
            name: t("Rift 17 oyun bilgisayarı", "Rift 17 gaming laptop"),
            slug: "rift-17-gaming-laptop",
            price: 89990,
            collection: 1,
            brand: "Korden",
            specs: {
              [t("Ekran", "Display")]: "17″ IPS",
              [t("Bellek", "Memory")]: "32 GB",
              [t("Ağırlık", "Weight")]: "2.6 kg",
            },
          },
        ],
      },
      {
        category: t("Telefon", "Phones"),
        description: t(
          "Parlak ekran, optik sabitlemeli ana kamera ve eSIM desteğiyle seyahate hazır.",
          "A bright display, stabilised main camera and eSIM support make this phone a useful travel companion.",
        ),
        options: { [t("Kapasite", "Storage")]: ["128 GB", "256 GB", "512 GB"] },
        models: [
          {
            name: t("Zen 6 Pro telefon", "Zen 6 Pro phone"),
            slug: "zen-6-pro-phone",
            price: 34990,
            collection: 2,
            brand: "Veylo",
            specs: {
              [t("Ekran", "Display")]: "6.7″",
              [t("Kamera", "Camera")]: "50 MP",
              [t("Pil", "Battery")]: "5100 mAh",
            },
          },
          {
            name: t("Arc 12 akıllı telefon", "Arc 12 smartphone"),
            slug: "arc-12-smartphone",
            price: 48990,
            collection: 2,
            brand: "Korden",
            specs: {
              [t("Ekran", "Display")]: "6.5″",
              [t("Kamera", "Camera")]: "108 MP",
              [t("Pil", "Battery")]: "4800 mAh",
            },
          },
          {
            name: t("Iris Mini telefon", "Iris Mini phone"),
            slug: "iris-mini-phone",
            price: 23890,
            collection: 2,
            brand: "Veylo",
            specs: {
              [t("Ekran", "Display")]: "5.8″",
              [t("Kamera", "Camera")]: "48 MP",
              [t("Pil", "Battery")]: "3800 mAh",
            },
          },
          {
            name: t("Fold 2 katlanır telefon", "Fold 2 folding phone"),
            slug: "fold-2-folding-phone",
            price: 69990,
            collection: 1,
            brand: "Orvix",
            specs: {
              [t("Ekran", "Display")]: "7.6″",
              [t("Kamera", "Camera")]: "64 MP",
              [t("Pil", "Battery")]: "4600 mAh",
            },
          },
          {
            name: t("Lune 5G telefon", "Lune 5G phone"),
            slug: "lune-5g-phone",
            price: 18990,
            collection: 2,
            brand: "Korden",
            specs: {
              [t("Ekran", "Display")]: "6.2″",
              [t("Kamera", "Camera")]: "50 MP",
              [t("Pil", "Battery")]: "4200 mAh",
            },
          },
        ],
      },
      {
        category: t("Giyilebilir", "Wearables"),
        description: t(
          "Günlük hareket kayıtlarını ve takvim uyarılarını özelleştirilebilir kadranda görün.",
          "Keep activity summaries and calendar reminders on a customisable watch face.",
        ),
        options: { [t("Kayış", "Band")]: ["S/M", "M/L"] },
        models: [
          {
            name: t("Tempo akıllı saat", "Tempo smartwatch"),
            slug: "tempo-smartwatch",
            price: 6990,
            collection: 2,
            brand: "Orvix",
            specs: {
              [t("Kasa", "Case")]: "42 mm",
              [t("Pil", "Battery")]: "240 mAh",
            },
          },
          {
            name: t("Axis çelik saat", "Axis steel watch"),
            slug: "axis-steel-watch",
            price: 8590,
            collection: 2,
            brand: "Veylo",
            specs: {
              [t("Kasa", "Case")]: "44 mm",
              [t("Pil", "Battery")]: "350 mAh",
            },
          },
          {
            name: t("Route spor saati", "Route sport watch"),
            slug: "route-sport-watch",
            price: 11000,
            collection: 2,
            brand: "Korden",
            specs: {
              [t("Kasa", "Case")]: "48 mm",
              [t("Pil", "Battery")]: "530 mAh",
            },
          },
          {
            name: t("Run aktivite bilekliği", "Run activity band"),
            slug: "run-activity-band",
            price: 1790,
            collection: 1,
            brand: "Veylo",
            specs: {
              [t("Kasa", "Case")]: "20 mm",
              [t("Pil", "Battery")]: "180 mAh",
            },
          },
          {
            name: t("Halo akıllı saat", "Halo smartwatch"),
            slug: "halo-smartwatch",
            price: 7290,
            collection: 2,
            brand: "Orvix",
            specs: {
              [t("Kasa", "Case")]: "40 mm",
              [t("Pil", "Battery")]: "215 mAh",
            },
          },
        ],
      },
      {
        category: t("Hoparlör", "Speakers"),
        description: t(
          "Bluetooth eşleştirme ve gövdedeki ses tuşlarıyla telefona uzanmadan sesi ayarlayın.",
          "Pair over Bluetooth and change the volume directly on the enclosure.",
        ),
        options: {
          [t("Paket", "Pack")]: [t("Tekli", "Single"), t("İkili", "Pair")],
        },
        models: [
          {
            name: t("Drift taşınabilir hoparlör", "Drift portable speaker"),
            slug: "drift-portable-speaker",
            price: 2990,
            collection: 0,
            brand: "Sonarist",
            specs: {
              [t("Güç", "Output")]: "25 W",
              [t("Ağırlık", "Weight")]: "420 g",
            },
          },
          {
            name: t("Tube 2 hoparlör", "Tube 2 speaker"),
            slug: "tube-2-speaker",
            price: 3790,
            collection: 0,
            brand: "Sonarist",
            specs: {
              [t("Güç", "Output")]: "40 W",
              [t("Ağırlık", "Weight")]: "620 g",
            },
          },
          {
            name: t("Home akıllı hoparlör", "Home smart speaker"),
            slug: "home-smart-speaker",
            price: 4490,
            collection: 0,
            brand: "Orvix",
            specs: {
              [t("Güç", "Output")]: "30 W",
              [t("Ağırlık", "Weight")]: "780 g",
            },
          },
          {
            name: t("Line ses sistemi", "Line soundbar"),
            slug: "line-soundbar",
            price: 9990,
            collection: 0,
            brand: "Sonarist",
            specs: {
              [t("Güç", "Output")]: "120 W",
              [t("Ağırlık", "Weight")]: "2.8 kg",
            },
          },
          {
            name: t("Clip mini hoparlör", "Clip mini speaker"),
            slug: "clip-mini-speaker",
            price: 1890,
            collection: 0,
            brand: "Veylo",
            specs: {
              [t("Güç", "Output")]: "10 W",
              [t("Ağırlık", "Weight")]: "165 g",
            },
          },
        ],
      },
      {
        category: t("Kamera", "Cameras"),
        description: t(
          "Manuel pozlama ayarı ve yüksek kare hızlı video modu aynı hafıza kartına fotoğraf ve video kaydeder.",
          "Set exposure manually or switch to high frame rate video. Photos and clips share one memory card.",
        ),
        options: { [t("Kart", "Card")]: ["64 GB", "128 GB", "256 GB"] },
        models: [
          {
            name: t("Frame aynasız kamera", "Frame mirrorless camera"),
            slug: "frame-mirrorless-camera",
            price: 42990,
            collection: 1,
            brand: "Korden",
            specs: {
              [t("Çözünürlük", "Resolution")]: "26 MP",
              ["Video"]: "4K 60",
            },
          },
          {
            name: t("Film kompakt kamera", "Film compact camera"),
            slug: "film-compact-camera",
            price: 39800,
            collection: 1,
            brand: "Orvix",
            specs: {
              [t("Çözünürlük", "Resolution")]: "24 MP",
              ["Video"]: "4K 30",
            },
          },
          {
            name: t("Rush aksiyon kamerası", "Rush action camera"),
            slug: "rush-action-camera",
            price: 13990,
            collection: 2,
            brand: "Veylo",
            specs: {
              [t("Çözünürlük", "Resolution")]: "12 MP",
              ["Video"]: "5K 60",
            },
          },
          {
            name: t("Pocket Mini kamera", "Pocket Mini camera"),
            slug: "pocket-mini-camera",
            price: 19990,
            collection: 2,
            brand: "Veylo",
            specs: {
              [t("Çözünürlük", "Resolution")]: "16 MP",
              ["Video"]: "4K 30",
            },
          },
          {
            name: t("Pro DSLR kamera", "Pro DSLR camera"),
            slug: "pro-dslr-camera",
            price: 71900,
            collection: 1,
            brand: "Korden",
            specs: {
              [t("Çözünürlük", "Resolution")]: "45 MP",
              ["Video"]: "8K 30",
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Kulaklıkta ilk dinleme", "A first listen"),
        intro: t(
          "Mağazada aynı parçanın iki bölümünü deneyin.",
          "Take two passages from a familiar song into the store.",
        ),
        paragraphs: [
          t(
            "İlk bölümde yalnız bir vokal olsun. Nefes seslerinin ve kelime sonlarının nasıl duyulduğunu dinleyin.",
            "Start with an isolated vocal. Listen for breaths and the ends of words.",
          ),
          t(
            "İkinci bölümde ritim yoğunlaşınca vokali takip edin. İki kulaklığı karşılaştırırken ses düzeyini eşitleyin.",
            "Follow the same voice as percussion builds. Match the volume when comparing two headphones.",
          ),
        ],
      },
      {
        image: 1,
        title: t("Masada tek kablo", "One cable at the desk"),
        intro: t(
          "USB-C girişinin yanında hangi simgeler var?",
          "Which symbols flank the USB-C socket?",
        ),
        paragraphs: [
          t(
            "Görüntü çıkışını ve güç aktarımını cihazın teknik tablosunda ayrı ayrı kontrol edin.",
            "Check video output and charging separately in the device specifications.",
          ),
          t(
            "Monitörün verebildiği güçle dizüstünün gereksinimini karşılaştırın. Son olarak kablonun her iki özelliği de taşıdığını doğrulayın.",
            "Compare the monitor’s power output to the laptop’s requirements. Finally check that the cable supports both features.",
          ),
        ],
      },
    ],
  });

  // Voltex demo offers, applied before rendering cards, cart and ticker.
  data.promotion = {
    category: 0,
    percent: 15,
    label: t("Tüm kulaklıklarda %15 indirim", "15% off all headphones"),
  };
  const deals: Record<string, number> = {
    "zen-6-pro-phone": 10,
    "drift-portable-speaker": 20,
  };
  for (const p of data.products) {
    const percent =
      p.category === data.promotion.category
        ? data.promotion.percent
        : deals[p.slug];
    if (!percent) continue;
    p.originalPrice = p.price;
    p.price = Math.round(p.price * (100 - percent)) / 100;
  }
  return data;
}
