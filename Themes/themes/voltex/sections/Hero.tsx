import { Campaign, Pitch } from "../../shared/Home";
import { useShop, Link } from "../../shared/shop";
export default function Hero() {
  const { catalog, t } = useShop();
  return (
    <section className="hero">
      <Pitch to="/categories/0">
        <p>
          {t(
            "Aktif gürültü engelleme. Kesintisiz dinleme.",
            "Active noise cancellation. Uninterrupted listening.",
          )}
        </p>
      </Pitch>
      <Campaign />
      <Link className="device" to={"/products/" + catalog.products[0].slug}>
        {catalog.products[0].name} ↗
      </Link>
    </section>
  );
}
