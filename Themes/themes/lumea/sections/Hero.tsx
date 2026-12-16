import { Campaign, Pitch } from "../../shared/Home";
import { useShop, Link } from "../../shared/shop";
export default function Hero() {
  const { t } = useShop();
  return (
    <section className="hero">
      <div className="ritual">
        <Pitch />
        <Link to="/blog">{t("Bakım rehberi", "Skincare guide")} ↗</Link>
      </div>
      <Campaign />
      <div className="stamp">
        01
        <br />
        {t("SERUM", "SERUM")}
      </div>
    </section>
  );
}
