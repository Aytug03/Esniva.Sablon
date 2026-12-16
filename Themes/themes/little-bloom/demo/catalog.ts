import { buildCatalog, type Catalog } from "../../shared/catalog";

export default function catalog(en: boolean): Catalog {
  const t = (tr: string, us: string) => (en ? us : tr);
  return buildCatalog({
    namespace: 8,
    prefix: "BLM",
    brand: "Little Bloom",
    collections: [
      t("İlk yıl", "First year"),
      t("Oyun saati", "Playtime"),
      t("Doğum günü", "Birthday gifts"),
    ],
    series: [
      {
        category: t("Pelüşler", "Soft toys"),
        description: t(
          "Küçük ellerin kavrayabileceği yumuşak gövde ve nakışla işlenmiş yüz, hikâye oyunlarına eşlik eder.",
          "A soft body for little hands to hold and an embroidered face for make-believe stories.",
        ),
        options: { [t("Boy", "Height")]: ["20 cm", "32 cm"] },
        models: [
          {
            name: t("Pelüş tavşan", "Plush rabbit"),
            slug: "plush-rabbit",
            price: 740,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("12–24 ay", "12–24 months"),
              [t("Malzeme", "Material")]: t("Kadife", "Velour"),
              [t("Güvenlik", "Safety")]: t(
                "Dikiş ve dolgu uyarıları için ürün etiketini kontrol edin.",
                "Check the product label for seam and filling warnings.",
              ),
            },
          },
          {
            name: t("Oyuncak ayı", "Teddy bear"),
            slug: "teddy-bear",
            price: 820,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("2–3 yaş", "2–3 years"),
              [t("Malzeme", "Material")]: t("Pelüş", "Plush"),
              [t("Güvenlik", "Safety")]: t(
                "Dikiş ve dolgu uyarıları için ürün etiketini kontrol edin.",
                "Check the product label for seam and filling warnings.",
              ),
            },
          },
          {
            name: t("Pelüş tilki", "Plush fox"),
            slug: "plush-fox",
            price: 690,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Pelüş", "Plush"),
              [t("Güvenlik", "Safety")]: t(
                "Dikiş ve dolgu uyarıları için ürün etiketini kontrol edin.",
                "Check the product label for seam and filling warnings.",
              ),
            },
          },
          {
            name: t("Kumaş fil", "Stuffed elephant"),
            slug: "stuffed-elephant",
            price: 795,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("12–24 ay", "12–24 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Dikiş ve dolgu uyarıları için ürün etiketini kontrol edin.",
                "Check the product label for seam and filling warnings.",
              ),
            },
          },
          {
            name: t("Pelüş kuzu", "Plush lamb"),
            slug: "plush-lamb",
            price: 720,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("2–3 yaş", "2–3 years"),
              [t("Malzeme", "Material")]: t("Bukle", "Bouclé"),
              [t("Güvenlik", "Safety")]: t(
                "Dikiş ve dolgu uyarıları için ürün etiketini kontrol edin.",
                "Check the product label for seam and filling warnings.",
              ),
            },
          },
        ],
      },
      {
        category: t("İlk oyunlar", "Early play"),
        description: t(
          "Parçaları renge, büyüklüğe veya biçime göre gruplayın. Her turda bir başka sıralama deneyin.",
          "Group pieces by colour, size or shape and try a different order on the next turn.",
        ),
        options: {
          [t("Paket", "Wrap")]: ["Kraft", t("Hediye kutusu", "Gift box")],
        },
        models: [
          {
            name: t("Ahşap dizme halkaları", "Wood stacking rings"),
            slug: "wood-stacking-rings",
            price: 950,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("2–3 yaş", "2–3 years"),
              [t("Malzeme", "Material")]: t("Kayın", "Beech"),
              [t("Güvenlik", "Safety")]: t(
                "Küçük parça ve yaş bilgisi için ambalajı inceleyin.",
                "Read the packaging for age grading and small parts information.",
              ),
            },
          },
          {
            name: t("Pastel bloklar", "Pastel blocks"),
            slug: "pastel-blocks",
            price: 1250,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Çam", "Pine"),
              [t("Güvenlik", "Safety")]: t(
                "Küçük parça ve yaş bilgisi için ambalajı inceleyin.",
                "Read the packaging for age grading and small parts information.",
              ),
            },
          },
          {
            name: t("Gökkuşağı kemerler", "Wood rainbow arch"),
            slug: "wood-rainbow-arch",
            price: 1050,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Ihlamur", "Linden"),
              [t("Güvenlik", "Safety")]: t(
                "Küçük parça ve yaş bilgisi için ambalajı inceleyin.",
                "Read the packaging for age grading and small parts information.",
              ),
            },
          },
          {
            name: t("Şekil kutusu", "Wood shape sorter"),
            slug: "wood-shape-sorter",
            price: 1390,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("2–3 yaş", "2–3 years"),
              [t("Malzeme", "Material")]: t("Kayın", "Beech"),
              [t("Güvenlik", "Safety")]: t(
                "Küçük parça ve yaş bilgisi için ambalajı inceleyin.",
                "Read the packaging for age grading and small parts information.",
              ),
            },
          },
          {
            name: t("Ahşap iç içe kaplar", "Wood stacking cups"),
            slug: "wood-stacking-cups",
            price: 920,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("12–24 ay", "12–24 months"),
              [t("Malzeme", "Material")]: t("Akçaağaç", "Maple"),
              [t("Güvenlik", "Safety")]: t(
                "Küçük parça ve yaş bilgisi için ambalajı inceleyin.",
                "Read the packaging for age grading and small parts information.",
              ),
            },
          },
        ],
      },
      {
        category: t("Giyim", "Clothing"),
        description: t(
          "Esnek örgü dokusu ve kolay açılan düğmeler, gün içindeki kıyafet değişimlerine pratiklik katar.",
          "Stretch knits and easy fastenings simplify changes throughout the day.",
        ),
        models: [
          {
            name: t("Örgü tulum", "Knitted romper"),
            slug: "knitted-romper",
            price: 1290,
            collection: 0,
            specs: {
              [t("Yaş", "Age")]: t("0–12 ay", "0–12 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Düğme ve çıtçıt uyarıları ürün etiketinde yer alır.",
                "Refer to the garment label for button and snap information.",
              ),
            },
            options: { [t("Beden", "Size")]: ["62 cm", "68 cm", "74 cm"] },
          },
          {
            name: t("Çizgili tulum", "Striped onesie"),
            slug: "striped-onesie",
            price: 790,
            collection: 0,
            specs: {
              [t("Yaş", "Age")]: t("0–12 ay", "0–12 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Düğme ve çıtçıt uyarıları ürün etiketinde yer alır.",
                "Refer to the garment label for button and snap information.",
              ),
            },
            options: { [t("Beden", "Size")]: ["62 cm", "68 cm", "74 cm"] },
          },
          {
            name: t("Adaçayı askılı pantolon", "Sage dungarees"),
            slug: "sage-dungarees",
            price: 920,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("12–24 ay", "12–24 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Düğme ve çıtçıt uyarıları ürün etiketinde yer alır.",
                "Refer to the garment label for button and snap information.",
              ),
            },
            options: { [t("Beden", "Size")]: ["80 cm", "86 cm", "92 cm"] },
          },
          {
            name: t("Mavi body", "Blue bodysuit"),
            slug: "blue-bodysuit",
            price: 540,
            collection: 0,
            specs: {
              [t("Yaş", "Age")]: t("0–12 ay", "0–12 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Düğme ve çıtçıt uyarıları ürün etiketinde yer alır.",
                "Refer to the garment label for button and snap information.",
              ),
            },
            options: { [t("Beden", "Size")]: ["62 cm", "68 cm", "74 cm"] },
          },
          {
            name: t("Krem hırka", "Cream cardigan"),
            slug: "cream-cardigan",
            price: 1090,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("12–24 ay", "12–24 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Düğme ve çıtçıt uyarıları ürün etiketinde yer alır.",
                "Refer to the garment label for button and snap information.",
              ),
            },
            options: { [t("Beden", "Size")]: ["80 cm", "86 cm", "92 cm"] },
          },
        ],
      },
      {
        category: t("Battaniye", "Blankets"),
        description: t(
          "Hafif dokulu örtüyü katlayıp günlük çantanıza koyabilir, oyun zamanında zemine serebilirsiniz.",
          "Fold the lightweight fabric into your day bag and spread it out for floor play.",
        ),
        options: { [t("Ölçü", "Size")]: ["75 × 95 cm", "90 × 120 cm"] },
        models: [
          {
            name: t("Bebek battaniyesi", "Baby blanket"),
            slug: "baby-blanket",
            price: 1250,
            collection: 0,
            specs: {
              [t("Yaş", "Age")]: t("0–12 ay", "0–12 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Kullanım koşulları ve yaş sınırı için ambalaja bakın.",
                "See packaging for intended use and age limits.",
              ),
            },
          },
          {
            name: t("Mavi pamuk örtü", "Blue cotton quilt"),
            slug: "blue-cotton-quilt",
            price: 1350,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("12–24 ay", "12–24 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Kullanım koşulları ve yaş sınırı için ambalaja bakın.",
                "See packaging for intended use and age limits.",
              ),
            },
          },
          {
            name: t("Yeşil müslin örtü", "Sage muslin blanket"),
            slug: "sage-muslin-blanket",
            price: 890,
            collection: 0,
            specs: {
              [t("Yaş", "Age")]: t("0–12 ay", "0–12 months"),
              [t("Malzeme", "Material")]: t("Müslin", "Muslin"),
              [t("Güvenlik", "Safety")]: t(
                "Kullanım koşulları ve yaş sınırı için ambalaja bakın.",
                "See packaging for intended use and age limits.",
              ),
            },
          },
          {
            name: t("Pembe waffle örtü", "Pink waffle blanket"),
            slug: "pink-waffle-blanket",
            price: 990,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("12–24 ay", "12–24 months"),
              [t("Malzeme", "Material")]: t("Pamuk", "Cotton"),
              [t("Güvenlik", "Safety")]: t(
                "Kullanım koşulları ve yaş sınırı için ambalaja bakın.",
                "See packaging for intended use and age limits.",
              ),
            },
          },
          {
            name: t("Sarı örgü örtü", "Yellow knitted blanket"),
            slug: "yellow-knitted-blanket",
            price: 1190,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("2–3 yaş", "2–3 years"),
              [t("Malzeme", "Material")]: t("Yün", "Wool"),
              [t("Güvenlik", "Safety")]: t(
                "Kullanım koşulları ve yaş sınırı için ambalaja bakın.",
                "See packaging for intended use and age limits.",
              ),
            },
          },
        ],
      },
      {
        category: t("Araçlar", "Vehicles"),
        description: t(
          "Yuvarlatılmış kenarlar ve görünen ahşap damarları her araca farklı bir karakter verir.",
          "Rounded edges and visible grain give each little vehicle a character of its own.",
        ),
        options: {
          [t("Paket", "Wrap")]: ["Kraft", t("Hediye kutusu", "Gift box")],
        },
        models: [
          {
            name: t("Ahşap araba", "Wooden toy car"),
            slug: "wooden-toy-car",
            price: 610,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Kayın", "Beech"),
              [t("Güvenlik", "Safety")]: t(
                "Hareketli parçalar ve yaş sınırı için etikete bakın.",
                "Check the label for moving parts and age restrictions.",
              ),
            },
          },
          {
            name: t("Oyuncak tren", "Toy train"),
            slug: "toy-train",
            price: 1350,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Çam", "Pine"),
              [t("Güvenlik", "Safety")]: t(
                "Hareketli parçalar ve yaş sınırı için etikete bakın.",
                "Check the label for moving parts and age restrictions.",
              ),
            },
          },
          {
            name: t("Ahşap otobüs", "Wood bus"),
            slug: "wood-bus",
            price: 790,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Akçaağaç", "Maple"),
              [t("Güvenlik", "Safety")]: t(
                "Hareketli parçalar ve yaş sınırı için etikete bakın.",
                "Check the label for moving parts and age restrictions.",
              ),
            },
          },
          {
            name: t("Oyuncak kamyon", "Toy truck"),
            slug: "toy-truck",
            price: 890,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Kayın", "Beech"),
              [t("Güvenlik", "Safety")]: t(
                "Hareketli parçalar ve yaş sınırı için etikete bakın.",
                "Check the label for moving parts and age restrictions.",
              ),
            },
          },
          {
            name: t("Ahşap uçak", "Wood toy airplane"),
            slug: "wood-toy-airplane",
            price: 730,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Ihlamur", "Linden"),
              [t("Güvenlik", "Safety")]: t(
                "Hareketli parçalar ve yaş sınırı için etikete bakın.",
                "Check the label for moving parts and age restrictions.",
              ),
            },
          },
        ],
      },
      {
        category: t("Kitaplar", "Books"),
        description: t(
          "Her açılımda tek bir sahne var. Birlikte baktığınız sayfada renkleri bulmayı deneyin.",
          "Each spread shows a single scene. Take turns finding colours as you read together.",
        ),
        options: {
          [t("Paket", "Wrap")]: ["Kraft", t("Hediye kutusu", "Gift box")],
        },
        models: [
          {
            name: t("Ay nerede?", "Where is the moon?"),
            slug: "where-is-the-moon",
            price: 310,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("2–3 yaş", "2–3 years"),
              [t("Malzeme", "Material")]: t("Karton", "Board"),
              [t("Güvenlik", "Safety")]: t(
                "Yayıncının yaş bilgisine bakın.",
                "Review the publisher’s age marking.",
              ),
            },
          },
          {
            name: t("Hayvan dostlarım", "My animal friends"),
            slug: "my-animal-friends",
            price: 380,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("12–24 ay", "12–24 months"),
              [t("Malzeme", "Material")]: t("Karton", "Board"),
              [t("Güvenlik", "Safety")]: t(
                "Yayıncının yaş bilgisine bakın.",
                "Review the publisher’s age marking.",
              ),
            },
          },
          {
            name: t("Denizin altında", "Under the sea"),
            slug: "under-the-sea",
            price: 350,
            collection: 2,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Kâğıt", "Paper"),
              [t("Güvenlik", "Safety")]: t(
                "Yayıncının yaş bilgisine bakın.",
                "Review the publisher’s age marking.",
              ),
            },
          },
          {
            name: t("Ormanda bir gün", "A day in the woods"),
            slug: "a-day-in-the-woods",
            price: 410,
            collection: 1,
            specs: {
              [t("Yaş", "Age")]: t("3–5 yaş", "3–5 years"),
              [t("Malzeme", "Material")]: t("Kâğıt", "Paper"),
              [t("Güvenlik", "Safety")]: t(
                "Yayıncının yaş bilgisine bakın.",
                "Review the publisher’s age marking.",
              ),
            },
          },
          {
            name: t("İlk kumaş kitabım", "My first fabric book"),
            slug: "my-first-fabric-book",
            price: 490,
            collection: 0,
            specs: {
              [t("Yaş", "Age")]: t("0–12 ay", "0–12 months"),
              [t("Malzeme", "Material")]: t("Kumaş", "Fabric"),
              [t("Güvenlik", "Safety")]: t(
                "Yayıncının yaş bilgisine bakın.",
                "Review the publisher’s age marking.",
              ),
            },
          },
        ],
      },
    ],
    articles: [
      {
        image: 0,
        title: t("Hikâyeyi birlikte kurmak", "Making up a story together"),
        intro: t(
          "Küçük bir oyuncağı hikâyenin başrolüne alın.",
          "Give a small toy the leading role.",
        ),
        paragraphs: [
          t(
            "İlk cümleyi siz kurun. Tavşan bu sabah erkenden kalktı ve bir ses duydu. Sonra durup çocuğunuzun devam etmesini bekleyin.",
            "Offer an opening line. The rabbit woke up early and heard a noise. Then pause to let your child take the next turn.",
          ),
          t(
            "Akşam aynı hikâyeyi farklı bir sesle yeniden başlatın. Dünkü maceradan hangi ayrıntının geri döndüğünü dinleyin.",
            "At the end of the day, start again with a different sound. Listen for details from yesterday’s adventure.",
          ),
        ],
      },
      {
        image: 1,
        title: t("Hediye seçerken", "Choosing a gift"),
        intro: t(
          "Ailenin sevdiği bir günlük alışkanlığı düşünün.",
          "Think of a small daily ritual the family enjoys.",
        ),
        paragraphs: [
          t(
            "Kitap saatini iple çeken bir çocuk için sevdiği renklerin yer aldığı resimli bir hikâye seçebilirsiniz.",
            "For a child who looks forward to story time, choose a picture book filled with their favourite colours.",
          ),
          t(
            "Hediye kartına birlikte denemek istediğiniz oyunu yazın. Paketin üzerindeki yaş bilgisini aileyle kontrol edin.",
            "Write a game you would like to try together on the gift card. Check the age marking on the package with the family.",
          ),
        ],
      },
    ],
  });
}
