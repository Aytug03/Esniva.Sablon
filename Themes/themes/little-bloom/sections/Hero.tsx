import { Campaign, Pitch } from "../../shared/Home";
import { useShop, Link } from "../../shared/shop";
export default function Hero() {
  const { catalog, t } = useShop();
  return (
    <section className="hero">
      <Pitch to="/products">
        <p>
          {t(
            "Yumuşacık dostlar, küçük eller için ahşap oyuncaklar.",
            "Cuddly friends and wooden toys for little hands.",
          )}
        </p>
      </Pitch>
      <div className="bunny">
        <Campaign />
        <span aria-hidden="true">✳</span>
      </div>
      <div className="ages">
        {[...new Set(catalog.products.map((p) => Object.values(p.specs)[0]))]
          .slice(0, 4)
          .map((age) => (
            <Link key={age} to={"/products?search=" + encodeURIComponent(age)}>
              {age}
            </Link>
          ))}
      </div>
    </section>
  );
}
