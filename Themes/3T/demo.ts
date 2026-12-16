import type { PublicProduct, PublicVariant } from "./contracts";
export const tenant = {
  key: "esniva.3t.demo.v1",
  brand: "Turan Takı Toka",
  accent: "#702d3f",
  min: 75000,
  pack: 10,
  tiers: [
    [10, 10990],
    [50, 8990],
    [100, 6990],
  ],
  tax: true,
};
export const groups = [
  "Küpeler",
  "Kolyeler",
  "Bileklikler",
  "Yüzükler",
  "Saç Tokaları",
  "Broşlar",
  "İnci Kolyeler",
  "Saç İğneleri",
  "Zincirler",
  "Takı Setleri",
];
const pictures = [
  [10, 11, 12, 13, 14],
  [5, 6, 7, 8, 9],
  [15, 16, 17, 18, 19],
  [0, 1, 2, 3, 4],
  [23, 21],
  [20, 21, 24],
  [25, 26, 27, 28, 29],
  [22],
  [15, 5, 8, 9],
  [11, 12, 10],
];
const names =
  "Tektaş|Işıltılı Sıra|Zümrüt Tonlu|Pembe Altın Tonlu|Gece Mavisi|Kristal Damla|Madalyon|Vişne Taşlı|Kutup Yıldızı|Kalp|Halka|İnci|Damla|Burgu|Yeşil Kristal|Oval Zincir|Saten Dokulu|Kristal Sıra|İnce Çember|İnci Dizisi|Zeytin Dalı|Çiçek|Tek İnci|Fiyonk|Güneş|Klasik İnci|Barok İnci|Antrasit|Çift Sıra|İnci Uçlu".split(
    "|",
  );
const type = [
  "Küpe",
  "Kolye",
  "Bileklik",
  "Yüzük",
  "Toka",
  "Broş",
  "Kolye",
  "Saç İğnesi",
  "Zincir",
  "Küpe ve Kolye Seti",
];
export const collections = ["Gün Işığı", "İnci Hikâyesi", "Gece Parıltısı"];
export const series = <T>(n: number, f: (i: number) => T) =>
  Array.from({ length: n }, (_, i) => f(i));
