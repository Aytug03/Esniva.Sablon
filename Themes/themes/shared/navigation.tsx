import Deals from "../voltex/sections/Deals";
import { pageLink } from "../../paths";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  X,
  Menu,
  Search,
  ShoppingBag,
  Heart,
  UserRound,
  ShoppingCart,
  Leaf,
  Globe2,
  ChevronDown,
  Diamond,
  Flower,
  Box,
  AudioLines,
  MapPin,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { Link, Photo, useShop, type Currency } from "./shop";
export function Dialog({
  title,
  close,
  children,
  wide = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    { t } = useShop();
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      className={wide ? "panel wide" : "panel"}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (
          e.target === ref.current &&
          e.clientX < ref.current.getBoundingClientRect().left
        )
          close();
      }}
    >
      <div className="section-top">
        <h2>{title}</h2>
        <button
          className="icon"
          aria-label={t("Kapat", "Close")}
          onClick={close}
        >
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export function SearchForm({ suggest = false }: { suggest?: boolean }) {
  const { go, catalog, money, t } = useShop(),
    [term, set] = useState("");
  return (
    <div className="finder">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          go("/products?search=" + encodeURIComponent(term.trim()));
        }}
      >
        <input
          type="search"
          maxLength={100}
          aria-label={t("Ürün ara", "Search products")}
          placeholder={t(
            "Ürün, marka veya SKU ara",
            "Search product, brand or SKU",
          )}
          value={term}
          onChange={(e) => set(e.target.value)}
        />
        <button className="icon" aria-label={t("Ara", "Search")}>
          <Search size={20} />
        </button>
      </form>
      {suggest &&
        catalog.products
          .filter((p) =>
            (p.name + " " + p.brand + " " + p.sku)
              .toLowerCase()
              .includes(term.toLowerCase()),
          )
          .slice(0, 5)
          .map((p) => (
            <Link key={p.id} to={"/products/" + p.slug}>
              <Photo image={p.image} alt="" />
              {p.name} · {money(p.price)}
            </Link>
          ))}
    </div>
  );
}
function Locale() {
  const { en, t, currency, setCurrency, switchLocale } = useShop();
  return (
    <div className="locale">
      <button onClick={switchLocale}>
        <Globe2 size={17} />
        {en ? "Türkçe" : "English"}
      </button>
      <select
        aria-label={t("Para birimi", "Currency")}
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
      >
        {["TRY", "USD", "EUR", "GBP"].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
export function MenuItems() {
  const { catalog, t, id, settings } = useShop();
  return (
    <div className="menu-items">
      {!!catalog.newArrivals?.length && (
        <Link to="/new-arrivals">{t("Yeni ürünler", "New arrivals")}</Link>
      )}
      <Link to="/products">{t("Tüm ürünler", "All products")}</Link>
      <div className="mega">
        {(settings.navigation ?? [0, 1, 2, 3, 4, 5]).map((i) => (
          <div key={i}>
            <Link to={"/categories/" + i}>{catalog.categories[i]}</Link>
            {id === "nexora" &&
              catalog.products
                .filter((p) => p.category === i)
                .slice(0, 3)
                .map((p) => (
                  <Link key={p.id} to={"/products/" + p.slug}>
                    {p.name}
                  </Link>
                ))}
          </div>
        ))}
      </div>
      {catalog.collections.map((v, i) => (
        <Link key={v} to={"/collections/" + i}>
          {v}
        </Link>
      ))}
      {["voltex", "nexora"].includes(id) && (
        <details>
          <summary>{t("Markalar", "Brands")}</summary>
          {Array.from(new Set(catalog.products.map((p) => p.brand))).map(
            (b) => (
              <Link key={b} to={"/products?search=" + encodeURIComponent(b)}>
                {b}
              </Link>
            ),
          )}
        </details>
      )}
      <Link to="/blog">{t("Günlük", "Journal")}</Link>
      <Link to="/account">{t("Hesabım", "My account")}</Link>
      <Link to="/wishlist">{t("Favoriler", "Wishlist")}</Link>
      <Locale />
    </div>
  );
}
function Logo() {
  const { name, id, settings } = useShop();
  const Mark = (
    {
      verdant: Leaf,
      "little-bloom": Flower,
      axiom: Box,
      velora: Diamond,
      voltex: AudioLines,
    } as Record<string, typeof Leaf>
  )[id];
  return (
    <Link to="/" className="logo">
      {settings.logo ? (
        <img src={settings.logo} alt={name} />
      ) : (
        <>
          {Mark && <Mark size={28} />}
          {name}
        </>
      )}
    </Link>
  );
}
function Promotion() {
  const {
    catalog: { promotion },
    t,
  } = useShop();
  const [closed, setClosed] = useState(false);
  if (!promotion || closed) return null;
  return (
    <aside className="promotion" aria-label={t("Kampanya", "Offer")}>
      <Link to={"/categories/" + promotion.category}>
        <span>{promotion.label}</span>
        <span className="promo-action">
          {t("Şimdi keşfet", "Shop now")} <ArrowRight size={15} aria-hidden />
        </span>
      </Link>
      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label={t("Duyuruyu kapat", "Dismiss offer")}
      >
        <X size={16} aria-hidden />
      </button>
    </aside>
  );
}
export function Header() {
  const { id, t, catalog, cart, open, settings, wishes, money } = useShop(),
    dense = ["nexora", "axiom", "voltex", "verdant"].includes(id),
    count = cart.reduce((s, l) => s + l.quantity, 0),
    subtotal =
      id === "voltex" && count > 0
        ? money(
            cart.reduce(
              (sum, line) => sum + line.product.price * line.quantity,
              0,
            ),
          )
        : "",
    Cart = dense ? ShoppingCart : ShoppingBag;
  const label =
    id === "aurel"
      ? "Lookbook"
      : id === "lumea"
        ? t("Rutinler", "Routines")
        : id === "little-bloom"
          ? t("Hediyeler", "Gifts")
          : t("Günlük", "Journal");
  return (
    <header
      className={"mast " + (dense ? "dense" : "")}
      data-layout={settings.header}
    >
      {settings.announcement ? (
        <div className="notice">{settings.announcement}</div>
      ) : (
        id !== "voltex" && <Promotion />
      )}
      <div className="wrap bar">
        <button
          data-menu
          className="icon menu-trigger"
          aria-label={t("Menü", "Menu")}
          onClick={() => open("menu")}
        >
          <Menu />
        </button>
        <Logo />
        {dense && <SearchForm />}
        <nav className="primary">
          <button onClick={() => open("menu")}>
            {dense ? t("Kategoriler", "Categories") : t("Mağaza", "Shop")}
            <ChevronDown size={14} />
          </button>
          <Link to="/products">{t("Tüm ürünler", "All products")}</Link>
          {(settings.navigation ?? [0, 1, 2, 3, 4, 5])
            .slice(0, dense ? 4 : 0)
            .map((i) => (
              <Link key={i} to={"/categories/" + i}>
                {catalog.categories[i]}
              </Link>
            ))}
          <Link to="/collections/0">
            {dense ? t("Seçkiler", "Highlights") : catalog.collections[0]}
          </Link>
          <Link to={id === "little-bloom" ? "/collections/2" : "/blog"}>
            {label}
          </Link>
        </nav>
        <div className="actions">
          <button
            className="icon loupe"
            aria-label={t("Ara", "Search")}
            onClick={() => open("search")}
          >
            <Search />
          </button>
          <Link
            className="icon profile"
            to="/account"
            aria-label={t("Hesap", "Account")}
          >
            <UserRound />
          </Link>
          <Link
            className="icon saved"
            to="/wishlist"
            aria-label={t("Favoriler", "Wishlist")}
          >
            <Heart fill={wishes.length ? "currentColor" : "none"} />
          </Link>
          <Link
            data-cart
            className="icon bag"
            aria-label={
              t("Sepet", "Cart") +
              " " +
              count +
              (subtotal
                ? ", " + t("Ara toplam", "Subtotal") + " " + subtotal
                : "")
            }
            to="/cart"
          >
            <Cart />
            <span>{count}</span>
            {subtotal && (
              <strong className="vx-cart-price" aria-live="polite">
                {subtotal}
              </strong>
            )}
          </Link>
        </div>
      </div>
      {id === "voltex" && <Deals />}
    </header>
  );
}
export function Footer() {
  const { t, settings, name, id, open } = useShop();
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <Logo />
          <Locale />
          <small>
            {t(
              "Demo mağaza · Örnek ürün ve fiyatlar",
              "Demo store · Sample products and prices",
            )}
          </small>
        </div>
        {settings.footer !== "compact" && (
          <>
            <div>
              <Link to="/about">{t("Hakkımızda", "About us")}</Link>
              <Link to="/contact">{t("İletişim", "Contact")}</Link>
              <Link to="/faq">{t("Sık sorulanlar", "FAQ")}</Link>
              <Link to="/blog">{t("Günlük", "Journal")}</Link>
              {id === "voltex" && (
                <button
                  type="button"
                  className="vx-locate"
                  aria-haspopup="dialog"
                  onClick={() => open("branches")}
                >
                  <MapPin size={17} aria-hidden />
                  {t("Şubelerimiz", "Our stores")}
                </button>
              )}
            </div>
            <div>
              <Link to="/login">{t("Giriş", "Sign in")}</Link>
              <Link to="/orders">{t("Siparişler", "Orders")}</Link>
              <Link to="/addresses">{t("Adresler", "Addresses")}</Link>
              <Link to="/wishlist">{t("Favoriler", "Wishlist")}</Link>
            </div>
          </>
        )}
        <div>
          {id === "voltex" && settings.footer === "compact" && (
            <button
              type="button"
              className="vx-locate"
              aria-haspopup="dialog"
              onClick={() => open("branches")}
            >
              <MapPin size={17} aria-hidden />
              {t("Şubelerimiz", "Our stores")}
            </button>
          )}
          <Link to="/shipping">
            {t("Kargo ve iade", "Shipping and returns")}
          </Link>
          <Link to="/terms">{t("Koşullar", "Terms")}</Link>
          <Link to="/privacy">{t("Gizlilik", "Privacy")}</Link>
          {settings.social?.map((s) => (
            <a key={s.href} href={s.href}>
              {s.label}
            </a>
          ))}
          <a href={pageLink("/")}>
            Esniva Themes <ArrowUpRight size={14} />
          </a>
          <small>© {name}</small>
        </div>
      </div>
    </footer>
  );
}
