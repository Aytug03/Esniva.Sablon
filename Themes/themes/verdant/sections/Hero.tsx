import { Campaign, Pitch } from "../../shared/Home";
import { useShop, Link } from "../../shared/shop";
export default function Hero() {
  const { catalog, t } = useShop();
  return (
    <section className="hero">
      <Pitch to="/products">
        <p>
          {t(
            "Mevsimin en renkli meyve ve sebzelerini seç.",
            "Pick the brightest fruits and vegetables of the season.",
          )}
        </p>
      </Pitch>
      <Campaign />
      <Link to="/categories/0" className="harvest">
        {catalog.categories[0]} ↗
      </Link>
    </section>
  );
}
