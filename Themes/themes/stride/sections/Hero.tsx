import { Campaign, Pitch } from "../../shared/Home";
import { useShop, Link } from "../../shared/shop";
export default function Hero() {
  const { t } = useShop();
  return (
    <section className="hero">
      <Campaign />
      <Pitch to="/categories/0" />
      <div className="race">
        <Link to="/categories/0">{t("Koşu", "Running")} ↗</Link>
        <Link to="/categories/1">{t("Patika", "Trail")} ↗</Link>
        <Link to="/categories/5">Outdoor ↗</Link>
      </div>
    </section>
  );
}
