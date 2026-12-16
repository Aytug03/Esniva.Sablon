import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  return buildCatalog({
    namespace: 7,
    prefix: "STR",
    brand: "Stride",
    collections: [
      t("Yol koşusu", "Road running"),
      t("Arazi", "Trail"),
      t("Antrenman", "Training"),
    ],
    series: [
      {
        category: t("Koşu", "Running"),
        description: t(
          "Ön ayaktaki esneme kanalları adımı takip eder. Örgü üst yüzey ve dolgulu topuk koşu boyunca ayağı sarar.",
          "Forefoot grooves flex with your stride. A knit upper and padded heel wrap the foot throughout your run.",
        ),
        options: {
          [t("Beden", "Size")]: [
            "37",
            "38",
            "39",
            "40",
            "41",
            "42",
            "43",
            "44",
            "45",
          ],
        },
        models: [
          {
            name: t("Limon yeşili koşu ayakkabısı", "Lime running shoe"),
            slug: "lime-running-shoe",
            price: 4990,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "245 g",
              [t("Yapı", "Construction")]: t("File", "Mesh"),
            },
            options: {
              [t("Renk", "Color")]: [t("Limon", "Lime"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Beyaz yol ayakkabısı", "White road shoe"),
            slug: "white-road-shoe",
            price: 4390,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "238 g",
              [t("Yapı", "Construction")]: t("Örgü", "Knit"),
            },
            options: {
              [t("Renk", "Color")]: [t("Beyaz", "White"), t("Mavi", "Blue")],
            },
          },
          {
            name: t("Siyah yarış ayakkabısı", "Black racing shoe"),
            slug: "black-racing-shoe",
            price: 6950,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "198 g",
              [t("Yapı", "Construction")]: t("Karbon plaka", "Carbon plate"),
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Beyaz", "White")],
            },
          },
          {
            name: t("Turuncu arazi ayakkabısı", "Orange trail shoe"),
            slug: "orange-trail-shoe",
            price: 5200,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "290 g",
              [t("Yapı", "Construction")]: t("Dişli taban", "Lugged sole"),
            },
            options: {
              [t("Renk", "Color")]: [
                t("Turuncu", "Orange"),
                t("Siyah", "Black"),
              ],
            },
          },
          {
            name: t("Mavi koşu ayakkabısı", "Blue running shoe"),
            slug: "blue-running-shoe",
            price: 3890,
            collection: 2,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "255 g",
              [t("Yapı", "Construction")]: t("Köpük", "Foam"),
            },
            options: {
              [t("Renk", "Color")]: [t("Mavi", "Blue"), t("Beyaz", "White")],
            },
          },
        ],
      },
      {
        category: t("Çantalar", "Packs"),
        description: t(
          "Omuz askıları tek elle ayarlanır. Sık kullanılan küçük eşyalar dış cebe yerleşir.",
          "Adjust the shoulder straps with one hand. An outer pocket keeps small essentials close.",
        ),
        options: { [t("Beden", "Size")]: ["S/M", "M/L"] },
        models: [
          {
            name: t("Siyah patika çantası", "Black trail backpack"),
            slug: "black-trail-backpack",
            price: 2990,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Patika", "Trail"),
              [t("Ağırlık", "Weight")]: "460 g",
              [t("Yapı", "Construction")]: "15 L",
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Limon", "Lime")],
            },
          },
          {
            name: t("Koşu yeleği", "Lime hydration vest"),
            slug: "lime-hydration-vest",
            price: 2190,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "165 g",
              [t("Yapı", "Construction")]: "5 L",
            },
            options: {
              [t("Renk", "Color")]: [t("Limon", "Lime"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Turuncu yürüyüş çantası", "Orange hiking pack"),
            slug: "orange-hiking-pack",
            price: 4290,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "920 g",
              [t("Yapı", "Construction")]: "32 L",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Turuncu", "Orange"),
                t("Siyah", "Black"),
              ],
            },
          },
          {
            name: t("Mavi günlük çanta", "Blue daypack"),
            slug: "blue-daypack",
            price: 1990,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "370 g",
              [t("Yapı", "Construction")]: "18 L",
            },
            options: {
              [t("Renk", "Color")]: [t("Mavi", "Blue"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Gri katlanır çanta", "Grey rolltop backpack"),
            slug: "grey-rolltop-backpack",
            price: 2450,
            collection: 2,
            specs: {
              [t("Spor", "Sport")]: t("Bisiklet", "Cycling"),
              [t("Ağırlık", "Weight")]: "550 g",
              [t("Yapı", "Construction")]: "24 L",
            },
            options: {
              [t("Renk", "Color")]: [t("Gri", "Grey"), t("Siyah", "Black")],
            },
          },
        ],
      },
      {
        category: t("Dış katman", "Outer layers"),
        description: t(
          "Kol altında pay bırakan kesim, sırt çantasıyla yürürken veya tempoyu yükseltirken kol hareketini serbest tutar.",
          "Extra room under the arms leaves space for a full arm swing with a pack or at a faster pace.",
        ),
        options: { [t("Beden", "Size")]: ["XS", "S", "M", "L", "XL"] },
        models: [
          {
            name: t("Yeşil rüzgârlık", "Lime windbreaker"),
            slug: "lime-windbreaker",
            price: 3290,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "145 g",
              [t("Yapı", "Construction")]: "Ripstop",
            },
            options: {
              [t("Renk", "Color")]: [t("Limon", "Lime"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Siyah dış katman", "Black shell jacket"),
            slug: "black-shell-jacket",
            price: 4590,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Patika", "Trail"),
              [t("Ağırlık", "Weight")]: "365 g",
              [t("Yapı", "Construction")]: t("3 kat", "3 layers"),
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Turuncu yağmurluk", "Orange rain jacket"),
            slug: "orange-rain-jacket",
            price: 3780,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "280 g",
              [t("Yapı", "Construction")]: t("2 kat", "2 layers"),
            },
            options: {
              [t("Renk", "Color")]: [t("Turuncu", "Orange"), t("Mavi", "Blue")],
            },
          },
          {
            name: t("Mavi anorak", "Blue anorak"),
            slug: "blue-anorak",
            price: 3690,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "315 g",
              [t("Yapı", "Construction")]: t("Naylon", "Nylon"),
            },
            options: {
              [t("Renk", "Color")]: [t("Mavi", "Blue"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Beyaz koşu ceketi", "White running jacket"),
            slug: "white-running-jacket",
            price: 2790,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "170 g",
              [t("Yapı", "Construction")]: t("File", "Mesh"),
            },
            options: {
              [t("Renk", "Color")]: [t("Beyaz", "White"), t("Limon", "Lime")],
            },
          },
        ],
      },
      {
        category: t("Şort", "Shorts"),
        description: t(
          "Geniş bel bandı ve düz iç dikişler tekrarlanan hareketlerde pürüzsüz bir iç yüzey sunar.",
          "A broad waistband and flat seams keep the interior smooth through repeated movement.",
        ),
        options: { [t("Beden", "Size")]: ["XS", "S", "M", "L", "XL"] },
        models: [
          {
            name: t("Siyah koşu şortu", "Black running shorts"),
            slug: "black-running-shorts",
            price: 1290,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "118 g",
              [t("Yapı", "Construction")]: "13 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Mavi antrenman şortu", "Blue training shorts"),
            slug: "blue-training-shorts",
            price: 1190,
            collection: 2,
            specs: {
              [t("Spor", "Sport")]: "Fitness",
              [t("Ağırlık", "Weight")]: "150 g",
              [t("Yapı", "Construction")]: "18 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Mavi", "Blue"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Gri bisiklet şortu", "Grey cycling shorts"),
            slug: "grey-cycling-shorts",
            price: 1690,
            collection: 2,
            specs: {
              [t("Spor", "Sport")]: t("Bisiklet", "Cycling"),
              [t("Ağırlık", "Weight")]: "205 g",
              [t("Yapı", "Construction")]: "21 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Gri", "Grey"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Yeşil patika şortu", "Green trail shorts"),
            slug: "green-trail-shorts",
            price: 1550,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Patika", "Trail"),
              [t("Ağırlık", "Weight")]: "145 g",
              [t("Yapı", "Construction")]: "16 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Yeşil", "Green"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Turuncu yarış şortu", "Orange race shorts"),
            slug: "orange-race-shorts",
            price: 1340,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "89 g",
              [t("Yapı", "Construction")]: "8 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Turuncu", "Orange"),
                t("Siyah", "Black"),
              ],
            },
          },
        ],
      },
      {
        category: t("Suluk", "Hydration"),
        description: t(
          "Geniş ağız, doldurmayı ve antrenman sonunda içini yıkamayı kolaylaştırır.",
          "A wide opening makes refills simple and gives access for cleaning after training.",
        ),
        options: { [t("Hacim", "Volume")]: ["500 ml", "750 ml"] },
        models: [
          {
            name: t("Çelik suluk", "Steel water bottle"),
            slug: "steel-water-bottle",
            price: 920,
            collection: 2,
            specs: {
              [t("Spor", "Sport")]: "Fitness",
              [t("Ağırlık", "Weight")]: "225 g",
              [t("Yapı", "Construction")]: t("Çelik", "Steel"),
            },
          },
          {
            name: t("Yeşil spor matarası", "Lime sport bottle"),
            slug: "lime-sport-bottle",
            price: 490,
            collection: 2,
            specs: {
              [t("Spor", "Sport")]: t("Bisiklet", "Cycling"),
              [t("Ağırlık", "Weight")]: "98 g",
              [t("Yapı", "Construction")]: "PP",
            },
          },
          {
            name: t("Siyah termos", "Black thermal flask"),
            slug: "black-thermal-flask",
            price: 1290,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "360 g",
              [t("Yapı", "Construction")]: t("Çift duvar", "Double wall"),
            },
          },
          {
            name: t("Şeffaf yumuşak matara", "Clear running flask"),
            slug: "clear-running-flask",
            price: 640,
            collection: 0,
            specs: {
              [t("Spor", "Sport")]: t("Koşu", "Running"),
              [t("Ağırlık", "Weight")]: "42 g",
              [t("Yapı", "Construction")]: "TPU",
            },
          },
          {
            name: t("Mavi karıştırıcı", "Blue shaker bottle"),
            slug: "blue-shaker-bottle",
            price: 590,
            collection: 2,
            specs: {
              [t("Spor", "Sport")]: "Fitness",
              [t("Ağırlık", "Weight")]: "137 g",
              [t("Yapı", "Construction")]: "PP",
            },
          },
        ],
      },
      {
        category: t("Yürüyüş", "Hiking"),
        description: t(
          "Güçlendirilmiş burun, derin taban kanalları ve bilek çevresini kavrayan bağcık sistemi bir arada.",
          "A reinforced toe meets deep tread channels and lacing that wraps the ankle.",
        ),
        options: {
          [t("Beden", "Size")]: [
            "37",
            "38",
            "39",
            "40",
            "41",
            "42",
            "43",
            "44",
            "45",
          ],
        },
        models: [
          {
            name: t("Taba yürüyüş botu", "Tan hiking boots"),
            slug: "tan-hiking-boots",
            price: 6200,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "495 g",
              [t("Yapı", "Construction")]: t("Nubuk", "Nubuck"),
            },
            options: {
              [t("Renk", "Color")]: [t("Taba", "Tan"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Siyah trekking botu", "Black trekking boots"),
            slug: "black-trekking-boots",
            price: 7300,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "575 g",
              [t("Yapı", "Construction")]: t("Deri", "Leather"),
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Taba", "Tan")],
            },
          },
          {
            name: t("Zeytin patika botu", "Olive trail boots"),
            slug: "olive-trail-boots",
            price: 5790,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "450 g",
              [t("Yapı", "Construction")]: t("File", "Mesh"),
            },
            options: {
              [t("Renk", "Color")]: [t("Zeytin", "Olive"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Gri yaklaşım botu", "Grey approach boots"),
            slug: "grey-approach-boots",
            price: 6500,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "470 g",
              [t("Yapı", "Construction")]: t("Süet", "Suede"),
            },
            options: {
              [t("Renk", "Color")]: [t("Gri", "Grey"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Turuncu dağ botu", "Orange alpine boots"),
            slug: "orange-alpine-boots",
            price: 8600,
            collection: 1,
            specs: {
              [t("Spor", "Sport")]: t("Yürüyüş", "Hiking"),
              [t("Ağırlık", "Weight")]: "710 g",
              [t("Yapı", "Construction")]: t("Sert taban", "Rigid sole"),
            },
            options: {
              [t("Renk", "Color")]: [t("Turuncu", "Orange"), t("Gri", "Grey")],
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Parkuru okumak", "Reading the route"),
        intro: t(
          "Asfalttan toprağa geçtiğiniz noktaları işaretleyin.",
          "Mark the places where pavement gives way to dirt.",
        ),
        paragraphs: [
          t(
            "Son üç rotanızda en uzun zamanı hangi zeminde geçirdiniz? Haritadaki mesafe ve koşu süresi farklı cevaplar verebilir.",
            "On your last three outings, where did you spend most of your time? Distance and time can tell different stories.",
          ),
          t(
            "Ayakkabı seçerken sık kullandığınız zemini ve son kilometrede ayağınızın nasıl hissettiğini birlikte düşünün.",
            "When comparing shoes, consider your most frequent surface and how your feet felt in the final kilometre.",
          ),
        ],
      },
      {
        image: 1,
        title: t("Çantadaki boşluk", "Room in the pack"),
        intro: t(
          "Kısa bir rota için önce her şeyi yere serin.",
          "Lay out the contents of your pack before a short outing.",
        ),
        paragraphs: [
          t(
            "Yolda elinizin altında olması gerekenleri bir kenara alın. Fermuarlı küçük gözleri bu grup için ayırın.",
            "Set aside what you need within reach. Reserve small zip pockets for those items.",
          ),
          t(
            "Fazladan bir katmanı çıkarınca çantada nereye koyacağınızı deneyin. En iyi test, aynı çantayla kısa bir tur atmaktır.",
            "Practise stowing a layer once you take it off. Try a short loop with the packed bag to see how it rides.",
          ),
        ],
      },
    ],
  });
}
