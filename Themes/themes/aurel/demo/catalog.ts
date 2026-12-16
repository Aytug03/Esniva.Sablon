import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  const result = buildCatalog({
    namespace: 1,
    prefix: "AUR",
    brand: "Aurel",
    collections: [
      t("Kış günlüğü", "Winter diary"),
      t("Stüdyo seçkisi", "Studio edit"),
      t("Akşam daveti", "After dark"),
    ],
    series: [
      {
        category: t("Dış giyim", "Outerwear"),
        description: t(
          "Omuzdaki hafif pay, ince bir trikoyu ceketin altına rahatça yerleştirmenizi sağlar. Arkadaki yırtmaç adımı serbest bırakır.",
          "A little room at the shoulder makes space for a fine knit. A back vent opens with each step.",
        ),
        options: { [t("Beden", "Size")]: ["34", "36", "38", "40", "42"] },
        models: [
          {
            name: t("Deve tüyü trençkot", "Camel trench coat"),
            slug: "camel-trench-coat",
            price: 11950,
            collection: 0,
            detail: t(
              "Sık dokulu gabardin, geniş yakayı dik tutar.",
              "Tightly woven gabardine gives the broad collar structure.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Gabardin", "Gabardine"),
              [t("Boy", "Length")]: "115 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Deve tüyü", "Camel"), t("Kum", "Sand")],
            },
          },
          {
            name: t("Gece mavisi kuşaklı palto", "Midnight belted coat"),
            slug: "midnight-belted-coat",
            price: 14850,
            collection: 2,
            detail: t(
              "Yumuşak kaşmir kuşak beli hafifçe toplar.",
              "A soft cashmere belt gathers the waist.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Kaşmir", "Cashmere"),
              [t("Boy", "Length")]: "120 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Gece", "Midnight"),
                t("Siyah", "Black"),
              ],
            },
          },
          {
            name: t("Krem kruvaze palto", "Cream double-breasted coat"),
            slug: "cream-double-breasted-coat",
            price: 16500,
            collection: 0,
            detail: t(
              "İki sıra düğme ön yüzü çerçeveler.",
              "Twin rows of buttons frame the front.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Yün", "Wool"),
              [t("Boy", "Length")]: "106 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Krem", "Cream"), t("Gri", "Grey")],
            },
          },
          {
            name: t("Zeytin yeşili yağmurluk", "Olive raincoat"),
            slug: "olive-raincoat",
            price: 8750,
            collection: 1,
            detail: t(
              "Hafif poplin kolayca katlanır.",
              "Light poplin folds neatly for travel.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: "Poplin",
              [t("Boy", "Length")]: "98 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Zeytin", "Olive"),
                t("Lacivert", "Navy"),
              ],
            },
          },
          {
            name: t("Antrasit yün palto", "Charcoal wool coat"),
            slug: "charcoal-wool-coat",
            price: 17800,
            collection: 0,
            detail: t(
              "Tok yün silueti omuzdan aşağı düz taşır.",
              "Dense wool falls straight from the shoulder.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Yün", "Wool"),
              [t("Boy", "Length")]: "118 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Antrasit", "Charcoal"),
                t("Kum", "Sand"),
              ],
            },
          },
        ],
      },
      {
        category: t("Gömlekler", "Shirts"),
        description: t(
          "Manşeti açık bırakarak kolu katlayın ya da ince düğmeyle bilekte toplayın. Hafif kavisli etek ucu pantolonun üzerinde de düzgün durur.",
          "Wear the fine cuff button fastened or roll the sleeve back. A curved hem lets the shirt sit neatly over the waistband.",
        ),
        options: { [t("Beden", "Size")]: ["XS", "S", "M", "L", "XL"] },
        models: [
          {
            name: t("Fildişi ipek gömlek", "Ivory silk shirt"),
            slug: "ivory-silk-shirt",
            price: 4950,
            collection: 1,
            detail: t(
              "İpek yüzey gün ışığında sedef gibi parlar.",
              "Silk catches daylight with a pearl sheen.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("İpek", "Silk"),
              [t("Kalıp", "Fit")]: t("Rahat", "Relaxed"),
            },
            options: {
              [t("Renk", "Color")]: [
                t("Fildişi", "Ivory"),
                t("Siyah", "Black"),
              ],
            },
          },
          {
            name: t("Mavi çizgili poplin gömlek", "Striped blue cotton shirt"),
            slug: "striped-blue-cotton-shirt",
            price: 3250,
            collection: 1,
            detail: t(
              "İnce çizgiler manşette yön değiştirir.",
              "Fine stripes change direction at the cuff.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Pamuk", "Cotton"),
              [t("Kalıp", "Fit")]: t("Düz", "Straight"),
            },
            options: {
              [t("Renk", "Color")]: [t("Mavi", "Blue"), t("Krem", "Cream")],
            },
          },
          {
            name: t("Siyah saten bluz", "Black satin blouse"),
            slug: "black-satin-blouse",
            price: 4350,
            collection: 2,
            detail: t(
              "Mat düğmeler satenin parlaklığını dengeler.",
              "Matte buttons offset the satin sheen.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Saten", "Satin"),
              [t("Kalıp", "Fit")]: t("Dar", "Slim"),
            },
            options: {
              [t("Renk", "Color")]: [
                t("Siyah", "Black"),
                t("Bordo", "Burgundy"),
              ],
            },
          },
          {
            name: t("Kum rengi keten gömlek", "Sand linen shirt"),
            slug: "sand-linen-shirt",
            price: 3800,
            collection: 1,
            detail: t(
              "Yıkanmış keten doğal kırışıklığını korur.",
              "Washed linen retains its natural texture.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Keten", "Linen"),
              [t("Kalıp", "Fit")]: t("Bol", "Loose"),
            },
            options: {
              [t("Renk", "Color")]: [t("Kum", "Sand"), t("Krem", "Cream")],
            },
          },
          {
            name: t("Pudra fularlı bluz", "Blush tie-neck blouse"),
            slug: "blush-tie-neck-blouse",
            price: 5200,
            collection: 2,
            detail: t(
              "Uzun yaka bağını tek düğümle bırakın.",
              "Let the long neck tie fall from a single knot.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Şifon", "Chiffon"),
              [t("Kalıp", "Fit")]: t("Düz", "Straight"),
            },
            options: {
              [t("Renk", "Color")]: [t("Pudra", "Blush"), t("Beyaz", "White")],
            },
          },
        ],
      },
      {
        category: t("Elbiseler", "Dresses"),
        description: t(
          "İçten temizlenmiş dikişler ve hafif bir astar, kumaşın yürürken vücuttan bağımsız hareket etmesine izin verir.",
          "Enclosed seams and a light lining allow the fabric to swing freely as you walk.",
        ),
        options: { [t("Beden", "Size")]: ["34", "36", "38", "40", "42"] },
        models: [
          {
            name: t("Siyah gece elbisesi", "Black evening dress"),
            slug: "black-evening-dress",
            price: 9900,
            collection: 2,
            detail: t(
              "Verev kesim mat krep bedeni izler.",
              "Bias-cut matte crepe follows the body.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Krep", "Crepe"),
              [t("Boy", "Length")]: "145 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Siyah", "Black"),
                t("Gece", "Midnight"),
              ],
            },
          },
          {
            name: t("Kırmızı saten midi elbise", "Scarlet satin midi dress"),
            slug: "scarlet-satin-midi-dress",
            price: 8900,
            collection: 2,
            detail: t(
              "Saten etek baldır ortasında biter.",
              "The satin skirt ends at mid-calf.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Saten", "Satin"),
              [t("Boy", "Length")]: "120 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Kırmızı", "Red"),
                t("Bordo", "Burgundy"),
              ],
            },
          },
          {
            name: t("Fildişi askılı elbise", "Ivory slip dress"),
            slug: "ivory-slip-dress",
            price: 7950,
            collection: 2,
            detail: t(
              "İnce askılar sırt hizasından ayarlanır.",
              "Slender straps adjust at the back.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("İpek", "Silk"),
              [t("Boy", "Length")]: "128 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Fildişi", "Ivory"), t("Kum", "Sand")],
            },
          },
          {
            name: t("Lacivert pileli elbise", "Navy pleated dress"),
            slug: "navy-pleated-dress",
            price: 9600,
            collection: 0,
            detail: t(
              "Presli pileler belden açılır.",
              "Pressed pleats open from the waist.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Şifon", "Chiffon"),
              [t("Boy", "Length")]: "115 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Lacivert", "Navy"),
                t("Siyah", "Black"),
              ],
            },
          },
          {
            name: t("Zeytin yeşili anvelop elbise", "Olive wrap dress"),
            slug: "olive-wrap-dress",
            price: 6950,
            collection: 1,
            detail: t(
              "Yandaki bağ bel ölçüsüne göre ayarlanır.",
              "A side tie adjusts the wrap at the waist.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Keten", "Linen"),
              [t("Boy", "Length")]: "110 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Zeytin", "Olive"), t("Kum", "Sand")],
            },
          },
        ],
      },
      {
        category: t("Çantalar", "Bags"),
        description: t(
          "El boyaması kenarlar çantanın yalın hattını izler. İçteki düz cebe kartlarınızı yerleştirebilirsiniz.",
          "Hand-painted edges follow the outline of the bag. A flat inside pocket keeps cards within reach.",
        ),
        models: [
          {
            name: t("Taba deri omuz çantası", "Tan leather shoulder bag"),
            slug: "tan-leather-shoulder-bag",
            price: 6850,
            collection: 0,
            detail: t(
              "Kısa sap omuz altında boşluk bırakır.",
              "A short strap leaves room under the arm.",
            ),
            specs: {
              [t("Doku", "Texture")]: t("Deri", "Leather"),
              [t("En", "Width")]: "28 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Taba", "Tan"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Siyah alışveriş çantası", "Black tote bag"),
            slug: "black-tote-bag",
            price: 7900,
            collection: 1,
            detail: t(
              "Geniş taban günlük dosyaları dik tutar.",
              "A wide base keeps folders upright.",
            ),
            specs: {
              [t("Doku", "Texture")]: t("Kanvas", "Canvas"),
              [t("En", "Width")]: "42 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Siyah", "Black"), t("Kum", "Sand")],
            },
          },
          {
            name: t("Krem portföy", "Cream clutch"),
            slug: "cream-clutch",
            price: 4650,
            collection: 2,
            detail: t(
              "Katlanan kapak gizli mıknatısla kapanır.",
              "A hidden magnet secures the folded flap.",
            ),
            specs: {
              [t("Doku", "Texture")]: t("Saten", "Satin"),
              [t("En", "Width")]: "23 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Krem", "Cream"), t("Siyah", "Black")],
            },
          },
          {
            name: t("Kırmızı mini çanta", "Red mini bag"),
            slug: "red-mini-bag",
            price: 5850,
            collection: 2,
            detail: t(
              "Rugan yüzey küçük forma parlaklık verir.",
              "Patent leather lends gloss to a compact shape.",
            ),
            specs: {
              [t("Doku", "Texture")]: t("Rugan", "Patent"),
              [t("En", "Width")]: "17 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Kırmızı", "Red"),
                t("Bordo", "Burgundy"),
              ],
            },
          },
          {
            name: t("Kahve süet omuz çantası", "Chocolate suede hobo"),
            slug: "chocolate-suede-hobo",
            price: 8100,
            collection: 0,
            detail: t(
              "Yumuşak süet kol altında kıvrılır.",
              "Soft suede folds under the arm.",
            ),
            specs: {
              [t("Doku", "Texture")]: t("Süet", "Suede"),
              [t("En", "Width")]: "36 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Kahve", "Brown"), t("Taba", "Tan")],
            },
          },
        ],
      },
      {
        category: t("Ayakkabı", "Footwear"),
        description: t(
          "Yumuşak deri astar ayağı sarar. Esnek ön taban, ilk adımdan itibaren parmakların büküldüğü noktada kıvrılır.",
          "Soft leather lines the footbed. The forefoot flexes where the toes naturally bend.",
        ),
        options: { [t("Beden", "Size")]: ["36", "37", "38", "39", "40", "41"] },
        models: [
          {
            name: t("Siyah deri loafer", "Black leather loafers"),
            slug: "black-leather-loafers",
            price: 7500,
            collection: 0,
            detail: t(
              "Saya üzerindeki bant ton sür ton dikildi.",
              "Tonal stitching traces the saddle strap.",
            ),
            specs: {
              [t("Topuk", "Heel")]: "25 mm",
              [t("Burun", "Toe")]: t("Oval", "Round"),
            },
            options: {
              [t("Renk", "Color")]: [
                t("Siyah", "Black"),
                t("Bordo", "Burgundy"),
              ],
            },
          },
          {
            name: t("Kahverengi süet loafer", "Brown suede loafers"),
            slug: "brown-suede-loafers",
            price: 6950,
            collection: 0,
            detail: t(
              "Fırçalanmış süet yumuşak bir gölge yaratır.",
              "Brushed suede softens the square toe.",
            ),
            specs: {
              [t("Topuk", "Heel")]: "20 mm",
              [t("Burun", "Toe")]: t("Kare", "Square"),
            },
            options: {
              [t("Renk", "Color")]: [t("Kahve", "Brown"), t("Taba", "Tan")],
            },
          },
          {
            name: t("Krem babet", "Cream ballet flats"),
            slug: "cream-ballet-flats",
            price: 5250,
            collection: 1,
            detail: t(
              "İnce biye ayağın üst çizgisini sarar.",
              "Narrow binding follows the topline.",
            ),
            specs: {
              [t("Topuk", "Heel")]: "10 mm",
              [t("Burun", "Toe")]: t("Oval", "Round"),
            },
            options: {
              [t("Renk", "Color")]: [t("Krem", "Cream"), t("Pudra", "Blush")],
            },
          },
          {
            name: t("Bordo topuklu ayakkabı", "Burgundy pumps"),
            slug: "burgundy-pumps",
            price: 8300,
            collection: 2,
            detail: t(
              "İnce topuk sivri burunla dengelenir.",
              "A slim heel balances the pointed toe.",
            ),
            specs: {
              [t("Topuk", "Heel")]: "70 mm",
              [t("Burun", "Toe")]: t("Sivri", "Pointed"),
            },
            options: {
              [t("Renk", "Color")]: [
                t("Bordo", "Burgundy"),
                t("Siyah", "Black"),
              ],
            },
          },
          {
            name: t("Taba arkası açık topuklu", "Tan slingback heels"),
            slug: "tan-slingback-heels",
            price: 7900,
            collection: 2,
            detail: t(
              "Tokalı bant topuğun arkasına oturur.",
              "A buckled strap sits behind the heel.",
            ),
            specs: {
              [t("Topuk", "Heel")]: "50 mm",
              [t("Burun", "Toe")]: t("Sivri", "Pointed"),
            },
            options: {
              [t("Renk", "Color")]: [t("Taba", "Tan"), t("Krem", "Cream")],
            },
          },
        ],
      },
      {
        category: t("Pantolon", "Trousers"),
        description: t(
          "Yüksek bel kesimi, içten kapanan kopça ve yan dikişe gizlenen ceplerle tamamlanır. Paçada terzi payı bulunur.",
          "A hidden hook closes the high waist and pockets sit in the side seams. Extra fabric at the hem allows for tailoring.",
        ),
        options: { [t("Beden", "Size")]: ["34", "36", "38", "40", "42"] },
        models: [
          {
            name: t("Bej kumaş pantolon", "Beige tailored trousers"),
            slug: "beige-tailored-trousers",
            price: 5250,
            collection: 1,
            detail: t(
              "Ütü çizgisi paçaya kadar uzanır.",
              "A pressed crease runs to the hem.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Yün", "Wool"),
              [t("İç boy", "Inseam")]: "80 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Bej", "Beige"), t("Krem", "Cream")],
            },
          },
          {
            name: t("Siyah bol paça pantolon", "Black wide-leg pants"),
            slug: "black-wide-leg-pants",
            price: 5850,
            collection: 2,
            detail: t(
              "Dökümlü krep geniş paçaya hareket verir.",
              "Fluid crepe gives the wide leg movement.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Krep", "Crepe"),
              [t("İç boy", "Inseam")]: "82 cm",
            },
            options: {
              [t("Renk", "Color")]: [
                t("Siyah", "Black"),
                t("Gece", "Midnight"),
              ],
            },
          },
          {
            name: t("Fildişi keten pantolon", "Ivory linen trousers"),
            slug: "ivory-linen-trousers",
            price: 4800,
            collection: 1,
            detail: t(
              "Ketenin doğal çizgileri dokuyu öne çıkarır.",
              "The natural slubs of linen add texture.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Keten", "Linen"),
              [t("İç boy", "Inseam")]: "78 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Fildişi", "Ivory"), t("Kum", "Sand")],
            },
          },
          {
            name: t("Gri çizgili pantolon", "Grey pinstripe pants"),
            slug: "grey-pinstripe-pants",
            price: 6200,
            collection: 0,
            detail: t(
              "İnce çizgiler flanel üzerinde hafifçe seçilir.",
              "A fine pinstripe shows through brushed flannel.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: t("Flanel", "Flannel"),
              [t("İç boy", "Inseam")]: "81 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Gri", "Grey"), t("Lacivert", "Navy")],
            },
          },
          {
            name: t("Kahve pileli pantolon", "Chocolate pleated trousers"),
            slug: "chocolate-pleated-trousers",
            price: 5400,
            collection: 0,
            detail: t(
              "Çift pile kalçada hareket alanı açar.",
              "Twin pleats allow room at the hip.",
            ),
            specs: {
              [t("Kumaş", "Fabric")]: "Twill",
              [t("İç boy", "Inseam")]: "79 cm",
            },
            options: {
              [t("Renk", "Color")]: [t("Kahve", "Brown"), t("Taba", "Tan")],
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Trençkotun üç hâli", "Three ways to tie a trench"),
        intro: t(
          "Bir kuşağın yerini değiştirerek omuzdan eteğe uzanan çizgiyi yeniden kurabilirsiniz.",
          "Moving the belt changes the entire line from shoulder to hem.",
        ),
        paragraphs: [
          t(
            "Sabah kuşağı arkada gevşek bir düğümle bağlayın. Açık önler, alttaki açık renk gömleği çerçeveler. Yaka uçlarını aynı yükseklikte bırakın.",
            "In the morning, knot the belt loosely behind your back. Leave the fronts open around a pale shirt, with both collar points sitting level.",
          ),
          t(
            "Akşamüstü kuşağı doğal belde tek tur dolayın. Daha geç bir buluşma için düğümü yana taşıyıp tek ucu aşağı bırakın. Uzun uç, geniş paçayla iyi dengelenir.",
            "For afternoon wear, wrap the belt once at your natural waist. For dinner, shift the knot to one side and let one end hang. That long line balances wide trousers.",
          ),
        ],
      },
      {
        image: 1,
        title: t("İpeğin ışığı", "Silk in daylight"),
        intro: t(
          "Bir gömleğin tonunu seçerken birlikte taşıyacağınız kumaşı yanınıza alın.",
          "Bring a fabric you already wear when choosing a silk shirt.",
        ),
        paragraphs: [
          t(
            "Fildişi ipeği pencere önünde mat bir yünün yanına koyun. Yün gölgeyi toplarken ipek kıvrımları aydınlatır. Dokular arasındaki farkı görmek için bir adım uzaklaşın.",
            "Hold ivory silk beside matte wool at a window. The wool gathers shadow while the folds in the silk pick up light. Step back to see both textures together.",
          ),
          t(
            "İnce bir ceketin altında gömlek manşetini bir parmak gösterin. Koyu bir pantolonla aynı açıklığı yakada tekrarlamak yeterli.",
            "Let a narrow sliver of cuff show beneath the jacket. With dark trousers, repeat that flash of light at the neckline.",
          ),
        ],
      },
    ],
  });
  const category = 0,
    percent = 20;
  result.newArrivals = [
    "AUR-002",
    "AUR-007",
    "AUR-012",
    "AUR-017",
    "AUR-022",
    "AUR-027",
  ];
  result.promotion = {
    category,
    percent,
    label: t(`Dış giyimde %${percent} indirim`, `${percent}% off outerwear`),
  };
  for (const item of result.products) {
    if (item.category !== category) continue;
    item.originalPrice = item.price;
    item.price = Math.round(item.price * (100 - percent)) / 100;
  }
  return result;
}
