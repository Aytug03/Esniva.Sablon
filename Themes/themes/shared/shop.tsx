import { Rating } from "../voltex/sections/Reviews";
import { asset, pageLink, offline } from "../../paths";
import {
  createContext,
  useContext,
  type AnchorHTMLAttributes,
  type ComponentType,
} from "react";
import { Heart, Plus, Check, ArrowUpRight } from "lucide-react";
import type { Catalog, Product } from "./catalog";
import type { Settings, Section } from "./settings";
export type Line = {
  key: string;
  product: Product;
  quantity: number;
  variant: string;
};
export type Currency = "TRY" | "EUR" | "USD" | "GBP";
export type Shop = {
  id: string;
  name: string;
  en: boolean;
  t: (tr: string, en: string) => string;
  money: (price: number) => string;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  switchLocale: () => void;
  catalog: Catalog;
  cart: Line[];
  update: (key: string, quantity: number) => void;
  clear: () => void;
  wishes: Product[];
  go: (path: string) => void;
  path: string;
  query: string;
  settings: Settings;
  order: Section[];
  Hero: ComponentType;
  copy: { headline: string; kicker: string; cta: string };
  add: (p: Product, qty?: number, choice?: number[]) => void;
  wish: (p: Product) => void;
  notify: (s: string) => void;
  compare: Product[];
  toggleCompare: (p: Product) => void;
  open: (s: string) => void;
};
export const Context = createContext<Shop | null>(null);
export function useShop() {
  const v = useContext(Context);
  if (!v) throw new Error("Missing shop");
  return v;
}
export function Link({
  to,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  const { id, go, en } = useShop();
  return (
    <a
      {...props}
      href={pageLink(
        "/" + id + to + (en ? (to.includes("?") ? "&" : "?") + "lang=en" : ""),
      )}
      onClick={(e) => {
        onClick?.(e);
        if (
          !e.defaultPrevented &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.shiftKey &&
          e.button === 0
        ) {
          e.preventDefault();
          go(to);
        }
      }}
    />
  );
}
export function Photo({
  image,
  alt,
  campaign = false,
  sizes,
  className,
  priority = false,
}: {
  image: number;
  alt: string;
  campaign?: boolean;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const { id } = useShop(),
    src = "/media/" + id + "/" + (campaign ? "c" : "p") + image;
  return (
    <picture className={className}>
      {campaign && !offline && (
        <source
          type="image/avif"
          srcSet={
            src +
            "-sm.avif 640w, " +
            src +
            "-md.avif 832w, " +
            src +
            ".avif " +
            (image === 0
              ? (
                  {
                    aurel: 1860,
                    voltex: 1536,
                    forma: 1448,
                    lumea: 1122,
                    verdant: 1448,
                    velora: 1254,
                    stride: 1448,
                    "little-bloom": 1254,
                    nexora: 1254,
                    axiom: 1672,
                  } as Record<string, number>
                )[id]
              : 887) +
            "w"
          }
          sizes={sizes || "100vw"}
        />
      )}
      <img
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        srcSet={
          !offline && !campaign && image % 5 === 0
            ? src + "-sm.webp 224w, " + src + ".webp 512w"
            : undefined
        }
        sizes={
          campaign
            ? undefined
            : (sizes ??
              (priority
                ? "(max-width:760px) 95vw, 50vw"
                : "(max-width:760px) 44vw, 25vw"))
        }
        src={asset(src + ".webp")}
        alt={alt}
        width={campaign ? 1200 : 400}
        height={campaign ? 850 : 400}
      />
    </picture>
  );
}
export function Save({ product: p }: { product: Product }) {
  const { wishes, wish, t } = useShop(),
    saved = wishes.some((x) => x.id === p.id);
  return (
    <button
      aria-label={t("Favori", "Favorite") + " · " + p.name}
      aria-pressed={saved}
      className="icon save"
      onClick={() => wish(p)}
    >
      <Heart size={19} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
export function Card({ product: p }: { product: Product }) {
  const { id, money, t, add, toggleCompare, compare, cart } = useShop(),
    selected = compare.includes(p),
    inCart = cart.find((l) => l.product.id === p.id);
  return (
    <article className="item">
      <Link to={"/products/" + p.slug} className="item-link">
        <div className="item-img">
          <Photo image={p.image} alt="" />
        </div>
        <div className="item-info">
          {["voltex", "nexora", "axiom"].includes(id) && (
            <small>{id === "axiom" ? p.sku : p.brand}</small>
          )}
          <h3>
            {p.name}
            {id === "forma" && <ArrowUpRight size={17} />}
          </h3>
          {id === "voltex" && <Rating sku={p.sku} />}
          {["little-bloom", "voltex", "axiom", "verdant", "forma"].includes(
            id,
          ) && (
            <small>
              {id === "verdant"
                ? Object.values(p.options)[0]?.[0]
                : Object.values(p.specs)[0]}
              {id === "axiom" && " · Min. " + p.min}
            </small>
          )}
          <strong>
            {p.originalPrice && <del>{money(p.originalPrice)}</del>}
            {money(p.price)}
          </strong>
        </div>
      </Link>
      <Save product={p} />
      {id === "voltex" && (
        <button
          className="compare-btn"
          aria-pressed={selected}
          onClick={() => toggleCompare(p)}
        >
          {selected ? <Check size={16} /> : <Plus size={16} />}
          {t("Karşılaştır", "Compare")}
        </button>
      )}
      {["verdant", "nexora", "axiom", "little-bloom"].includes(id) && (
        <button
          className="quick"
          onClick={() => add(p)}
          aria-label={t("Sepete ekle", "Add to cart") + " · " + p.name}
        >
          {inCart?.quantity}
          <Plus size={18} />
        </button>
      )}
    </article>
  );
}
