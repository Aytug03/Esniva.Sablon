import { Campaign, Pitch } from "../../shared/Home";
import { useShop, Link } from "../../shared/shop";
export default function Hero() {
  const { catalog } = useShop();
  return (
    <section className="hero">
      <Campaign />
      <div className="room">
        <span>01 — 03</span>
        <Pitch />
        <div className="rooms">
          {catalog.collections.map((c, i) => (
            <Link key={c} to={"/collections/" + i}>
              {c}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
