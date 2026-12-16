import SaleProducts from "../voltex/sections/SaleProducts";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Card, Link, Photo, useShop } from "./shop";
export function Campaign({ index = 0 }: { index?: number }) {
  const { copy, catalog, settings } = useShop();
  return (
    <Photo
      campaign
      priority
      image={index || settings.campaign || 0}
      alt={index ? catalog.collections[index] : copy.kicker}
      sizes="(max-width:760px) 100vw, 75vw"
    />
  );
}
export function Pitch({
  to = "/collections/0",
  children,
}: {
  to?: string;
  children?: React.ReactNode;
}) {
  const { copy } = useShop();
  return (
    <div className="pitch">
      <div className="eyebrow">{copy.kicker}</div>
      <h1>{copy.headline}</h1>
      {children}
      <Link className="btn" to={to}>
        {copy.cta}
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
export function Slider() {
  const { copy, catalog, t } = useShop(),
    [i, set] = useState(0);
  return (
    <>
      <Campaign index={i} />
      <div className="pitch">
        <div className="eyebrow">
          {i ? t("Koleksiyon", "Collection") + " 0" + (i + 1) : copy.kicker}
        </div>
        <h1>{i ? catalog.collections[i] : copy.headline}</h1>
        <Link className="btn" to={"/collections/" + i}>
          {copy.cta}
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="pager">
        <button
          className="icon"
          aria-label={t("Önceki", "Previous")}
          onClick={() => set((i + 2) % 3)}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite">0{i + 1} / 03</span>
        <button
          className="icon"
          aria-label={t("Sonraki", "Next")}
          onClick={() => set((i + 1) % 3)}
        >
          <ChevronRight />
        </button>
      </div>
    </>
  );
}
export function Categories() {
  const { catalog, settings } = useShop();
  return (
    <div className="wrap cats">
      {(settings.navigation ?? [0, 1, 2, 3, 4, 5]).map((i) => (
        <Link to={"/categories/" + i} key={i}>
          <Photo image={i * 5} sizes="(max-width:760px) 28vw, 14vw" alt="" />
          <span>{catalog.categories[i]}</span>
        </Link>
      ))}
    </div>
  );
}
export function Picks({ except }: { except?: string }) {
  const { catalog, id, t } = useShop();
  const titles: Record<string, string> = {
    aurel: t("Sezonun parçaları", "Seasonal pieces"),
    voltex: t("Öne çıkan teknoloji", "Featured technology"),
    forma: t("Yaşam alanı için", "For your living space"),
    lumea: t("Günlük bakım", "Daily care"),
    verdant: t("Bugünün tezgâhı", "Today’s market"),
    velora: t("İmza parçalar", "Signature pieces"),
    stride: t("ANTRENMAN SEÇKİSİ", "TRAINING PICKS"),
    "little-bloom": t("Miniklerin favorileri", "Little favourites"),
    nexora: t("Haftanın fırsatları", "Deals of the week"),
    axiom: t("Sık sipariş edilenler", "Frequently ordered"),
  };
  return (
    <section className="wrap block">
      <div className="section-top">
        <h2>
          {except ? t("Bunları da keşfedin", "You may also like") : titles[id]}
        </h2>
        <Link to="/products">
          {t("Tüm ürünler", "View all")}
          <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="grid">
        {catalog.products
          .filter((p) => p.id !== except)
          .slice(
            0,
            ["nexora", "verdant"].includes(id)
              ? 10
              : ["forma", "velora", "axiom"].includes(id)
                ? 6
                : 4,
          )
          .map((p) => (
            <Card key={p.id} product={p} />
          ))}
      </div>
    </section>
  );
}
export function Home() {
  const { Hero, order, catalog, id, t, settings, notify, name } = useShop();
  const sections = {
    hero: <Hero />,
    categories: <Categories />,
    products: (
      <>
        {id === "voltex" && <SaleProducts />}
        <Picks />
      </>
    ),
    collections: (
      <section className="wrap block">
        <h2>{settings.banner || t("Koleksiyonlar", "Collections")}</h2>
        <div className="stories">
          {(settings.featured ?? [0, 1, 2]).map((i) => (
            <Link key={i} to={"/collections/" + i}>
              <Photo
                campaign
                image={i}
                alt=""
                sizes="(max-width:640px) 90vw, 33vw"
              />
              <h3>
                {catalog.collections[i]}
                <ArrowUpRight />
              </h3>
            </Link>
          ))}
        </div>
      </section>
    ),
    journal: (
      <section className="wrap block">
        <h2>{id === "aurel" ? "Lookbook" : t("Günlük", "Journal")}</h2>
        {catalog.articles.map((a, i) => (
          <Link key={i} className="article-link" to={"/blog/" + i}>
            <span>0{i + 1}</span>
            <h3>{a.title}</h3>
            <ArrowRight />
          </Link>
        ))}
      </section>
    ),
    newsletter: (
      <section className="signup">
        <div className="wrap">
          <h2>
            {settings.newsletter || name + " · " + t("Bülten", "Newsletter")}
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.currentTarget.reset();
              notify(
                t("Demo · Adres kaydedilmedi", "Demo · No address stored"),
              );
            }}
          >
            <input
              type="email"
              required
              aria-label={t("E-posta", "Email")}
              placeholder={t("E-posta adresi", "Email address")}
            />
            <button className="btn">{t("Katıl", "Join")} · Demo</button>
          </form>
        </div>
      </section>
    ),
    custom: (
      <>
        {settings.custom?.map((b, i) => (
          <section key={i} className="wrap block">
            <h2>{b.title}</h2>
            <p>{b.body}</p>
          </section>
        ))}
      </>
    ),
  };
  return (
    <>
      {!order.includes("hero") && <h1 className="sr">{name}</h1>}
      {order.map((k) => (
        <div key={k}>{sections[k]}</div>
      ))}
    </>
  );
}
