import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card, useShop } from "../../shared/shop";

export default function SaleProducts() {
  const { catalog, t } = useShop();
  const [expanded, setExpanded] = useState(false);
  const offers = catalog.products.filter(
    (p) => p.originalPrice && p.originalPrice > p.price,
  );
  if (!offers.length) return null;
  return (
    <section className="wrap block vx-sale" aria-labelledby="vx-sale-title">
      <div className="section-top">
        <h2 id="vx-sale-title">{t("İndirimli ürünler", "On sale")}</h2>
        {offers.length > 4 && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="vx-sale-items"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded
              ? t("Daha az göster", "Show less")
              : t("Tümünü göster", "Show all") + " (" + offers.length + ")"}
            <ChevronDown size={17} aria-hidden />
          </button>
        )}
      </div>
      <div className="grid" id="vx-sale-items">
        {offers.slice(0, expanded ? offers.length : 4).map((p) => {
          const rate = Math.round(100 * (1 - p.price / p.originalPrice!));
          return (
            <div className="vx-offer" key={p.id}>
              <span>{t("%" + rate + " indirim", rate + "% off")}</span>
              <Card product={p} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
