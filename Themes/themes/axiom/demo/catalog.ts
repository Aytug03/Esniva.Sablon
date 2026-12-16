import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  return buildCatalog({
    namespace: 10,
    prefix: "AXM",
    brand: "Axiom",
    collections: [
      t("Bakım stoğu", "Maintenance stock"),
      t("Üretim hattı", "Production line"),
      t("Ölçüm odası", "Metrology room"),
    ],
    series: [
      {
        category: t("Rulman", "Bearings"),
        description: t(
          "Bakım listesine eklemeden önce çap, genişlik ve yatak tipini satın alma kaydıyla karşılaştırın.",
          "Compare diameter, width and housing type against the procurement record before adding to a maintenance list.",
        ),
        options: {
          [t("Ambalaj", "Packaging")]: [t("Kutu", "Box"), t("Tepsi", "Tray")],
        },
        models: [
          {
            name: t("Bilyalı rulman", "Steel ball bearing"),
            slug: "steel-ball-bearing",
            price: 119,
            collection: 0,
            brand: "Axiom",
            min: 10,
            specs: {
              [t("Tip", "Type")]: "6204",
              [t("Ölçü", "Dimensions")]: "20 × 47 × 14 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Kapalı rulman", "Sealed black bearing"),
            slug: "sealed-black-bearing",
            price: 149,
            collection: 0,
            brand: "Norvic",
            min: 10,
            specs: {
              [t("Tip", "Type")]: "6205-2RS",
              [t("Ölçü", "Dimensions")]: "25 × 52 × 15 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Konik makaralı rulman", "Tapered roller bearing"),
            slug: "tapered-roller-bearing",
            price: 359,
            collection: 0,
            brand: "Axiom",
            min: 5,
            specs: {
              [t("Tip", "Type")]: "30206",
              [t("Ölçü", "Dimensions")]: "30 × 62 × 17.25 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Flanşlı yatak", "Flange bearing"),
            slug: "flange-bearing",
            price: 495,
            collection: 1,
            brand: "Varen",
            min: 4,
            specs: {
              [t("Tip", "Type")]: "UCF204",
              [t("Ölçü", "Dimensions")]: "20 × 86 mm",
              [t("Malzeme", "Material")]: t("Döküm", "Cast iron"),
            },
          },
          {
            name: t("İğneli rulman", "Needle bearing"),
            slug: "needle-bearing",
            price: 175,
            collection: 1,
            brand: "Norvic",
            min: 10,
            specs: {
              [t("Tip", "Type")]: "HK2016",
              [t("Ölçü", "Dimensions")]: "20 × 26 × 16 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
        ],
      },
      {
        category: t("Bağlantı", "Fasteners"),
        description: t(
          "Stok sayımını kolaylaştırmak için her kutu tek bir nominal ölçü ve yüzey seçeneği içerir.",
          "Each box contains one nominal size and finish to simplify inventory counts.",
        ),
        options: {
          [t("Yüzey", "Finish")]: [t("Çinko", "Zinc"), t("Sade", "Plain")],
        },
        models: [
          {
            name: t("Altıgen başlı cıvata", "Hex bolt"),
            slug: "hex-bolt",
            price: 4.5,
            collection: 1,
            brand: "Axiom",
            min: 100,
            specs: {
              [t("Tip", "Type")]: "M8",
              [t("Ölçü", "Dimensions")]: "8 × 40 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("İmbus vida", "Socket screw"),
            slug: "socket-screw",
            price: 5.25,
            collection: 1,
            brand: "Norvic",
            min: 100,
            specs: {
              [t("Tip", "Type")]: "M6",
              [t("Ölçü", "Dimensions")]: "6 × 25 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Dişli çubuk", "Threaded rod"),
            slug: "threaded-rod",
            price: 115,
            collection: 1,
            brand: "Axiom",
            min: 10,
            specs: {
              [t("Tip", "Type")]: "M10",
              [t("Ölçü", "Dimensions")]: "10 × 1000 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Altıgen somun", "Hex nut"),
            slug: "hex-nut",
            price: 2.9,
            collection: 1,
            brand: "Varen",
            min: 200,
            specs: {
              [t("Tip", "Type")]: "M8",
              [t("Ölçü", "Dimensions")]: "13 × 6.5 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Düz pul", "Flat washer"),
            slug: "flat-washer",
            price: 1.2,
            collection: 1,
            brand: "Norvic",
            min: 250,
            specs: {
              [t("Tip", "Type")]: "M8",
              [t("Ölçü", "Dimensions")]: "8.4 × 16 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
        ],
      },
      {
        category: t("Tekerlek", "Castors"),
        description: t(
          "Tek tekerlek ve bağlantı plakası birlikte listelenir. Takım sayısını hesaplarken araç başına adedi belirtin.",
          "Each wheel is listed with its mounting plate. Record the number per trolley when calculating sets.",
        ),
        options: {
          [t("Plaka", "Plate")]: [
            t("Kare", "Square"),
            t("Dikdörtgen", "Rectangular"),
          ],
        },
        models: [
          {
            name: t("Endüstriyel tekerlek", "Industrial caster wheel"),
            slug: "industrial-caster-wheel",
            price: 390,
            collection: 1,
            brand: "Axiom",
            min: 8,
            specs: {
              [t("Tip", "Type")]: "AX-100",
              [t("Ölçü", "Dimensions")]: "Ø 100 mm",
              [t("Malzeme", "Material")]: t("Poliüretan", "Polyurethane"),
            },
          },
          {
            name: t("Siyah döner tekerlek", "Black swivel caster"),
            slug: "black-swivel-caster",
            price: 335,
            collection: 1,
            brand: "Norvic",
            min: 8,
            specs: {
              [t("Tip", "Type")]: "SW-80",
              [t("Ölçü", "Dimensions")]: "Ø 80 mm",
              [t("Malzeme", "Material")]: t("Kauçuk", "Rubber"),
            },
          },
          {
            name: t("Mavi frenli tekerlek", "Blue caster with brake"),
            slug: "blue-caster-with-brake",
            price: 495,
            collection: 0,
            brand: "Axiom",
            min: 4,
            specs: {
              [t("Tip", "Type")]: "BR-125",
              [t("Ölçü", "Dimensions")]: "Ø 125 mm",
              [t("Malzeme", "Material")]: t("Kauçuk", "Rubber"),
            },
          },
          {
            name: t("Beyaz sabit tekerlek", "White fixed caster"),
            slug: "white-fixed-caster",
            price: 279,
            collection: 0,
            brand: "Varen",
            min: 12,
            specs: {
              [t("Tip", "Type")]: "FX-75",
              [t("Ölçü", "Dimensions")]: "Ø 75 mm",
              [t("Malzeme", "Material")]: t("Naylon", "Nylon"),
            },
          },
          {
            name: t("Turuncu ağır tip tekerlek", "Orange heavy caster"),
            slug: "orange-heavy-caster",
            price: 920,
            collection: 1,
            brand: "Norvic",
            min: 4,
            specs: {
              [t("Tip", "Type")]: "HD-200",
              [t("Ölçü", "Dimensions")]: "Ø 200 mm",
              [t("Malzeme", "Material")]: t("Poliüretan", "Polyurethane"),
            },
          },
        ],
      },
      {
        category: t("Manometre", "Gauges"),
        description: t(
          "Karşılaştırma tablosunda gösterge çapı, ölçüm aralığı ve gövde malzemesi bulunur. Bağlantı yönünü ayrıca seçin.",
          "Compare dial diameter, measuring range and case material. Select the connection orientation separately.",
        ),
        options: {
          [t("Bağlantı", "Port")]: [
            t("Alttan", "Bottom"),
            t("Arkadan", "Rear"),
          ],
        },
        models: [
          {
            name: t("Basınç göstergesi", "Pressure gauge"),
            slug: "pressure-gauge",
            price: 420,
            collection: 2,
            brand: "Axiom",
            min: 5,
            specs: {
              [t("Tip", "Type")]: "0–10 bar",
              [t("Ölçü", "Dimensions")]: "Ø 63 mm",
              [t("Malzeme", "Material")]: t(
                "Paslanmaz çelik",
                "Stainless steel",
              ),
            },
          },
          {
            name: t("Dijital manometre", "Digital gauge"),
            slug: "digital-gauge",
            price: 1890,
            collection: 2,
            brand: "Norvic",
            min: 2,
            specs: {
              [t("Tip", "Type")]: "0–16 bar",
              [t("Ölçü", "Dimensions")]: "Ø 80 mm",
              [t("Malzeme", "Material")]: "ABS",
            },
          },
          {
            name: t("Pirinç manometre", "Brass gauge"),
            slug: "brass-gauge",
            price: 510,
            collection: 2,
            brand: "Axiom",
            min: 5,
            specs: {
              [t("Tip", "Type")]: "0–6 bar",
              [t("Ölçü", "Dimensions")]: "Ø 50 mm",
              [t("Malzeme", "Material")]: t("Pirinç", "Brass"),
            },
          },
          {
            name: t("Vakum göstergesi", "Vacuum gauge"),
            slug: "vacuum-gauge",
            price: 650,
            collection: 0,
            brand: "Varen",
            min: 4,
            specs: {
              [t("Tip", "Type")]: "−1–0 bar",
              [t("Ölçü", "Dimensions")]: "Ø 100 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Pano manometresi", "Panel pressure gauge"),
            slug: "panel-pressure-gauge",
            price: 720,
            collection: 2,
            brand: "Norvic",
            min: 5,
            specs: {
              [t("Tip", "Type")]: "0–25 bar",
              [t("Ölçü", "Dimensions")]: "Ø 63 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
        ],
      },
      {
        category: t("Filtreler", "Filters"),
        description: t(
          "Değişim planı için kartuş ve panel ölçülerini bakım listenizdeki kodla eşleştirin.",
          "Match cartridge and panel dimensions to the item code on the maintenance schedule.",
        ),
        options: {
          [t("Ambalaj", "Packaging")]: [t("Kutu", "Box"), t("Sargı", "Wrap")],
        },
        models: [
          {
            name: t("Pileli filtre kartuşu", "Pleated filter cartridge"),
            slug: "pleated-filter-cartridge",
            price: 210,
            collection: 0,
            brand: "Axiom",
            min: 10,
            specs: {
              [t("Tip", "Type")]: "PL-10",
              [t("Ölçü", "Dimensions")]: "Ø 64 × 254 mm",
              [t("Malzeme", "Material")]: "PET",
            },
          },
          {
            name: t("Tel örgü filtre", "Metal mesh filter"),
            slug: "metal-mesh-filter",
            price: 560,
            collection: 0,
            brand: "Norvic",
            min: 5,
            specs: {
              [t("Tip", "Type")]: "MS-20",
              [t("Ölçü", "Dimensions")]: "Ø 70 × 508 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Sargılı filtre", "Blue spun filter"),
            slug: "blue-spun-filter",
            price: 145,
            collection: 0,
            brand: "Axiom",
            min: 20,
            specs: {
              [t("Tip", "Type")]: "SP-10",
              [t("Ölçü", "Dimensions")]: "Ø 63 × 254 mm",
              [t("Malzeme", "Material")]: "PP",
            },
          },
          {
            name: t("Karbon kartuş", "Carbon cartridge"),
            slug: "carbon-cartridge",
            price: 310,
            collection: 1,
            brand: "Varen",
            min: 10,
            specs: {
              [t("Tip", "Type")]: "CB-10",
              [t("Ölçü", "Dimensions")]: "Ø 72 × 254 mm",
              [t("Malzeme", "Material")]: t("Karbon", "Carbon"),
            },
          },
          {
            name: t("Panel hava filtresi", "Air panel filter"),
            slug: "air-panel-filter",
            price: 485,
            collection: 0,
            brand: "Norvic",
            min: 6,
            specs: {
              [t("Tip", "Type")]: "PN-40",
              [t("Ölçü", "Dimensions")]: "400 × 400 mm",
              [t("Malzeme", "Material")]: "PET",
            },
          },
        ],
      },
      {
        category: t("Ölçüm", "Measuring"),
        description: t(
          "Ölçüm aralığını envanter kaydındaki değerle karşılaştırın. Kılıf seçimini sipariş satırında belirtebilirsiniz.",
          "Compare the measuring range to your inventory record. Specify a case on the order line.",
        ),
        options: {
          [t("Kılıf", "Case")]: [t("Standart", "Standard"), t("Sert", "Rigid")],
        },
        models: [
          {
            name: t("Dijital kumpas", "Digital caliper"),
            slug: "digital-caliper",
            price: 980,
            collection: 2,
            brand: "Axiom",
            min: 2,
            specs: {
              [t("Tip", "Type")]: "DC-150",
              [t("Ölçü", "Dimensions")]: "0–150 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Verniyerli kumpas", "Vernier caliper"),
            slug: "vernier-caliper",
            price: 620,
            collection: 2,
            brand: "Norvic",
            min: 3,
            specs: {
              [t("Tip", "Type")]: "VC-200",
              [t("Ölçü", "Dimensions")]: "0–200 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Mikrometre", "Micrometer"),
            slug: "micrometer",
            price: 1190,
            collection: 2,
            brand: "Axiom",
            min: 2,
            specs: {
              [t("Tip", "Type")]: "MC-25",
              [t("Ölçü", "Dimensions")]: "0–25 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Komparatör", "Dial indicator"),
            slug: "dial-indicator",
            price: 1140,
            collection: 2,
            brand: "Varen",
            min: 2,
            specs: {
              [t("Tip", "Type")]: "DI-10",
              [t("Ölçü", "Dimensions")]: "0–10 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Çelik cetvel", "Steel ruler"),
            slug: "steel-ruler",
            price: 120,
            collection: 2,
            brand: "Norvic",
            min: 10,
            specs: {
              [t("Tip", "Type")]: "SR-300",
              [t("Ölçü", "Dimensions")]: "0–300 mm",
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t(
          "Bakım listesinde tekil kodlar",
          "Unique codes for maintenance lists",
        ),
        intro: t(
          "Aynı ürün farklı ekiplerde farklı adlarla anılabilir.",
          "Different teams can use different names for the same item.",
        ),
        paragraphs: [
          t(
            "İki listeyi yan yana açın. Ürün kodu, ölçü ve sipariş birimi için ayrı sütunlar kullanın. Kodla eşleşmeyen satırları inceleme için ayırın.",
            "Open both lists side by side. Keep item code, dimensions and order unit in separate columns. Set aside unmatched rows for review.",
          ),
          t(
            "Kutu ve adet birimlerini toplamadan önce her satırın paket içeriğini doğrulayın. En son güncelleme tarihini kayıt altına alın.",
            "Verify pack contents before combining counts by box and by piece. Record the last revision date.",
          ),
        ],
      },
      {
        image: 1,
        title: t("Teklifleri karşılaştırma", "Comparing quotations"),
        intro: t(
          "Bir fiyat tablosunda miktar kadar teslim kapsamı da önemlidir.",
          "A quote comparison needs delivery scope alongside quantity.",
        ),
        paragraphs: [
          t(
            "Her satırda birim fiyatı, para birimini ve asgari adedi birlikte kaydedin. Önerilen eşdeğerleri ayrı bir sütunda gösterin.",
            "Record unit price, currency and minimum quantity on each line. Put suggested equivalents in a separate column.",
          ),
          t(
            "Paketleme, nakliye ve termin bilgilerini ilgili satıra bağlayın. Eksik alanları fiyat sıralamasından önce tedarikçiye sorun.",
            "Attach packing, freight and lead times to the relevant lines. Clarify missing fields with the supplier before ranking prices.",
          ),
        ],
      },
    ],
  });
}
