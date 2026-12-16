/**
 * Local view models. Only id/name/slug coincide with StorefrontProduct.
 * These fixtures are never submitted to the commerce or tenant APIs.
 */
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: number;
  collection: number;
  price: number;
  originalPrice?: number;
  image: number;
  brand: string;
  sku: string;
  min: number;
  description: string;
  specs: Record<string, string>;
  options: Record<string, string[]>;
};

export type Catalog = {
  newArrivals?: string[];
  promotion?: { category: number; percent: number; label: string };
  products: Product[];
  categories: string[];
  collections: string[];
  articles: {
    title: string;
    intro: string;
    paragraphs: string[];
    image: number;
  }[];
};

type Model = {
  name: string;
  slug: string;
  price: number;
  collection: number;
  detail?: string;
  specs: Product["specs"];
  options?: Product["options"];
  min?: number;
  brand?: string;
};

type Series = {
  category: string;
  description: string;
  options?: Product["options"];
  models: Model[];
};

type DemoSource = Pick<Catalog, "articles" | "collections"> & {
  namespace: number;
  prefix: string;
  brand: string;
  series: Series[];
};

/** Allocate a fresh catalog for each render, in merchandising order. Asset
 * sheets have one row per category. The first shelf shows one of each. */
export function buildCatalog(source: DemoSource): Catalog {
  const { namespace, prefix, brand, series, collections, articles } = source;
  const categories = series.map((group) => group.category);
  const products: Product[] = [];
  for (let column = 0; column < 5; column++) {
    series.forEach((group, category) => {
      const model = group.models[column];
      if (!model) throw new RangeError("Incomplete demo asset row");
      const image = category * 5 + column;
      const code = String(image + 1).padStart(3, "0");
      const options = { ...group.options, ...model.options };
      products.push({
        id: `e5010000-0000-4000-8000-${String(namespace).padStart(9, "0")}${code}`,
        slug: model.slug,
        name: model.name,
        category,
        collection: model.collection,
        price: model.price,
        image,
        brand: model.brand ?? brand,
        sku: `${prefix}-${code}`,
        min: model.min ?? 1,
        description: [model.detail, group.description]
          .filter(Boolean)
          .join(" "),
        specs: model.specs,
        options: Object.fromEntries(
          Object.entries(options).map(([k, values]) => [k, [...values]]),
        ),
      });
    });
  }
  return { products, categories, collections, articles };
}
