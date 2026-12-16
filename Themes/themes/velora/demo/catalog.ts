import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  return buildCatalog({
    namespace: 6,
    prefix: "VEL",
    brand: "Velora",
    collections: [
      t("İmza serisi", "Signatures"),
      t("İnci bahçesi", "Pearl garden"),
      t("Hediye seçkisi", "Gifts"),
    ],
    series: [
      {
        category: t("Yüzük", "Rings"),
        description: t(
          "İç yüzeyi hafif bombeli olan halka parmağın hareketini izler. İnce profil ikinci bir yüzüğe yer bırakır.",
          "A gently rounded interior follows the finger. The narrow profile leaves room for a second band.",
        ),
        options: {
          [t("Yüzük ölçüsü", "Ring size")]: [
            "10",
            "11",
            "12",
            "13",
            "14",
            "15",
            "16",
            "17",
          ],
        },
        models: [
          {
            name: t("Altın tektaş", "Solitaire gold ring"),
            slug: "solitaire-gold-ring",
            price: 24500,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Pırlanta", "Diamond"),
            },
          },
          {
            name: t("Pavé yüzük", "Pavé ring"),
            slug: "pave-ring",
            price: 19500,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Pırlanta", "Diamond"),
            },
          },
          {
            name: t("Zümrüt yüzük", "Emerald ring"),
            slug: "emerald-ring",
            price: 32000,
            collection: 2,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Zümrüt", "Emerald"),
            },
          },
          {
            name: t("Pembe altın alyans", "Rose gold band"),
            slug: "rose-gold-band",
            price: 13900,
            collection: 2,
            specs: {
              ["Metal"]: t("14 ayar pembe altın", "14k rose gold"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("Safir yüzük", "Sapphire ring"),
            slug: "sapphire-ring",
            price: 28500,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Safir", "Sapphire"),
            },
          },
        ],
      },
      {
        category: t("Kolye uçları", "Pendants"),
        description: t(
          "İnce zincir üzerindeki hareketli uç, köprücük kemiği hizasında ışığı yakalar.",
          "A moving pendant on a fine chain catches the light at the collarbone.",
        ),
        options: { [t("Uzunluk", "Length")]: ["40 cm", "45 cm", "50 cm"] },
        models: [
          {
            name: t("Altın damla kolye", "Gold pendant necklace"),
            slug: "gold-pendant-necklace",
            price: 12500,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("Yuvarlak madalyon", "Round medallion necklace"),
            slug: "round-medallion-necklace",
            price: 16500,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Oniks", "Onyx"),
            },
          },
          {
            name: t("Yakut kolye", "Ruby pendant"),
            slug: "ruby-pendant",
            price: 28500,
            collection: 2,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Yakut", "Ruby"),
            },
          },
          {
            name: t("Yıldız kolye", "Star pendant"),
            slug: "star-pendant",
            price: 11750,
            collection: 2,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Pırlanta", "Diamond"),
            },
          },
          {
            name: t("Kalp kolye", "Heart pendant"),
            slug: "heart-pendant",
            price: 13900,
            collection: 2,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Kuvars", "Quartz"),
            },
          },
        ],
      },
      {
        category: t("Küpe", "Earrings"),
        description: t(
          "Çift olarak sunulan küpelerde arka bağlantı, önden bakıldığında ana formun arkasında kalır.",
          "Sold as a pair, these earrings conceal the fastening behind the front silhouette.",
        ),
        options: {
          [t("Sunum", "Packaging")]: [
            t("Kutu", "Box"),
            t("Hediye kesesi", "Gift pouch"),
          ],
        },
        models: [
          {
            name: t("Altın halka küpe", "Gold hoop earrings"),
            slug: "gold-hoop-earrings",
            price: 14900,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("İnci çivi küpe", "Pearl studs"),
            slug: "pearl-studs",
            price: 11800,
            collection: 1,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("İnci", "Pearl"),
            },
          },
          {
            name: t("Pırlanta damla küpe", "Diamond drops"),
            slug: "diamond-drops",
            price: 27900,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Pırlanta", "Diamond"),
            },
          },
          {
            name: t("Burgu halka küpe", "Twisted hoops"),
            slug: "twisted-hoops",
            price: 16300,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("Zümrüt çivi küpe", "Emerald studs"),
            slug: "emerald-studs",
            price: 18400,
            collection: 2,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Zümrüt", "Emerald"),
            },
          },
        ],
      },
      {
        category: t("Bileklik", "Bracelets"),
        description: t(
          "Bileğin üstünde yumuşak bir çizgi oluşturan parçayı tek başına ya da bir saatle birlikte kullanın.",
          "Wear this soft line around the wrist on its own or next to a watch.",
        ),
        options: {
          [t("Çevre", "Circumference")]: ["16 cm", "17 cm", "18 cm", "19 cm"],
        },
        models: [
          {
            name: t("Altın zincir bileklik", "Gold chain bracelet"),
            slug: "gold-chain-bracelet",
            price: 19900,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("Gümüş kelepçe", "Silver cuff"),
            slug: "silver-cuff",
            price: 5400,
            collection: 2,
            specs: {
              ["Metal"]: t("925 gümüş", "Sterling silver"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("Suyolu bileklik", "Tennis bracelet"),
            slug: "tennis-bracelet",
            price: 38500,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Pırlanta", "Diamond"),
            },
          },
          {
            name: t("Pembe altın bilezik", "Rose gold bangle"),
            slug: "rose-gold-bangle",
            price: 26900,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar pembe altın", "14k rose gold"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("İnci bileklik", "Pearl bracelet"),
            slug: "pearl-bracelet",
            price: 12900,
            collection: 1,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("İnci", "Pearl"),
            },
          },
        ],
      },
      {
        category: t("Broş", "Brooches"),
        description: t(
          "İnce iğne arkadaki küçük yuvaya oturur. Yaka, şal veya ceket cebine iliştirilebilir.",
          "The fine pin tucks into a discreet catch. Wear it on a lapel, scarf or jacket pocket.",
        ),
        options: {
          [t("Sunum", "Packaging")]: [
            t("Kutu", "Box"),
            t("Hediye kesesi", "Gift pouch"),
          ],
        },
        models: [
          {
            name: t("Altın yaprak broş", "Gold leaf brooch"),
            slug: "gold-leaf-brooch",
            price: 8500,
            collection: 2,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("Çiçek broş", "Flower brooch"),
            slug: "flower-brooch",
            price: 11400,
            collection: 2,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Ametist", "Amethyst"),
            },
          },
          {
            name: t("İnci iğne", "Pearl pin"),
            slug: "pearl-pin",
            price: 7900,
            collection: 1,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("İnci", "Pearl"),
            },
          },
          {
            name: t("Gümüş fiyonk broş", "Silver bow brooch"),
            slug: "silver-bow-brooch",
            price: 4350,
            collection: 2,
            specs: {
              ["Metal"]: t("925 gümüş", "Sterling silver"),
              [t("Taş", "Stone")]: t("Taşsız", "Unadorned"),
            },
          },
          {
            name: t("Altın güneş broş", "Gold sunburst brooch"),
            slug: "gold-sunburst-brooch",
            price: 13900,
            collection: 0,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Sitrin", "Citrine"),
            },
          },
        ],
      },
      {
        category: t("İnciler", "Pearls"),
        description: t(
          "İncilerin sedefli yüzeyindeki küçük ton farkları hareket ettikçe görünür olur.",
          "Subtle tonal differences on the nacre become visible as the pearls move.",
        ),
        options: { [t("Uzunluk", "Length")]: ["40 cm", "45 cm", "50 cm"] },
        models: [
          {
            name: t("İnci dizi kolye", "Pearl strand necklace"),
            slug: "pearl-strand-necklace",
            price: 18500,
            collection: 1,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Tatlı su incisi", "Freshwater pearl"),
            },
          },
          {
            name: t("Barok inci kolye", "Baroque pearls"),
            slug: "baroque-pearls",
            price: 21700,
            collection: 1,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Barok inci", "Baroque pearl"),
            },
          },
          {
            name: t("Siyah inci kolye", "Black pearl necklace"),
            slug: "black-pearl-necklace",
            price: 33500,
            collection: 1,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Siyah inci", "Black pearl"),
            },
          },
          {
            name: t("Çift sıra inci", "Double strand pearls"),
            slug: "double-strand-pearls",
            price: 29200,
            collection: 1,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Kültür incisi", "Cultured pearl"),
            },
          },
          {
            name: t("Tek inci tasma", "Single pearl choker"),
            slug: "single-pearl-choker",
            price: 9300,
            collection: 1,
            specs: {
              ["Metal"]: t("14 ayar altın", "14k gold"),
              [t("Taş", "Stone")]: t("Akoya incisi", "Akoya pearl"),
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Bir yüzüğün ölçüsü", "The fit of a ring"),
        intro: t(
          "Ölçü alırken aynı elde takılan bir yüzük seçin.",
          "Choose a ring worn on the same hand.",
        ),
        paragraphs: [
          t(
            "İç çeperin en geniş yerini milimetre cinsinden ölçün. Halkanın metal kısmını bu ölçüye katmayın.",
            "Measure across the widest part of the opening in millimetres. Exclude the thickness of the metal.",
          ),
          t(
            "Ölçüyü ve rahat ettiğiniz halka genişliğini birlikte not alın. Yüzük tablosunda iki ölçü arasındaysanız atölyeden yardım isteyin.",
            "Record the measurement alongside the width of the band you find comfortable. Ask the workshop for a fitting if you fall between sizes.",
          ),
        ],
      },
      {
        image: 1,
        title: t("İnci bahçesinde", "In the pearl garden"),
        intro: t(
          "Seçkinin çıkış noktası ışığın su yüzeyindeki küçük kırılmalarıydı.",
          "Small ripples of light on water sparked this collection.",
        ),
        paragraphs: [
          t(
            "İlk diziyi hazırlarken irili ufaklı incileri mat bir kumaşa serdik. İki açık ton arasına yerleştirilen tek bir koyu inci dizinin ritmini değiştirdi.",
            "We laid pearls of different sizes on matte cloth. A single dark bead between two pale ones changed the rhythm of the strand.",
          ),
          t(
            "Bu küçük karşıtlık bugün de çift sıra kolyenin alt dizisinde görülebilir. Üst sıra tene yakın, alt sıra serbest durur.",
            "That small contrast remains in the lower strand of the double necklace. Its upper row sits close to the skin while the lower one falls free.",
          ),
        ],
      },
    ],
  });
}
