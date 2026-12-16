import { Campaign, Pitch } from "../../shared/Home";
import { useShop, Link } from "../../shared/shop";
export default function Hero() {
  const { t } = useShop();
  return (
    <section className="hero">
      <div className="jewel">
        <Campaign />
      </div>
      <Pitch to="/categories/0">
        <span aria-hidden="true">✧</span>
      </Pitch>
      <Link to="/collections/2" className="gift">
        {t("Hediye seçkisi", "Gift edit")} ↗
      </Link>
    </section>
  );
}
