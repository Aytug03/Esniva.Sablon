import { useEffect, useRef, useState } from "react";
import { Pause, Play, Zap } from "lucide-react";
import { Link, useShop } from "../../shared/shop";

export default function Deals() {
  const {
    catalog: { products, promotion },
    money,
    t,
  } = useShop();
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  const stopped = paused || reduced || focused || hover;
  useEffect(() => {
    const el = rail.current;
    if (!el || stopped) return;
    let frame = 0,
      last = performance.now(),
      x = el.scrollLeft;
    function move(now: number) {
      if (!el) return;
      const width = el.scrollWidth / 2;
      if (Math.abs(el.scrollLeft - x) > 1) x = el.scrollLeft;
      x = (x + Math.max(0, Math.min(now - last, 64)) * 0.046) % width;
      el.scrollLeft = x;
      last = now;
      frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [stopped]);
  const offers = products.filter(
    (p) => p.originalPrice && p.originalPrice > p.price,
  );
  if (!offers.length && !promotion) return null;
  return (
    <aside
      className="vx-deals"
      aria-label={t("İndirimler ve kampanyalar", "Deals and promotions")}
    >
      <strong>
        <Zap size={16} fill="currentColor" aria-hidden />
        {t("FIRSATLAR", "DEALS")}
      </strong>
      <div
        className="vx-rail"
        ref={rail}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onTouchStart={() => setPaused(true)}
      >
        {[0, 1].map((n) => (
          <div className="vx-run" key={n} aria-hidden={n === 1}>
            {promotion && (
              <Link
                tabIndex={n ? -1 : 0}
                to={"/categories/" + promotion.category}
              >
                <b>{t("KAMPANYA", "OFFER")}</b>
                {promotion.label}
              </Link>
            )}
            {offers.map((p) => {
              const rate = Math.round(100 * (1 - p.price / p.originalPrice!));
              return (
                <Link
                  key={p.sku}
                  tabIndex={n ? -1 : 0}
                  to={"/products/" + p.slug}
                >
                  <b>{t("%" + rate, rate + "% off")}</b>
                  {p.name}
                  <del>{money(p.originalPrice!)}</del>
                  <span>{money(p.price)}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
      {!reduced && (
        <button
          type="button"
          aria-label={
            paused
              ? t("Şeridi oynat", "Play ticker")
              : t("Şeridi durdur", "Pause ticker")
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? (
            <Play size={15} fill="currentColor" />
          ) : (
            <Pause size={15} fill="currentColor" />
          )}
        </button>
      )}
    </aside>
  );
}
