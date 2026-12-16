import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  return buildCatalog({
    namespace: 5,
    prefix: "VRD",
    brand: "Verdant",
    collections: [
      t("Pazar tezgâhı", "Market picks"),
      t("Kahvaltı", "Breakfast"),
      t("Kiler", "Pantry"),
    ],
    series: [
      {
        category: t("Domates", "Tomatoes"),
        description: t(
          "Kabuğunu soymadan iri dilimleyin. Zeytinyağı ve taze kekikle servis edin.",
          "Cut into generous wedges with the skin on. Finish with olive oil and fresh thyme.",
        ),
        options: { [t("Paket", "Pack")]: ["500 g", "1 kg", "2 kg"] },
        models: [
          {
            name: t("Salkım domates", "Vine tomatoes"),
            slug: "vine-tomatoes",
            price: 48,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Domates", "Tomato"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "18 kcal",
              [t("Yöre", "Region")]: "Antalya",
            },
          },
          {
            name: t("Çeri domates", "Cherry tomatoes"),
            slug: "cherry-tomatoes",
            price: 65,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Domates", "Tomato"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "20 kcal",
              [t("Yöre", "Region")]: "Mersin",
            },
          },
          {
            name: t("Çizgili köy domatesi", "Striped beefsteak tomatoes"),
            slug: "striped-beefsteak-tomatoes",
            price: 72,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Domates", "Tomato"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "19 kcal",
              [t("Yöre", "Region")]: "Çanakkale",
            },
          },
          {
            name: t("Sarı domates", "Yellow tomatoes"),
            slug: "yellow-tomatoes",
            price: 85,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Domates", "Tomato"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "15 kcal",
              [t("Yöre", "Region")]: "İzmir",
            },
          },
          {
            name: t("Sivri domates", "Plum tomatoes"),
            slug: "plum-tomatoes",
            price: 52,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Domates", "Tomato"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "18 kcal",
              [t("Yöre", "Region")]: "Bursa",
            },
          },
        ],
      },
      {
        category: t("Elma", "Apples"),
        description: t(
          "İnce dilimlerini yulafa katın ya da iri parçaları tarçınla fırınlayın.",
          "Slice thinly over oats or bake in large chunks with cinnamon.",
        ),
        options: { [t("Paket", "Pack")]: ["500 g", "1 kg", "2 kg"] },
        models: [
          {
            name: t("Kırmızı elma", "Red apples"),
            slug: "red-apples",
            price: 39,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Elma", "Apple"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "52 kcal",
              [t("Yöre", "Region")]: "Isparta",
            },
          },
          {
            name: t("Yeşil elma", "Green apples"),
            slug: "green-apples",
            price: 44,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Elma", "Apple"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "51 kcal",
              [t("Yöre", "Region")]: "Niğde",
            },
          },
          {
            name: t("Sarı elma", "Yellow apples"),
            slug: "yellow-apples",
            price: 46,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Elma", "Apple"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "54 kcal",
              [t("Yöre", "Region")]: "Karaman",
            },
          },
          {
            name: t("Pembe elma", "Pink apples"),
            slug: "pink-apples",
            price: 58,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Elma", "Apple"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "53 kcal",
              [t("Yöre", "Region")]: "Denizli",
            },
          },
          {
            name: t("Amasya elması", "Small red apples"),
            slug: "small-red-apples",
            price: 49,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Elma", "Apple"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "50 kcal",
              [t("Yöre", "Region")]: "Amasya",
            },
          },
        ],
      },
      {
        category: t("Avokado", "Avocados"),
        description: t(
          "Kremamsı dokusunu ezerek kızarmış ekmeğe yayın. Üzerine limon kabuğu rendeleyin.",
          "Mash the creamy flesh on toast and add a little grated lemon zest.",
        ),
        options: {
          [t("Paket", "Pack")]: [
            t("1 adet", "Single"),
            t("3 adet", "Pack of 3"),
            t("6 adet", "Pack of 6"),
          ],
        },
        models: [
          {
            name: t("Hass avokado", "Hass avocados"),
            slug: "hass-avocados",
            price: 65,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Avokado", "Avocado"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "160 kcal",
              [t("Yöre", "Region")]: "Alanya",
            },
          },
          {
            name: t("İri avokado", "Large green avocados"),
            slug: "large-green-avocados",
            price: 74,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Avokado", "Avocado"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "156 kcal",
              [t("Yöre", "Region")]: "Gazipaşa",
            },
          },
          {
            name: t("Mini avokado", "Small avocados"),
            slug: "small-avocados",
            price: 39,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Avokado", "Avocado"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "158 kcal",
              [t("Yöre", "Region")]: "Anamur",
            },
          },
          {
            name: t("Armut avokado", "Pear-shaped smooth avocados"),
            slug: "pear-shaped-smooth-avocados",
            price: 69,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Avokado", "Avocado"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "162 kcal",
              [t("Yöre", "Region")]: "Finike",
            },
          },
          {
            name: t("Yuvarlak avokado", "Round avocados"),
            slug: "round-avocados",
            price: 57,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Avokado", "Avocado"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "159 kcal",
              [t("Yöre", "Region")]: "Manavgat",
            },
          },
        ],
      },
      {
        category: t("Orman meyveleri", "Berries"),
        description: t(
          "Yoğurt kaselerine renk katar. Bir avuç meyveyi çatalla ezerek kolay bir sos hazırlayın.",
          "Add colour to a bowl of yoghurt or crush a handful with a fork for a quick sauce.",
        ),
        options: { [t("Paket", "Pack")]: ["125 g", "250 g", "500 g"] },
        models: [
          {
            name: t("Çilek", "Strawberries"),
            slug: "strawberries",
            price: 82,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Çilek", "Strawberry"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "32 kcal",
              [t("Yöre", "Region")]: "Silifke",
            },
          },
          {
            name: t("Yaban mersini", "Blueberries"),
            slug: "blueberries",
            price: 129,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Yaban mersini", "Blueberry"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "57 kcal",
              [t("Yöre", "Region")]: "Rize",
            },
          },
          {
            name: t("Ahududu", "Raspberries"),
            slug: "raspberries",
            price: 119,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Ahududu", "Raspberry"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "52 kcal",
              [t("Yöre", "Region")]: "Bursa",
            },
          },
          {
            name: t("Böğürtlen", "Blackberries"),
            slug: "blackberries",
            price: 118,
            collection: 0,
            specs: {
              [t("İçerik", "Ingredients")]: t("Böğürtlen", "Blackberry"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "43 kcal",
              [t("Yöre", "Region")]: "Sakarya",
            },
          },
          {
            name: t("Frenk üzümü", "Red currants"),
            slug: "red-currants",
            price: 135,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Frenk üzümü", "Redcurrant"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "56 kcal",
              [t("Yöre", "Region")]: "Bolu",
            },
          },
        ],
      },
      {
        category: t("Kuruyemiş", "Nuts"),
        description: t(
          "Tuz ilavesiz yemişleri bıçakla iri kıyıp salataya veya granolaya katın.",
          "Roughly chop these unsalted nuts to scatter over a salad or homemade granola.",
        ),
        options: { [t("Paket", "Pack")]: ["150 g", "300 g", "600 g"] },
        models: [
          {
            name: t("Çiğ badem", "Raw almonds"),
            slug: "raw-almonds",
            price: 119,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Badem", "Almonds"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "579 kcal",
              [t("Yöre", "Region")]: "Datça",
            },
          },
          {
            name: t("Kavrulmuş fındık", "Roasted hazelnuts"),
            slug: "roasted-hazelnuts",
            price: 129,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Fındık", "Hazelnuts"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "646 kcal",
              [t("Yöre", "Region")]: "Giresun",
            },
          },
          {
            name: t("İç ceviz", "Walnuts"),
            slug: "walnuts",
            price: 145,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Ceviz", "Walnuts"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "654 kcal",
              [t("Yöre", "Region")]: "Kırşehir",
            },
          },
          {
            name: t("Antep fıstığı", "Pistachios"),
            slug: "pistachios",
            price: 210,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Antep fıstığı", "Pistachios"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "560 kcal",
              [t("Yöre", "Region")]: "Gaziantep",
            },
          },
          {
            name: t("Kaju", "Cashews"),
            slug: "cashews",
            price: 155,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Kaju", "Cashews"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "553 kcal",
              [t("Yöre", "Region")]: "Vietnam",
            },
          },
        ],
      },
      {
        category: t("Bal", "Honey"),
        description: t(
          "Bir kaşık balı sade süzme yoğurtla karıştırın ve üzerine taze meyve ekleyin.",
          "Swirl a spoonful through thick yoghurt and finish with fresh fruit.",
        ),
        options: { [t("Paket", "Pack")]: ["250 g", "450 g", "850 g"] },
        models: [
          {
            name: t("Çiçek balı", "Flower honey jar"),
            slug: "flower-honey-jar",
            price: 195,
            collection: 1,
            specs: {
              [t("İçerik", "Ingredients")]: t("Bal", "Honey"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "304 kcal",
              [t("Yöre", "Region")]: "Kars",
            },
          },
          {
            name: t("Çam balı", "Dark pine honey jar"),
            slug: "dark-pine-honey-jar",
            price: 220,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Bal", "Honey"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "307 kcal",
              [t("Yöre", "Region")]: "Muğla",
            },
          },
          {
            name: t("Petek bal", "Honeycomb jar"),
            slug: "honeycomb-jar",
            price: 270,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Bal", "Honey"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "306 kcal",
              [t("Yöre", "Region")]: "Ordu",
            },
          },
          {
            name: t("Kestane balı", "Chestnut honey jar"),
            slug: "chestnut-honey-jar",
            price: 325,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Bal", "Honey"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "303 kcal",
              [t("Yöre", "Region")]: "Zonguldak",
            },
          },
          {
            name: t("Akasya balı", "Light acacia honey jar"),
            slug: "light-acacia-honey-jar",
            price: 285,
            collection: 2,
            specs: {
              [t("İçerik", "Ingredients")]: t("Bal", "Honey"),
              [t("Enerji (100 g)", "Energy (100 g)")]: "305 kcal",
              [t("Yöre", "Region")]: "Artvin",
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Domatesin suyuyla", "With tomato juices"),
        intro: t(
          "Salata kâsesinde kalan son kaşıkları değerlendirin.",
          "Make a dressing from the last spoonfuls in the salad bowl.",
        ),
        paragraphs: [
          t(
            "Domatesleri geniş bir tabağa doğrayın. Ekmekleri küp şeklinde kesip hafifçe kızartırken domatesler suyunu bırakır.",
            "Chop tomatoes on a wide plate. As you cube and toast a slice of bread, the tomatoes release their juices.",
          ),
          t(
            "Suyu zeytinyağı ve az miktarda sirkeyle çırpın. Ekmeği servis etmeden hemen önce bu sosa bulayın.",
            "Whisk the juices with olive oil and a little vinegar. Toss in the bread just before serving.",
          ),
        ],
      },
      {
        image: 1,
        title: t("İki dokulu kahvaltı", "Two textures for breakfast"),
        intro: t(
          "Küçük bir avuç kuruyemişle başlayın.",
          "Start with a handful of nuts.",
        ),
        paragraphs: [
          t(
            "Bir kısmını un gibi ince, kalanını iri parçalar halinde kıyın. İnce kısmı yoğurda karıştırın.",
            "Chop some nuts very finely and leave the rest in rough pieces. Stir the fine crumbs into yoghurt.",
          ),
          t(
            "Üzerine mevsim meyvesi dilimleyin. İri parçaları en son serperseniz kıtırlığını korur.",
            "Add sliced seasonal fruit. Scatter larger pieces on top at the last moment so they stay crisp.",
          ),
        ],
      },
    ],
  });
}
