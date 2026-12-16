import type { Product } from "./catalog";
import { useShop } from "./shop";
export function Meta({
  origin,
  product,
}: {
  origin?: string;
  product?: Product;
}) {
  const { path, name, catalog, id, copy, t, settings } = useShop();
  const [kind, key] = path.slice(1).split("/");
  const label =
    product?.name ||
    (kind === "new-arrivals" && catalog.newArrivals?.length
      ? t("Yeni ürünler", "New arrivals")
      : kind === "categories"
        ? catalog.categories[+key]
        : kind === "collections"
          ? catalog.collections[+key]
          : kind === "blog" && key
            ? catalog.articles[+key]?.title
            : kind === "products"
              ? t("Ürünler", "Products")
              : kind || copy.headline);
  const title = [label, name].join(" · "),
    desc = product?.description || name + " · " + catalog.categories.join(", ");
  const canonical = origin ? new URL(path, origin).href : undefined;
  const schema = canonical
    ? [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name, item: origin },
            { "@type": "ListItem", position: 2, name: label, item: canonical },
          ],
        },
        ...(product
          ? [
              {
                "@context": "https://schema.org",
                "@type": "Product",
                name: product.name,
                description: desc,
                url: canonical,
              },
            ]
          : []),
      ]
    : [];
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content={product ? "product" : "website"} />
      {settings.favicon && <link rel="icon" href={settings.favicon} />}
      {canonical && (
        <>
          <link rel="canonical" href={canonical} />
          <meta property="og:url" content={canonical} />
          <meta
            property="og:image"
            content={
              new URL(
                "/media/" +
                  id +
                  "/" +
                  (product ? "p" + product.image : "c0") +
                  ".webp",
                canonical,
              ).href
            }
          />
        </>
      )}
      {schema.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
          }}
        />
      )}
    </>
  );
}
