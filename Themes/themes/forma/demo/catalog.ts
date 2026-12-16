import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  return buildCatalog({
    namespace: 3,
    prefix: "FRM",
    brand: "Forma",
    collections: [
      t("Salon", "Living room"),
      t("Okuma köşesi", "Reading corner"),
      t("Yatak odası", "Bedroom"),
    ],
    series: [
      {
        category: t("Berjer", "Chairs"),
        description: t(
          "Hafifçe geriye eğilen sırt ve dirsek hizasındaki kolçaklar uzun okumalar için tasarlandı.",
          "A slight recline and elbow-height armrests invite long reading sessions.",
        ),
        options: {
          [t("Renk", "Color")]: [
            t("Kum", "Sand"),
            t("Kil", "Clay"),
            t("Yosun", "Moss"),
          ],
        },
        models: [
          {
            name: t("Ceviz dinlenme koltuğu", "Walnut lounge chair"),
            slug: "walnut-lounge-chair",
            price: 19500,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Ceviz", "Walnut"),
              [t("Ölçüler", "Dimensions")]: "72 × 76 × 78 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Keten", "Linen"),
                t("Bukle", "Bouclé"),
              ],
            },
          },
          {
            name: t("Bej bukle berjer", "Beige bouclé chair"),
            slug: "beige-boucle-chair",
            price: 22000,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Bukle", "Bouclé"),
              [t("Ölçüler", "Dimensions")]: "80 × 84 × 70 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Bukle", "Bouclé"),
                t("Keten", "Linen"),
              ],
            },
          },
          {
            name: t("Kiremit deri koltuk", "Rust leather chair"),
            slug: "rust-leather-chair",
            price: 28900,
            collection: 2,
            specs: {
              [t("Malzeme", "Material")]: t("Deri", "Leather"),
              [t("Ölçüler", "Dimensions")]: "76 × 80 × 82 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Deri", "Leather"),
                t("Süet", "Suede"),
              ],
            },
          },
          {
            name: t("Zeytin kadife berjer", "Olive velvet armchair"),
            slug: "olive-velvet-armchair",
            price: 18300,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Kadife", "Velvet"),
              [t("Ölçüler", "Dimensions")]: "70 × 75 × 86 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Kadife", "Velvet"),
                t("Keten", "Linen"),
              ],
            },
          },
          {
            name: t("Meşe sallanan koltuk", "Oak rocking chair"),
            slug: "oak-rocking-chair",
            price: 24900,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Meşe", "Oak"),
              [t("Ölçüler", "Dimensions")]: "68 × 96 × 91 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Keten", "Linen"),
                t("Yün", "Wool"),
              ],
            },
          },
        ],
      },
      {
        category: t("Kanepeler", "Sofas"),
        description: t(
          "Derin oturum ve çıkarılabilir sırt minderleri, oturma alanını gün içinde yeniden düzenlemeyi kolaylaştırır.",
          "Deep seating and removable back cushions let you rearrange your living space throughout the day.",
        ),
        options: {
          [t("Renk", "Color")]: [
            t("Krem", "Cream"),
            t("Gri", "Grey"),
            t("Kahve", "Brown"),
            t("Yeşil", "Green"),
          ],
        },
        models: [
          {
            name: t("Krem kanepe", "Cream sofa"),
            slug: "cream-sofa",
            price: 45500,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Keten", "Linen"),
              [t("Ölçüler", "Dimensions")]: "218 × 92 × 77 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Keten", "Linen"),
                t("Yün", "Wool"),
              ],
            },
          },
          {
            name: t("Kum modüler kanepe", "Sand modular sofa"),
            slug: "sand-modular-sofa",
            price: 69500,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Ölçüler", "Dimensions")]: "315 × 115 × 72 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Pamuk", "Cotton"),
                t("Keten", "Linen"),
              ],
            },
          },
          {
            name: t("Kahverengi deri kanepe", "Brown leather sofa"),
            slug: "brown-leather-sofa",
            price: 79000,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Deri", "Leather"),
              [t("Ölçüler", "Dimensions")]: "235 × 96 × 80 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Deri", "Leather"),
                t("Süet", "Suede"),
              ],
            },
          },
          {
            name: t("Gri ikili kanepe", "Grey loveseat"),
            slug: "grey-loveseat",
            price: 33900,
            collection: 2,
            specs: {
              [t("Malzeme", "Material")]: t("Yün", "Wool"),
              [t("Ölçüler", "Dimensions")]: "168 × 85 × 82 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Yün", "Wool"),
                t("Pamuk", "Cotton"),
              ],
            },
          },
          {
            name: t("Yeşil kadife kanepe", "Green velvet sofa"),
            slug: "green-velvet-sofa",
            price: 56900,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Kadife", "Velvet"),
              [t("Ölçüler", "Dimensions")]: "216 × 98 × 78 cm",
            },
            options: {
              [t("Kumaş", "Upholstery")]: [
                t("Kadife", "Velvet"),
                t("Keten", "Linen"),
              ],
            },
          },
        ],
      },
      {
        category: t("Sehpalar", "Tables"),
        description: t(
          "Alçak tabla kanepe hizasında kalır ve odanın karşı duvarına kesintisiz bir bakış sunar.",
          "The low top sits level with the sofa seat to preserve views across the room.",
        ),
        options: {
          [t("Yüzey", "Finish")]: [t("Mat", "Matte"), t("Parlak", "Gloss")],
        },
        models: [
          {
            name: t("Yuvarlak ceviz sehpa", "Round walnut coffee table"),
            slug: "round-walnut-coffee-table",
            price: 13500,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Ceviz", "Walnut"),
              [t("Ölçüler", "Dimensions")]: "Ø 80 × 38 cm",
            },
          },
          {
            name: t("Oval meşe sehpa", "Oval oak table"),
            slug: "oval-oak-table",
            price: 12900,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Meşe", "Oak"),
              [t("Ölçüler", "Dimensions")]: "120 × 65 × 36 cm",
            },
          },
          {
            name: t("Kare traverten sehpa", "Square travertine table"),
            slug: "square-travertine-table",
            price: 18500,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Traverten", "Travertine"),
              [t("Ölçüler", "Dimensions")]: "75 × 75 × 34 cm",
            },
          },
          {
            name: t("Cam orta sehpa", "Glass coffee table"),
            slug: "glass-coffee-table",
            price: 11900,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Cam", "Glass"),
              [t("Ölçüler", "Dimensions")]: "105 × 62 × 40 cm",
            },
          },
          {
            name: t("Siyah zigon sehpa", "Black nesting tables"),
            slug: "black-nesting-tables",
            price: 9800,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
              [t("Ölçüler", "Dimensions")]: "Ø 45 × 44 cm",
            },
          },
        ],
      },
      {
        category: t("Aydınlatma", "Lighting"),
        description: t(
          "Dengeyi sağlayan ağır taban ve ayak anahtarı sayesinde düğmeye ulaşmak için eğilmeniz gerekmez.",
          "A weighted base keeps the lamp steady. Use the foot switch without reaching behind the shade.",
        ),
        options: { [t("Işık", "Light")]: ["2700 K", "3000 K", "4000 K"] },
        models: [
          {
            name: t("Pirinç lambader", "Brass floor lamp"),
            slug: "brass-floor-lamp",
            price: 8400,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Pirinç", "Brass"),
              [t("Ölçüler", "Dimensions")]: "158 cm",
            },
          },
          {
            name: t("Kâğıt küre lamba", "Paper globe lamp"),
            slug: "paper-globe-lamp",
            price: 6900,
            collection: 2,
            specs: {
              [t("Malzeme", "Material")]: t("Kâğıt", "Paper"),
              [t("Ölçüler", "Dimensions")]: "145 cm",
            },
          },
          {
            name: t("Siyah yay lambader", "Black arc floor lamp"),
            slug: "black-arc-floor-lamp",
            price: 12400,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Çelik", "Steel"),
              [t("Ölçüler", "Dimensions")]: "210 cm",
            },
          },
          {
            name: t("Tripod lambader", "Tripod floor lamp"),
            slug: "tripod-floor-lamp",
            price: 8900,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Meşe", "Oak"),
              [t("Ölçüler", "Dimensions")]: "165 cm",
            },
          },
          {
            name: t("Krom okuma lambası", "Chrome reading lamp"),
            slug: "chrome-reading-lamp",
            price: 7900,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Krom", "Chrome"),
              [t("Ölçüler", "Dimensions")]: "130 cm",
            },
          },
        ],
      },
      {
        category: t("Depolama", "Storage"),
        description: t(
          "İçerideki ayarlanabilir raflar, dergilerden servis tabaklarına kadar farklı yükseklikteki eşyalara yer açar.",
          "Adjustable shelves make space for objects of different heights, from magazines to serving platters.",
        ),
        options: {
          [t("Kulp", "Pulls")]: [t("Pirinç", "Brass"), t("Siyah", "Black")],
        },
        models: [
          {
            name: t("Ceviz konsol", "Walnut sideboard"),
            slug: "walnut-sideboard",
            price: 24900,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Ceviz", "Walnut"),
              [t("Ölçüler", "Dimensions")]: "180 × 45 × 76 cm",
            },
          },
          {
            name: t("Beyaz alçak dolap", "White low cabinet"),
            slug: "white-low-cabinet",
            price: 18800,
            collection: 2,
            specs: {
              [t("Malzeme", "Material")]: t("Lake", "Lacquer"),
              [t("Ölçüler", "Dimensions")]: "145 × 40 × 60 cm",
            },
          },
          {
            name: t("Meşe hasır konsol", "Oak rattan sideboard"),
            slug: "oak-rattan-sideboard",
            price: 22750,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Hasır", "Rattan"),
              [t("Ölçüler", "Dimensions")]: "160 × 42 × 77 cm",
            },
          },
          {
            name: t("Siyah dresuar", "Black console"),
            slug: "black-console",
            price: 19500,
            collection: 2,
            specs: {
              [t("Malzeme", "Material")]: t("Meşe", "Oak"),
              [t("Ölçüler", "Dimensions")]: "120 × 38 × 85 cm",
            },
          },
          {
            name: t("Zeytin metal dolap", "Olive metal cabinet"),
            slug: "olive-metal-cabinet",
            price: 16900,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: "Metal",
              [t("Ölçüler", "Dimensions")]: "95 × 40 × 102 cm",
            },
          },
        ],
      },
      {
        category: t("Halılar", "Rugs"),
        description: t(
          "Dokumadaki küçük ton geçişleri, gün ışığının yönü değiştikçe yüzeye derinlik katar.",
          "Subtle shifts in the weave give the surface depth as daylight moves across the room.",
        ),
        models: [
          {
            name: t("Fildişi yün halı", "Ivory wool rug"),
            slug: "ivory-wool-rug",
            price: 17900,
            collection: 2,
            specs: {
              [t("Malzeme", "Material")]: t("Yün", "Wool"),
              [t("Kalınlık", "Thickness")]: "12 mm",
            },
            options: {
              [t("Ölçüler", "Dimensions")]: ["160 × 230 cm", "200 × 300 cm"],
            },
          },
          {
            name: t("Çizgili kilim", "Striped rug"),
            slug: "striped-rug",
            price: 7500,
            collection: 2,
            specs: {
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Kalınlık", "Thickness")]: "4 mm",
            },
            options: {
              [t("Ölçüler", "Dimensions")]: ["140 × 200 cm", "160 × 230 cm"],
            },
          },
          {
            name: t("Kiremit dokuma halı", "Rust woven rug"),
            slug: "rust-woven-rug",
            price: 11600,
            collection: 2,
            specs: {
              [t("Malzeme", "Material")]: t("Keten", "Linen"),
              [t("Kalınlık", "Thickness")]: "6 mm",
            },
            options: {
              [t("Ölçüler", "Dimensions")]: ["160 × 230 cm", "200 × 300 cm"],
            },
          },
          {
            name: t("Yuvarlak jüt halı", "Round jute rug"),
            slug: "round-jute-rug",
            price: 8500,
            collection: 1,
            specs: {
              [t("Malzeme", "Material")]: t("Jüt", "Jute"),
              [t("Kalınlık", "Thickness")]: "9 mm",
            },
            options: { [t("Ölçüler", "Dimensions")]: ["Ø 140 cm", "Ø 180 cm"] },
          },
          {
            name: t("Geometrik desenli halı", "Geometric rug"),
            slug: "geometric-rug",
            price: 13500,
            collection: 0,
            specs: {
              [t("Malzeme", "Material")]: t("Yün", "Wool"),
              [t("Kalınlık", "Thickness")]: "8 mm",
            },
            options: {
              [t("Ölçüler", "Dimensions")]: ["160 × 230 cm", "200 × 300 cm"],
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Pencerenin yanındaki koltuk", "A chair by the window"),
        intro: t(
          "Okuma köşesini yerleştirirken ilk ölçü gün ışığının açısıdır.",
          "Begin with the angle of daylight when planning a reading corner.",
        ),
        paragraphs: [
          t(
            "Bir kitabı açık tutun ve koltuğu ışık sayfaya yandan düşene kadar çevirin. Gölgenin iki sayfada nasıl değiştiğine bakın.",
            "Hold a book open and turn the chair until light falls across it from one side. Watch how the shadows change on each page.",
          ),
          t(
            "Sehpa, kolunuzu uzattığınız yerde dursun. Akşam aynı testi lambaderi omuz hizasının gerisine alarak deneyin.",
            "Put a small table within arm’s reach. Repeat the test at dusk with a floor lamp just behind your shoulder.",
          ),
        ],
      },
      {
        image: 1,
        title: t("Sehpanın kapladığı alan", "The footprint of a table"),
        intro: t(
          "Bir rulo kâğıt bant ile odanın planını deneyin.",
          "Try a new floor plan with a roll of paper tape.",
        ),
        paragraphs: [
          t(
            "Sehpanın kenarlarını zeminde işaretleyin. Kapıdan kanepeye bir tepsiyle yürüyerek geçişi kontrol edin.",
            "Mark the corners of the table on the floor. Walk from the door to the sofa carrying a tray to check the route.",
          ),
          t(
            "Köşeler dar geliyorsa aynı genişlikte oval bir form çizin. Değişen geçiş alanını tekrar deneyin.",
            "If corners get in the way, outline an oval of the same width and take the walk again.",
          ),
        ],
      },
    ],
  });
}
