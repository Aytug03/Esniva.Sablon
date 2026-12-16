import { useId, useState } from "react";
import { Link, useShop } from "./shop";
import type { Product } from "./catalog";
export function ProductTabs({ p }: { p: Product }) {
  const { t, id } = useShop(),
    key = useId(),
    [index, select] = useState(0);
  const tabs = [
    t("Ürün bilgileri", "Product details"),
    t("Kargo ve iade", "Shipping & returns"),
  ];
  if (id === "lumea") tabs.push(t("Değerlendirmeler", "Reviews"));
  return (
    <div className="product-tabs">
      <div role="tablist" aria-label={p.name}>
        {tabs.map((tab, i) => (
          <button
            role="tab"
            type="button"
            aria-selected={index === i}
            tabIndex={index === i ? 0 : -1}
            aria-controls={key + "panel" + i}
            id={key + "tab" + i}
            key={tab}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              const dest: Record<string, number> = {
                ArrowRight: (i + 1) % tabs.length,
                ArrowLeft: (i + tabs.length - 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              };
              if (Object.hasOwn(dest, e.key)) {
                e.preventDefault();
                select(dest[e.key]);
                document.getElementById(key + "tab" + dest[e.key])?.focus();
              }
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={key + "tab" + i}
          id={key + "panel" + i}
          key={tab}
          hidden={index !== i}
        >
          {i === 0 ? (
            <table className="spec-table">
              <tbody>
                {Object.entries(p.specs).map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : i === 1 ? (
            <Link className="under" to="/shipping">
              {t("Teslimat ve iade adımları", "Delivery and return steps")} →
            </Link>
          ) : (
            <p>{t("Henüz yorum yok · Demo", "No reviews yet · Demo")}</p>
          )}
        </div>
      ))}
    </div>
  );
}
