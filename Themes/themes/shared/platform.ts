import { directory, type ThemeId } from "../registry";
import type { Published } from "./settings";
// Consumes only the already decoded Bootstrap.theme and catalog reader projections.
// Never use a requested path as the published code or as a module specifier.
export type PublicProduct = { id: string; name: string; slug: string };
export type PublicVariant = {
  id: string;
  price: number;
  currency: string;
  inStock: boolean;
};
export type PublicPage<T> = {
  page: number;
  pageSize: number;
  hasMore: boolean;
  items: T[];
};
export function selectPublished(theme: Published): ThemeId {
  const item = directory.find((e) => e.themeCode === theme.themeCode);
  if (!item) throw new TypeError("Unknown theme code");
  return item.id;
}
export function productLabel({ id, name, slug }: PublicProduct): PublicProduct {
  return { id, name, slug };
}
export function variantLabel(
  variant: PublicVariant,
  locale: "tr-TR" | "en-US",
) {
  return {
    id: variant.id,
    price: new Intl.NumberFormat(locale, {
      style: "currency",
      currency: variant.currency,
    }).format(variant.price),
    inStock: variant.inStock,
  };
}