export const products = series(100, (i) => {
  const g = i % 10,
    j = Math.floor(i / 10),
    img = pictures[g][j % pictures[g].length],
    id = "3T-" + String(i + 1).padStart(3, "0");
  const color = [16, 21, 23, 27].includes(img)
    ? "Gümüş"
    : [11, 19, 22, 25, 26, 28].includes(img)
      ? "İnci beyazı"
      : "Altın";
  const material = [11, 19, 22, 25, 26, 27, 28, 29].includes(img)
    ? "Cam inci"
    : "Pirinç";
  const name =
    [
      "Lina",
      "Mira",
      "Ada",
      "İris",
      "Duru",
      "Vera",
      "Lara",
      "Ela",
      "Alin",
      "Sena",
    ][j] +
    " " +
    names[img] +
    " " +
    type[g];
  const base: PublicProduct = {
    id,
    name,
    slug:
      id.toLowerCase() +
      "-" +
      type[g]
        .toLocaleLowerCase("tr")
        .normalize("NFD")
        .replace(/ı/g, "i")
        .replace(/[^a-z ]/g, "")
        .replaceAll(" ", "-"),
  };
  return {
    ...base,
    g,
    img,
    color,
    material,
    collection: material === "Cam inci" ? 1 : i % 2 ? 2 : 0,
    description: [
      "Yüzü çerçeveleyen bu çift, toplu saçla öne çıkar.",
      "Açık yakalarda tek başına veya kısa zincirlerle katmanlı kullanın.",
      "Bileğinizde sade bir vurgu için saatinizle eşleştirin.",
      "Tek başına ya da ince halkalarla birlikte kullanın.",
      "Yarım toplu saçlarda tokayı ensenin hemen üzerine yerleştirin.",
      "Ceket yakasında veya fular üzerinde kullanın.",
      "İnci dokusunu düz renk bir bluzla öne çıkarın.",
      "Topuzun kenarına yerleştirerek inci detayını görünür kılın.",
      "Farklı uzunlukta zincirlerle kendi katmanınızı oluşturun.",
      "Uyumlu kolye ve küpeleri birlikte ya da ayrı kullanın.",
    ][g],
    video: "",
  };
});
export type Product = (typeof products)[number];
export const variants = products.flatMap((p, i) =>
  series(2, (k) => {
    const stock = i % 17 === 16 ? 0 : 220 + i + k;
    const v: PublicVariant = {
      id: p.id + (k ? "-B" : "-A"),
      price: 14990 + (i % 6) * 2000 + k * 1000,
      currency: "TRY",
      inStock: !!stock,
    };
    return {
      ...v,
      stock,
      p,
      size:
        [
          ["18 mm", "24 mm"],
          ["40 cm", "45 cm"],
          ["16 cm", "18 cm"],
          ["12 numara", "14 numara"],
        ][p.g]?.[k] ??
        (p.g === 6 || p.g >= 8 ? ["42 cm", "48 cm"][k] : ["5 cm", "7 cm"][k]),
    };
  }),
);
export type Cart = Record<string, number>;
export function seed() {
  return {
    stock: Object.fromEntries(variants.map((v) => [v.id, v.stock])) as Cart,
    prices: Object.fromEntries(variants.map((v) => [v.id, v.price])) as Cart,
    tiers: tenant.tiers,
    min: tenant.min,
    pack: tenant.pack,
    cart: {} as Cart,
    fav: [] as string[],
    seen: [] as string[],
    business: false,
    company: "",
    approved: false,
    newsletter: false,
    analytics: false,
    accent: tenant.accent,
    groups: [...groups],
    campaigns: series(10, (i) => ({
      title: [
        "Yeni sezon seçkisi",
        "İnci koleksiyonu",
        "Bayi kataloğu",
        "Gün ışığı",
        "Gece seçkisi",
        "Yeni tokalar",
        "Zincirler",
        "Halka küpeler",
        "İkili setler",
        "İnci iğneler",
      ][i],
      active: i === 0,
    })),
    customers: series(30, (i) => "Demo Müşteri " + (i + 1)),
    dealers: series(5, (i) => "Örnek Bayi " + (i + 1)),
    orders: series(50, (i) => ({
      id: "D-" + (50 - i),
      owner: i < 5 ? "Örnek Bayi " + (i + 1) : "Demo Müşteri " + (1 + (i % 30)),
      cart: { [variants[i].id]: i < 5 ? 10 : 1 } as Cart,
      total: i < 5 ? (variants[i].price - 4000) * 10 : variants[i].price,
      status: "Örnek kayıt",
      note: "",
    })),
    coupon: false,
    profile: "Demo Müşteri 1",
    address: "",
    hero: 0,
  };
}
export type State = ReturnType<typeof seed>;
export function price(s: State, id: string, n: number) {
  const tier = s.business ? s.tiers.filter(([q]) => q <= n).at(-1) : undefined;
  return tier ? Math.max(1, s.prices[id] + tier[1] - 14990) : s.prices[id];
}
export function quote(s: State, cart = s.cart) {
  const lines = Object.entries(cart).map(([id, n]) => {
    const v = variants.find((x) => x.id === id);
    if (!v || !Number.isSafeInteger(n) || n < 1)
      throw Error("SKU veya adet geçersiz");
    return { v, n, unit: price(s, id, n) };
  });
  const subtotal = lines.reduce((a, l) => a + l.n * l.unit, 0);
  const total = s.coupon && !s.business ? Math.round(subtotal * 0.9) : subtotal;
  const error = !lines.length
    ? "Sepet boş"
    : lines.some((l) => l.n > s.stock[l.v.id])
      ? "Stok yetersiz"
      : s.business && lines.some((l) => l.n % s.pack)
        ? "Paket katlarını kullanın"
        : s.business && total < s.min
          ? "Minimum sepet tutarına ulaşın"
          : "";
  return { lines, total, error };
}
export const money = (n: number) =>
  new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(
    n / 100,
  );
export function submit(s: State, note: string, offer = false) {
  const { lines, total, error } = quote(s);
  if (error) throw Error(error);
  const stock = { ...s.stock };
  if (!offer) for (const l of lines) stock[l.v.id] -= l.n;
  const order = {
    id: "D-" + (s.orders.length + 1),
    cart: s.cart,
    owner: s.business
      ? s.approved
        ? s.company
        : s.dealers[0]
      : s.customers[0],
    total,
    status: offer ? "Teklif taslağı" : "Ödeme bekliyor",
    note,
  };
  return { ...s, stock, orders: [order, ...s.orders], cart: {}, coupon: false };
}
