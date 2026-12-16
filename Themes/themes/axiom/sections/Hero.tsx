import { Campaign, Pitch } from "../../shared/Home";
import { useShop } from "../../shared/shop";
export default function Hero() {
  const { t, open } = useShop();
  return (
    <section className="hero">
      <div className="industry">
        <Pitch to="/products" />
        <Campaign />
      </div>
      <aside>
        <strong>{t("Hızlı sipariş", "Quick order")}</strong>
        <p>
          {t(
            "SKU ve minimum miktar ile sipariş listenizi oluşturun.",
            "Build your list using SKUs and minimum quantities.",
          )}
        </p>
        <button className="btn" onClick={() => open("bulk")}>
          {t("Toplu sipariş", "Bulk order")} +
        </button>
        <small>{t("Teklif taslağı · Demo", "Quote draft · Demo")}</small>
      </aside>
    </section>
  );
}
