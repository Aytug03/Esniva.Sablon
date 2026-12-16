import { ReviewProvider } from "../voltex/sections/Reviews";
import Branches from "../voltex/sections/Branches";
import { currentRoute, historyLink, offline } from "../../paths";
import { useState, useEffect, useMemo, type CSSProperties } from "react";
import type { Theme } from "../registry";
import "./base.css";
import { resolveSettings, type Settings } from "./settings";
import { Context, Link, type Shop, type Currency } from "./shop";
import { Home } from "./Home";
import { Header, Footer, Dialog, MenuItems, SearchForm } from "./navigation";
import { Catalogue, Detail, Compare, Bulk } from "./Catalogue";
import { Flows, FlowProvider } from "./Flows";
import { Meta } from "./meta";
type Row = { sku: string; choice: number[]; quantity: number; key: string };
export type RequestProps = {
  theme: Theme;
  tenant: string;
  href: string;
  settings?: Settings;
  origin?: string;
};
export function Store(props: RequestProps) {
  return (
    <Session
      key={JSON.stringify([props.tenant, props.theme.manifest.id])}
      {...props}
    />
  );
}
function Session({ theme, tenant, href, settings = {}, origin }: RequestProps) {
  const { id } = theme.manifest,
    { style, order } = resolveSettings(theme, settings);
  const [route, setRoute] = useState(href),
    url = new URL(route, "https://preview.invalid"),
    path = url.pathname.slice(id.length + 1).replace(/\/$/, "") || "/",
    query = url.search;
  const en = url.searchParams.get("lang") === "en",
    t = (a: string, b: string) => (en ? b : a),
    name = settings.name || theme.manifest.name;
  const [currency, setCurrency] = useState<Currency>("TRY"),
    [lines, write] = useState<Row[]>([]),
    [saved, save] = useState<string[]>([]),
    [comp, track] = useState<string[]>([]),
    [panel, open] = useState(""),
    [message, notify] = useState("");
  const catalog = useMemo(() => theme.catalog(en), [theme, en]),
    { products } = catalog;
  const localized = (skus: string[]) =>
    products.filter((p) => skus.includes(p.sku));
  const cart = lines.map((row) => {
    const product = products.find((p) => p.sku === row.sku)!;
    return {
      ...row,
      product,
      variant: Object.values(product.options)
        .map((a, i) => a[row.choice[i] || 0])
        .join(" / "),
    };
  });
  const fmt = new Intl.NumberFormat(t("tr-TR", "en-US"), {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  });
  function navigate(to: string) {
    setRoute(to);
    open("");
    notify("");
  }
  function go(to: string) {
    const next = new URL("/" + id + to, "https://preview.invalid");
    if (en) next.searchParams.set("lang", "en");
    const dest = next.pathname + next.search;
    history.pushState(null, "", historyLink(dest));
    navigate(dest);
    window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  }
  useEffect(() => {
    const pop = () => navigate(currentRoute());
    window.addEventListener("popstate", pop);
    document.documentElement.dataset.ready = "true";
    return () => window.removeEventListener("popstate", pop);
  }, []);
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "tr";
  }, [en]);
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => notify(""), 2300);
      return () => clearTimeout(timer);
    }
  }, [message]);
  const copy = theme.copy[en ? "en" : "tr"];
  const value: Shop = {
    id,
    name,
    en,
    t,
    currency,
    setCurrency,
    settings,
    order,
    catalog,
    cart,
    path,
    query,
    go,
    open,
    notify,
    Hero: theme.Hero,
    copy: {
      ...copy,
      headline: settings.headline || copy.headline,
      cta: settings.cta || copy.cta,
    },
    switchLocale() {
      if (en) url.searchParams.delete("lang");
      else url.searchParams.set("lang", "en");
      history.replaceState(null, "", historyLink(url.pathname + url.search));
      navigate(url.pathname + url.search);
    },
    money: (n) =>
      fmt.format(n / { TRY: 1, USD: 40, EUR: 46, GBP: 53 }[currency]),
    clear: () => write([]),
    update: (key, quantity) =>
      write((rows) =>
        rows
          .map((r) => (r.key === key ? { ...r, quantity } : r))
          .filter((r) => r.quantity > 0),
      ),
    add(p, quantity = p.min, choice = Object.keys(p.options).map(() => 0)) {
      const key = p.sku + "-" + choice.join("-");
      write((rows) =>
        rows.some((r) => r.key === key)
          ? rows.map((r) =>
              r.key === key ? { ...r, quantity: r.quantity + quantity } : r,
            )
          : [...rows, { sku: p.sku, key, choice, quantity }],
      );
      open("");
      notify(t("Sepete eklendi", "Added to cart"));
    },
    wishes: localized(saved),
    wish: (p) => {
      save((a) =>
        a.includes(p.sku) ? a.filter((v) => v !== p.sku) : [...a, p.sku],
      );
      notify(
        saved.includes(p.sku)
          ? t("Favorilerden çıkarıldı", "Removed from wishlist")
          : t("Favorilere eklendi", "Saved to wishlist"),
      );
    },
    compare: localized(comp),
    toggleCompare: (p) => {
      if (id === "voltex" && !comp.includes(p.sku)) {
        if (comp.length >= 2) {
          notify(
            t(
              "En fazla iki ürün karşılaştırabilirsiniz. Önce birini çıkarın.",
              "Remove a product before adding a third.",
            ),
          );
          return;
        }
        const first = localized(comp)[0];
        if (first && first.category !== p.category) {
          notify(
            t(
              "Aynı kategoriden bir ürün seçin",
              "Choose another product from",
            ) +
              " · " +
              catalog.categories[first.category],
          );
          return;
        }
      }
      track((a) =>
        a.includes(p.sku)
          ? a.filter((x) => x !== p.sku)
          : [...a.slice(-2), p.sku],
      );
    },
  };
  const product = products.find((p) => path === "/products/" + p.slug);
  const dialogs: Record<string, [string, React.ReactNode]> = {
    branches: [t("Şubelerimiz", "Our stores"), <Branches />],
    menu: [t("Menü", "Menu"), <MenuItems />],
    search: [t("Ara", "Search"), <SearchForm suggest />],
    compare: [t("Karşılaştır", "Compare"), <Compare />],
    bulk: [t("Toplu sipariş", "Bulk order"), <Bulk />],
  };
  const listing =
    (path === "/new-arrivals" && !!catalog.newArrivals?.length) ||
    path === "/products" ||
    /^\/(categories|collections)\/\d+$/.test(path);
  return (
    <Context.Provider value={value}>
      <ReviewProvider tenant={tenant} active={id === "voltex"}>
        <FlowProvider>
          <div
            className="shop"
            data-es-ui="storefront"
            data-theme={theme.manifest.defaults.themeCode}
            data-id={id}
            data-card={settings.card}
            style={style as CSSProperties}
          >
            <Meta origin={origin} product={product} />
            <a
              className="skip"
              href="#main"
              onClick={(event) => {
                if (offline) {
                  event.preventDefault();
                  document.getElementById("main")?.focus();
                }
              }}
            >
              {t("İçeriğe geç", "Skip to content")}
            </a>
            <Header />
            <main tabIndex={-1} id="main" key={path + query}>
              {path === "/" ? (
                <Home />
              ) : product ? (
                <Detail p={product} />
              ) : listing ? (
                <Catalogue />
              ) : (
                <Flows />
              )}
            </main>
            <Footer />
            {panel && (
              <Dialog
                wide={
                  panel === "bulk" ||
                  panel === "compare" ||
                  (id === "nexora" && panel === "menu")
                }
                title={dialogs[panel][0]}
                close={() => open("")}
              >
                {dialogs[panel][1]}
              </Dialog>
            )}
            {value.compare.length > 0 && !panel && (
              <button className="btn tray" onClick={() => open("compare")}>
                {t("Karşılaştır", "Compare")} ({comp.length})
              </button>
            )}
            <div role="status" className="toast">
              {message}
              {message === t("Sepete eklendi", "Added to cart") && (
                <Link to="/cart">{t("Sepet", "Cart")} →</Link>
              )}
            </div>
          </div>
        </FlowProvider>
      </ReviewProvider>
    </Context.Provider>
  );
}
