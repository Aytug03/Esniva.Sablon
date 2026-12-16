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
