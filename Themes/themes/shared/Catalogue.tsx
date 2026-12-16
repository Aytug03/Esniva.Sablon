import { Rating, Reviews } from "../voltex/sections/Reviews";
import { compareValues } from "../voltex/compare";
import { ProductTabs } from "./ProductTabs";
import { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  SlidersHorizontal,
  Minus,
  Plus,
  ShoppingBag,
  ZoomIn,
} from "lucide-react";
import type { Product } from "./catalog";
import { Card, Link, Photo, Save, useShop } from "./shop";
import { Dialog } from "./navigation";
import { Picks } from "./Home";
import { Flows } from "./Flows";
export function Breadcrumb({ label }: { label: string }) {
  const { t } = useShop();
  return (
    <nav className="crumb" aria-label={t("Sayfa yolu", "Breadcrumb")}>
      <Link to="/">{t("Ana sayfa", "Home")}</Link>
      <ChevronRight size={13} />
      <Link to="/products">{t("Ürünler", "Products")}</Link>
      <ChevronRight size={13} />
      {label}
    </nav>
  );
}
const fold = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replaceAll("ı", "i")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "");
function facets(p: Product, en: boolean) {
  return {
    [en ? "Brand" : "Marka"]: [p.brand],
    ...p.options,
    ...Object.fromEntries(Object.entries(p.specs).map(([k, v]) => [k, [v]])),
  };
}
export function Catalogue() {
  const {
    catalog: { products, categories, collections, newArrivals },
    t,
    en,
    path,
    query,
    id,
    money,
    go,
  } = useShop();
  const params = new URLSearchParams(query),
    term = params.get("search") ?? "",
    num = Number(path.split("/")[2]),
    cat = path.startsWith("/categories/"),
    col = path.startsWith("/collections/");
  const arrivals = path === "/new-arrivals";
  const title = arrivals
    ? t("Yeni ürünler", "New arrivals")
    : cat
      ? categories[num]
      : col
        ? collections[num]
        : params.has("search")
          ? t("Arama", "Search") + " · " + term
          : t("Tüm ürünler", "All products");
  const [drawer, show] = useState(false),
    [filters, set] = useState<Record<string, string[]>>({}),
    [sort, sortBy] = useState("featured"),
    [page, jump] = useState(1),
    [max, cap] = useState("");
  if (!title) return <Flows />;
  const base = products.filter(
    (p) =>
      (!arrivals || newArrivals?.includes(p.sku)) &&
      (!cat || p.category === num) &&
      (!col || p.collection === num) &&
      fold(
        [
          p.name,
          p.brand,
          p.sku,
          categories[p.category],
          p.description,
          ...Object.values(p.specs),
        ].join(" "),
      ).includes(fold(term.trim())),
  );
  const choices = new Map<string, Set<string>>();
  base.forEach((p) =>
    Object.entries(facets(p, en)).forEach(([k, arr]) => {
      if (!choices.has(k)) choices.set(k, new Set());
      arr.forEach((v) => choices.get(k)!.add(v));
    }),
  );
  const matching = base.filter(
    (p) =>
      (!max || p.price <= Number(max)) &&
      Object.entries(filters).every(
        ([k, values]) =>
          !values.length || values.some((v) => facets(p, en)[k]?.includes(v)),
      ),
  );
  if (sort !== "featured")
    matching.sort((a, b) =>
      sort === "asc"
        ? a.price - b.price
        : sort === "desc"
          ? b.price - a.price
          : a.name.localeCompare(b.name, en ? "en" : "tr"),
    );
  const size = ["verdant", "nexora"].includes(id) ? 15 : 12;
  const reset = () => {
    set({});
    jump(1);
    cap("");
  };
  const filter = (
    <div className="filter-set">
      <details open>
        <summary>{t("Kategori", "Category")}</summary>
        <Link to="/products">{t("Tümü", "All")}</Link>
        {categories.map((c, i) => (
          <Link
            key={c}
            aria-current={cat && i === num ? "page" : undefined}
            to={"/categories/" + i}
          >
            {c}
          </Link>
        ))}
      </details>
      <details>
        <summary>{t("Fiyat", "Price")}</summary>
        <label>
          {t("En yüksek", "Maximum")} (TRY)
          <input
            type="number"
            min="0"
            value={max}
            onChange={(e) => {
              cap(e.target.value);
              jump(1);
            }}
          />
        </label>
        {max && money(Number(max))}
      </details>
      {[...choices]
        .filter(([, v]) => v.size > 1)
        .slice(0, 12)
        .map(([k, opts], i) => (
          <details key={k} open={i === 0}>
            <summary>{k}</summary>
            {[...opts].map((v) => (
              <label key={v}>
                <input
                  type="checkbox"
                  checked={!!filters[k]?.includes(v)}
                  onChange={(e) => {
                    const current = filters[k] ?? [];
                    set({
                      ...filters,
                      [k]: e.target.checked
                        ? [...current, v]
                        : current.filter((x) => x !== v),
                    });
                    jump(1);
                  }}
                />
                {v}
              </label>
            ))}
          </details>
        ))}
      <button className="under" onClick={reset}>
        {t("Filtreleri temizle", "Clear filters")}
      </button>
    </div>
  );
  return (
    <div className="wrap listing">
      <Breadcrumb label={title} />
      {col && (
        <div className="collection-cover">
          <Photo campaign image={num} priority alt="" />
        </div>
      )}
      <div className="section-top">
        <h1>{title}</h1>
        <span aria-live="polite">
          {matching.length} {t("ürün", "products")}
        </span>
      </div>
      <div className="tools">
        <button onClick={() => show(true)}>
          <SlidersHorizontal size={17} />
          {t("Filtrele", "Filter")}
        </button>
        <select
          aria-label={t("Sırala", "Sort")}
          value={sort}
          onChange={(e) => {
            sortBy(e.target.value);
            jump(1);
          }}
        >
          <option value="featured">{t("Öne çıkanlar", "Featured")}</option>
          <option value="asc">{t("Fiyat artan", "Price ascending")}</option>
          <option value="desc">{t("Fiyat azalan", "Price descending")}</option>
          <option value="az">A – Z</option>
        </select>
      </div>
      {drawer && (
        <Dialog title={t("Filtreler", "Filters")} close={() => show(false)}>
          {filter}
          <button className="btn apply" onClick={() => show(false)}>
            {t("Göster", "Show")} ({matching.length})
          </button>
        </Dialog>
      )}
      <div className="results">
        <aside>{filter}</aside>
        <div>
          {matching.length ? (
            <div className="grid">
              {matching.slice((page - 1) * size, page * size).map((p) => (
                <Card key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="nothing">
              <h2>{t("Eşleşen ürün yok", "No matches")}</h2>
              <button
                className="btn"
                onClick={() => {
                  reset();
                  go("/products");
                }}
              >
                {t("Tüm ürünler", "All products")}
              </button>
            </div>
          )}
          {matching.length > size && (
            <nav className="pages" aria-label={t("Sayfalar", "Pages")}>
              {Array.from(
                { length: Math.ceil(matching.length / size) },
                (_, i) => (
                  <button
                    className="icon"
                    key={i}
                    aria-current={i + 1 === page ? "page" : undefined}
                    onClick={() => {
                      jump(i + 1);
                      window.scrollTo(0, 0);
                    }}
                  >
                    {i + 1}
                  </button>
                ),
              )}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
export function Compare() {
  const { id, compare, t, toggleCompare, money, catalog } = useShop();
  if (id === "voltex" && compare.length === 1) {
    const p = compare[0];
    return (
      <div className="pair-selection">
        <strong>{p.name}</strong>
        <button className="under" onClick={() => toggleCompare(p)}>
          {t("Çıkar", "Remove")}
        </button>
        <p>
          {t(
            "Karşılaştırmak için aynı kategoriden ikinci bir ürün seçin.",
            "Select a second product from the same category.",
          )}
        </p>
        <Link to={"/categories/" + p.category}>
          {catalog.categories[p.category]} →
        </Link>
      </div>
    );
  }
  return compare.length ? (
    <div className="spec-scroll">
      <table className="spec-table">
        <thead>
          <tr>
            <th>{t("Model", "Model")}</th>
            {compare.map((p) => (
              <th key={p.id}>
                {p.name}
                <button className="under" onClick={() => toggleCompare(p)}>
                  {t("Çıkar", "Remove")}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            t("Fiyat", "Price"),
            ...new Set(compare.flatMap((p) => Object.keys(p.specs))),
          ].map((k, i) => {
            const [a, b] = compare;
            const diff =
              id === "voltex" && b
                ? i
                  ? compareValues(a.specs[k], b.specs[k])
                  : a.price - b.price
                : 0;
            return (
              <tr key={k}>
                <th>{k}</th>
                {compare.map((p, j) => {
                  const delta = j ? -diff : diff;
                  return (
                    <td
                      key={p.id}
                      className={
                        delta ? (delta > 0 ? "higher" : "lower") : undefined
                      }
                    >
                      {i ? (p.specs[k] ?? "-") : money(p.price)}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  ) : (
    <Link to="/products">{t("Ürün seçin", "Choose products")}</Link>
  );
}
export function Bulk() {
  const { catalog, add, t, notify } = useShop(),
    [counts, set] = useState<Record<string, number>>({}),
    [quote, setQuote] = useState(false);
  const rows = catalog.products.filter((p) => counts[p.sku] > 0);
  return (
    <form
      className="bulk"
      onSubmit={(e) => {
        e.preventDefault();
        if (rows.length === 0) {
          notify(t("Miktar girin", "Enter quantities"));
          return;
        }
        if (quote) {
          setQuote(false);
          return;
        }
        rows.forEach((p) => add(p, counts[p.sku]));
        set({});
      }}
    >
      <p>
        {t(
          "Demo · Teklif gönderilmez. Minimum miktar ürün bazındadır.",
          "Demo · No quote is sent. Minimums apply per item.",
        )}
      </p>
      {(quote ? rows : catalog.products).map((p) => (
        <label key={p.id}>
          <span>
            {p.sku} · {p.name}
            <small>Min. {p.min}</small>
          </span>
          <input
            disabled={quote}
            type="number"
            min={p.min}
            max={9999}
            placeholder="0"
            value={counts[p.sku] || ""}
            onChange={(e) =>
              set({ ...counts, [p.sku]: Number(e.target.value) })
            }
          />
        </label>
      ))}
      <div className="bulk-tools">
        <button className="btn">
          {quote ? t("Düzenle", "Edit") : t("Sepete ekle", "Add to cart")}
        </button>
        {!quote && (
          <button
            className="btn outline"
            disabled={!rows.length}
            type="button"
            onClick={(e) => {
              if (e.currentTarget.form?.reportValidity()) setQuote(true);
            }}
          >
            {t("Teklif taslağı", "Quote draft")}
          </button>
        )}
      </div>
    </form>
  );
}
export function Detail({ p }: { p: Product }) {
  const { t, id, add, money, catalog, toggleCompare, compare, settings } =
    useShop();
  const [choice, set] = useState(Object.keys(p.options).map(() => 0)),
    [qty, change] = useState(p.min),
    [pic, select] = useState(0),
    [zoom, expand] = useState(false);
  const camp = p.category === 1 ? 1 : p.category === 3 ? 2 : 0,
    photos = [
      { image: p.image, campaign: false },
      { image: camp, campaign: true },
    ];
  const image = (
    <Photo
      {...photos[pic]}
      priority
      alt={pic ? catalog.collections[camp] : p.name}
    />
  );
  return (
    <>
      <div className="wrap">
        <Breadcrumb label={p.name} />
        <div className="detail">
          <div className="gallery">
            <button
              className="visual"
              onClick={() => expand(true)}
              aria-label={t("Büyüt", "Enlarge")}
            >
              {image}
              <ZoomIn />
            </button>
            <div className="thumbs">
              {photos.map((v, i) => (
                <button
                  key={i}
                  onClick={() => select(i)}
                  aria-pressed={pic === i}
                >
                  <Photo
                    {...v}
                    alt={
                      i ? t("Koleksiyon görseli", "Collection image") : p.name
                    }
                  />
                </button>
              ))}
            </div>
            {zoom && (
              <Dialog wide title={p.name} close={() => expand(false)}>
                <div className="zoom">{image}</div>
              </Dialog>
            )}
          </div>
          <div className="buy">
            <Link className="eyebrow" to={"/categories/" + p.category}>
              {catalog.categories[p.category]}
            </Link>
            <h1>{p.name}</h1>
            {id === "voltex" && <Rating sku={p.sku} detail />}
            <div className="price">
              {p.originalPrice && <del>{money(p.originalPrice)}</del>}
              {money(p.price)}
            </div>
            <small>
              {p.sku} · {t("Demo fiyat", "Demo price")}
              {p.min > 1 && " · Min. " + p.min}
            </small>
            <p>{p.description}</p>
            {Object.entries(p.options).map(([key, opts], i) => (
              <fieldset key={key}>
                <legend>{key}</legend>
                {opts.map((v, n) => (
                  <button
                    key={v}
                    aria-pressed={choice[i] === n}
                    onClick={() => set(choice.map((x, j) => (i === j ? n : x)))}
                  >
                    {v}
                  </button>
                ))}
              </fieldset>
            ))}
            <div className="purchase">
              <div className="qty">
                <button
                  className="icon"
                  aria-label={t("Azalt", "Decrease")}
                  disabled={qty <= p.min}
                  onClick={() => change(qty - 1)}
                >
                  <Minus size={16} />
                </button>
                {qty}
                <button
                  className="icon"
                  aria-label={t("Artır", "Increase")}
                  onClick={() => change(qty + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                data-add
                className="btn"
                onClick={() => add(p, qty, choice)}
              >
                <ShoppingBag size={18} />
                {t("Sepete ekle", "Add to cart")}
              </button>
              <Save product={p} />
            </div>
            {id === "voltex" && (
              <button
                className="under"
                aria-pressed={compare.includes(p)}
                onClick={() => toggleCompare(p)}
              >
                {compare.includes(p)
                  ? t("Karşılaştırmadan çıkar", "Remove from comparison")
                  : t("Karşılaştır", "Compare")}
              </button>
            )}
            {["lumea", "voltex", "nexora", "axiom", "verdant"].includes(id) ? (
              <ProductTabs p={p} />
            ) : (
              <>
                <details open>
                  <summary>{t("Ürün bilgileri", "Product details")}</summary>
                  <table className="spec-table">
                    <tbody>
                      {Object.entries(p.specs).map(([k, v]) => (
                        <tr key={k}>
                          <th>{k}</th>
                          <td>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </details>

                <Link className="article-link" to="/shipping">
                  {t("Kargo ve iade", "Shipping & returns")}
                  <ArrowRight size={18} />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      {id === "voltex" && (
        <div className="wrap">
          <Reviews key={p.sku} sku={p.sku} />
        </div>
      )}
      {settings.recommendations !== false && <Picks except={p.id} />}
    </>
  );
}
