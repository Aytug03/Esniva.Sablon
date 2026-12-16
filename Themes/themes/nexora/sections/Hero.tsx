import { Campaign, Pitch } from "../../shared/Home";
import { useShop, Link } from "../../shared/shop";
export default function Hero() {
  const { catalog } = useShop();
  return (
    <section className="hero">
      <div className="big-deal">
        <Pitch to="/products" />
        <Campaign />
      </div>
      <div className="mini-deals">
        {[1, 2].map((i) => (
          <Link key={i} to={"/collections/" + i}>
            <span>{catalog.collections[i]} ↗</span>
            <Campaign index={i} />
          </Link>
        ))}
      </div>
    </section>
  );
}
