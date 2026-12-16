import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Star } from "lucide-react";
import { useShop } from "../../shared/shop";

type Review = {
  id: string;
  score: number;
  name: string;
  body: string;
  date: number;
};
type Records = Record<string, Review[]>;
const Context = createContext<{
  records: Records;
  save: (sku: string, rows: Review[]) => boolean;
}>({ records: {}, save: () => false });
const levels = [1, 2, 3, 4, 5];
export function ReviewProvider({
  tenant,
  children,
  active,
}: {
  active: boolean;
  tenant: string;
  children: ReactNode;
}) {
  const key = "voltex.reviews.v1." + tenant;
  const [records, setRecords] = useState<Records>({});
  function read(): Records {
    const value = JSON.parse(localStorage.getItem(key) || "{}");
    return Object.fromEntries(
      Object.entries(value).filter(
        (entry): entry is [string, Review[]] =>
          Array.isArray(entry[1]) &&
          entry[1].every(
            (r) =>
              r &&
              typeof r.id === "string" &&
              levels.includes(r.score) &&
              typeof r.name === "string" &&
              typeof r.body === "string" &&
              Number.isFinite(r.date),
          ),
      ),
    );
  }
  useEffect(() => {
    if (!active) return;
    function sync() {
      try {
        setRecords(read());
      } catch {
        setRecords({});
      }
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key, active]);
  function save(sku: string, rows: Review[]) {
    try {
      const next = { ...read(), [sku]: rows };
      localStorage.setItem(key, JSON.stringify(next));
      setRecords(next);
      return true;
    } catch {
      return false;
    }
  }
  return (
    <Context.Provider value={{ records, save }}>{children}</Context.Provider>
  );
}
function useRating(sku: string) {
  const { records, save } = useContext(Context);
  const rows = records[sku] || [];
  const average =
    rows.reduce((sum, r) => sum + r.score, 0) / (rows.length || 1);
  return { rows, save, average };
}
function Stars({ value }: { value: number }) {
  return (
    <span className="vx-stars" aria-hidden>
      {levels.map((i) => (
        <Star
          key={i}
          size={17}
          fill="currentColor"
          color={i <= Math.round(value) ? "#e89408" : "#c9d1df"}
          style={{ color: i <= Math.round(value) ? "#e89408" : "#c9d1df" }}
        />
      ))}
    </span>
  );
}
export function Rating({
  sku,
  detail = false,
}: {
  sku: string;
  detail?: boolean;
}) {
  const { rows, average } = useRating(sku);
  const { t, en } = useShop();
  const number = average.toLocaleString(en ? "en-US" : "tr-TR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const content = (
    <>
      <Star
        size={16}
        fill={rows.length ? "#e89408" : "none"}
        color={rows.length ? "#e89408" : "#718099"}
        aria-hidden
      />
      {rows.length ? (
        <>
          <b>{number}/5</b> · {rows.length}{" "}
          {t("yorum", rows.length === 1 ? "review" : "reviews")}
        </>
      ) : (
        t(
          detail ? "İlk yorumu yaz" : "Henüz yorum yok",
          detail ? "Write the first review" : "No reviews yet",
        )
      )}
    </>
  );
  return detail ? (
    <button
      type="button"
      className="vx-rating"
      onClick={() => {
        const section = document.getElementById("vx-reviews");
        section?.focus({ preventScroll: true });
        section?.scrollIntoView({ block: "start" });
      }}
    >
      {content}
    </button>
  ) : (
    <span className="vx-rating">{content}</span>
  );
}
export function Reviews({ sku }: { sku: string }) {
  const { t, en } = useShop();
  const { rows, average, save } = useRating(sku);
  const [score, rate] = useState(0),
    [hover, preview] = useState(0),
    [notice, say] = useState(""),
    [remove, ask] = useState("");
  const error = t(
    "Kayıt yapılamadı. Tarayıcınızın depolama ayarlarını kontrol edin.",
    "Unable to save. Check your browser storage settings.",
  );
  return (
    <section
      className="vx-reviews"
      id="vx-reviews"
      tabIndex={-1}
      aria-labelledby="vx-title"
    >
      <h2 id="vx-title">{t("Puan ve yorumlar", "Ratings and reviews")}</h2>
      <div className="vx-columns">
        <div>
          <div className="vx-overview">
            <div>
              <strong>
                {rows.length
                  ? average.toFixed(1).replace(".", en ? "." : ",")
                  : "–"}
              </strong>{" "}
              / 5<Stars value={average} />
              <small>
                {rows.length}{" "}
                {t("yorum", rows.length === 1 ? "review" : "reviews")}
              </small>
            </div>
            <div>
              {[5, 4, 3, 2, 1].map((i) => {
                const n = rows.filter((r) => r.score === i).length;
                return (
                  <div key={i} className="vx-bar">
                    <span>{i} ★</span>
                    <span>
                      <i
                        style={{ width: (n * 100) / (rows.length || 1) + "%" }}
                      />
                    </span>
                    {n}
                  </div>
                );
              })}
            </div>
          </div>
          {!rows.length && (
            <p>
              {t(
                "Bu ürünü ilk sen değerlendir.",
                "Be the first to review this product.",
              )}
            </p>
          )}
          {rows.map((r) => (
            <article key={r.id}>
              <header>
                <b>{r.name || t("Anonim", "Anonymous")}</b>
                <time>
                  {new Date(r.date).toLocaleDateString(en ? "en-US" : "tr-TR")}
                </time>
              </header>
              <span aria-label={r.score + "/5"} role="img">
                <Stars value={r.score} />
              </span>
              <p>{r.body}</p>
              {remove === r.id ? (
                <div>
                  {t("Yorum silinsin mi?", "Delete review?")}{" "}
                  <button
                    onClick={() => {
                      if (
                        save(
                          sku,
                          rows.filter((x) => x.id !== r.id),
                        )
                      ) {
                        ask("");
                        say(t("Yorum silindi.", "Review deleted."));
                      } else say(error);
                    }}
                  >
                    {t("Evet, sil", "Delete")}
                  </button>{" "}
                  <button onClick={() => ask("")}>
                    {t("Vazgeç", "Cancel")}
                  </button>
                </div>
              ) : (
                <button onClick={() => ask(r.id)}>{t("Sil", "Delete")}</button>
              )}
            </article>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget,
              data = new FormData(form);
            const name = String(data.get("nickname") || "").trim(),
              body = String(data.get("comment") || "").trim();
            if (!score || !body) {
              say(
                t(
                  "Puan seçip yorum yazın.",
                  "Choose a rating and write a review.",
                ),
              );
              return;
            }
            const date = Date.now();
            if (
              !save(sku, [
                { name, body, score, date, id: String(date) },
                ...rows,
              ])
            ) {
              say(error);
              return;
            }
            form.reset();
            rate(0);
            preview(0);
            say(
              t(
                "Yorumunuz bu tarayıcıya kaydedildi.",
                "Review saved in this browser.",
              ),
            );
          }}
        >
          <h3>{t("Yorum yaz", "Write a review")}</h3>
          <fieldset onMouseLeave={() => preview(0)}>
            <legend>{t("Puanınız", "Your rating")}</legend>
            {levels.map((i) => (
              <label key={i} onMouseEnter={() => preview(i)}>
                <input
                  type="radio"
                  name="score"
                  value={i}
                  checked={score === i}
                  onChange={() => rate(i)}
                  required
                  aria-label={i + t(" yıldız", " stars")}
                />
                <Star
                  size={27}
                  aria-hidden
                  fill={i <= (hover || score) ? "#f5a618" : "none"}
                  color={i <= (hover || score) ? "#da8700" : "#8492a8"}
                />
              </label>
            ))}
          </fieldset>
          <label>
            {t("Adınız (isteğe bağlı)", "Name (optional)")}
            <input name="nickname" maxLength={50} />
          </label>
          <label>
            {t("Yorumunuz", "Your review")}
            <textarea
              name="comment"
              required
              maxLength={1500}
              rows={4}
              placeholder={t(
                "Ürünle ilgili deneyiminizi paylaşın.",
                "Share your experience with this product.",
              )}
            />
          </label>
          <small>
            {t(
              "Yorumlar yalnızca bu tarayıcıda saklanır ve görüntülenir.",
              "Reviews are stored and visible only in this browser.",
            )}
          </small>
          <button className="btn" type="submit">
            {t("Yorumu kaydet", "Save review")}
          </button>
          <div role="status">{notice}</div>
        </form>
      </div>
    </section>
  );
}
