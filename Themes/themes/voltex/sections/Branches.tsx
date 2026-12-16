import { ArrowUpRight, MapPin } from "lucide-react";
import { Link, useShop } from "../../shared/shop";

const branches: { name: string; address: string }[] = [];

export default function Branches() {
  const { t } = useShop();
  return (
    <div className="vx-branches">
      {branches.length ? (
        branches.map(({ name, address }) => (
          <article key={name + address}>
            <MapPin size={22} aria-hidden />
            <div>
              <strong>{name}</strong>
              <address>{address}</address>
            </div>
            <a
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(address)
              }
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name + " · " + t("Haritada göster", "View on map")}
            >
              {t("Haritada göster", "View on map")}{" "}
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </article>
        ))
      ) : (
        <>
          <p>
            {t(
              "Şube adresleri henüz eklenmedi. Konum bilgisi için bizimle iletişime geçebilirsiniz.",
              "Store addresses are not listed yet. Contact us for location details.",
            )}
          </p>
          <Link to="/contact">
            {t("İletişime geç", "Contact us")}{" "}
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </>
      )}
    </div>
  );
}
