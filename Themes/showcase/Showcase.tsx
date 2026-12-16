import { offline, asset, pageLink } from "../paths";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe2,
  Heart,
  LayoutGrid,
  Monitor,
  Search,
  SearchX,
  Smartphone,
  X,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import { directory, type ThemeId } from "../themes/registry";
import "./showcase.css";

type Theme = (typeof directory)[number];
type Scores = {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  lcp: number;
  cls: number;
};
type Metrics = Partial<Record<ThemeId, Scores>>;
type Translate = (tr: string, en: string) => string;
type Display = {
  t: Translate;
  mobile: boolean;
  setMobile: (mobile: boolean) => void;
};
type Item = Display & {
  theme: Theme;
  saved: boolean;
  toggle: () => void;
  en: boolean;
};
const storageKey = "esniva:showcase:v1";
const version = "1.0.0-alpha.1";
function normal(text: string) {
  return text
    .toLowerCase()
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .trim();
}
function titleOf(theme: Theme) {
  return theme.name
    .toLowerCase()
    .replace(/(^| )\p{L}/gu, (x) => x.toUpperCase());
}
function Devices({ mobile, setMobile, t }: Display) {
  return (
    <div
      className="sc-devices"
      role="group"
      aria-label={t("Önizleme cihazı", "Preview device")}
    >
      <button
        type="button"
        aria-pressed={!mobile}
        onClick={() => setMobile(false)}
        aria-label={t("Masaüstü", "Desktop")}
      >
        <Monitor aria-hidden size={18} />
        <span>{t("Masaüstü", "Desktop")}</span>
      </button>
      <button
        type="button"
        aria-pressed={mobile}
        onClick={() => setMobile(true)}
        aria-label={t("Mobil", "Mobile")}
      >
        <Smartphone aria-hidden size={17} />
        <span>{t("Mobil", "Mobile")}</span>
      </button>
    </div>
  );
}
function Palette({ theme }: { theme: Theme }) {
  return (
    <span className="sc-palette" aria-hidden>
      {[theme.brand, theme.accent, theme.canvas].map((color) => (
        <span key={color} style={{ backgroundColor: color }} />
      ))}
    </span>
  );
}
function SaveTheme({
  theme,
  t,
  saved,
  toggle,
}: Pick<Item, "theme" | "t" | "saved" | "toggle">) {
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={toggle}
      className="sc-heart"
      aria-label={titleOf(theme) + " · " + t("Favori", "Favourite")}
      title={
        saved
          ? t("Favorilerden çıkar", "Remove from favourites")
          : t("Favorilere ekle", "Save to favourites")
      }
    >
      <Heart aria-hidden size={19} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
function DemoLink({ theme, t, en }: Pick<Item, "theme" | "t" | "en">) {
  return (
    <a
      className="sc-demo"
      href={pageLink("/" + theme.id + "/" + (en ? "?lang=en" : ""))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        titleOf(theme) +
        " · " +
        t("Canlı demo, yeni sekmede", "Live demo, in a new tab")
      }
    >
      {t("Canlı demo", "Live demo")}
      <ArrowUpRight aria-hidden size={17} />
    </a>
  );
}
function Preview({
  theme,
  mobile,
  t,
  priority = false,
}: {
  theme: Theme;
  mobile: boolean;
  t: Translate;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState("");
  const src =
    "/previews/" +
    theme.id +
    "/" +
    (mobile ? "mobile" : "desktop") +
    "-home.jpg";
  const style = {
    "--sc-tint": theme.accent,
    "--sc-paper": theme.canvas,
  } as CSSProperties;
  return (
    <span
      data-device={mobile ? "phone" : "desktop"}
      style={style}
      className="sc-stage"
    >
      {failed === src ? (
        <span className="sc-fallback">
          {titleOf(theme)} · {t("Önizleme hazırlanıyor", "Preview pending")}
        </span>
      ) : (
        <img
          key={src}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(src)}
          src={asset(src)}
          width={mobile ? 390 : 1440}
          height={mobile ? 844 : 960}
          alt={
            titleOf(theme) +
            " · " +
            (mobile
              ? t("Mobil görünüm", "Mobile preview")
              : t("Masaüstü görünümü", "Desktop preview"))
          }
        />
      )}
    </span>
  );
}
function Card({
  onOpen,
  priority,
  ...item
}: Item & { onOpen: () => void; priority: boolean }) {
  const { theme, t, mobile } = item;
  return (
    <article className="sc-card">
      <button
        type="button"
        className="sc-cover"
        aria-haspopup="dialog"
        onClick={onOpen}
      >
        <Preview theme={theme} t={t} mobile={mobile} priority={priority} />
        <span className="sc-peek">{t("Temayı incele", "View details")}</span>
      </button>
      <div className="sc-caption">
        <div className="sc-label">
          <h2>{titleOf(theme)}</h2>
          <Palette theme={theme} />
          <p>{t(theme.tr, theme.en)}</p>
        </div>
        <SaveTheme {...item} />
        <DemoLink {...item} />
      </div>
    </article>
  );
}
function Results({
  scores,
  t,
  en,
}: {
  scores?: Scores;
  t: Translate;
  en: boolean;
}) {
  const format = new Intl.NumberFormat(en ? "en-US" : "tr-TR", {
    maximumFractionDigits: 4,
  });
  const checks: [string, number, string?][] = scores
    ? [
        [t("Performans", "Performance"), scores.performance],
        [t("Erişilebilirlik", "Accessibility"), scores.accessibility],
        [t("En iyi uygulamalar", "Best practices"), scores.bestPractices],
        ["SEO", scores.seo],
        ["LCP", scores.lcp, t(" sn", " s")],
        ["CLS", scores.cls],
      ]
    : [];
  return (
    <section className="sc-lab">
      <h3>{t("Mobil Lighthouse ölçümü", "Mobile Lighthouse report")}</h3>
      {scores && checks.every(([, value]) => Number.isFinite(value)) ? (
        <dl>
          {checks.map(([key, value, suffix]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>
                {format.format(value)}
                {suffix}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p>{t("Doğrulanmış ölçüm henüz yok.", "No verified results yet.")}</p>
      )}
    </section>
  );
}
function Details({
  item,
  onClose,
  scores,
}: {
  item: Item;
  onClose: () => void;
  scores?: Scores;
}) {
  const { theme, t, en } = item;
  const dialog = useRef<HTMLDialogElement>(null);
  const [mobile, setMobile] = useState(item.mobile);
  useEffect(() => {
    const node = dialog.current;
    if (node && !node.open) node.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="sc-dialog"
      aria-labelledby="sc-name"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div className="sc-sheet">
        <div className="sc-bar">
          <Devices t={t} mobile={mobile} setMobile={setMobile} />
          <button
            type="button"
            className="sc-close"
            aria-label={t("Kapat", "Close")}
            onClick={() => dialog.current?.close()}
          >
            <X size={21} aria-hidden />
          </button>
        </div>
        <div className="sc-body">
          <Preview theme={theme} t={t} mobile={mobile} priority />
          <div className="sc-details">
            <div className="sc-label">
              <h2 id="sc-name">{titleOf(theme)}</h2>
              <Palette theme={theme} />
              <p>
                {t(theme.tr, theme.en)} · v{version}
              </p>
            </div>
            <ul>
              {t(theme.f, theme.fe)
                .split(" · ")
                .map((feature) => (
                  <li key={feature}>
                    <Check aria-hidden size={17} />
                    {feature}
                  </li>
                ))}
            </ul>
            <Results scores={scores} t={t} en={en} />
            <div className="sc-cta">
              <DemoLink {...item} />
              <SaveTheme {...item} />
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default function Showcase() {
  const [en, setEn] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [saved, setSaved] = useState<ThemeId[]>([]);
  const [onlySaved, filterSaved] = useState(false);
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("");
  const [active, setActive] = useState<Theme>();
  const [scores, setScores] = useState<Metrics>(offline?.metrics ?? {});
  const t: Translate = (tr, us) => (en ? us : tr);
  useEffect(() => {
    try {
      const previous = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(previous))
        setSaved(
          directory.map((x) => x.id).filter((id) => previous.includes(id)),
        );
    } catch {
      /* Saving remains available for this session without local storage. */
    }
    if (offline) return;
    const controller = new AbortController();
    fetch("/metrics.json", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : {}))
      .then((data) => {
        if (data && typeof data === "object") setScores(data);
      })
      .catch(() => {
        /* A missing audit must never be represented by a score. */
      });
    return () => controller.abort();
  }, []);
  function toggle(id: ThemeId) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Session only */
    }
  }
  function reset() {
    filterSaved(false);
    setSearch("");
    setSector("");
  }
  const query = normal(search);
  const visible = directory.filter(
    (theme) =>
      (!onlySaved || saved.includes(theme.id)) &&
      (!sector || sector === theme.id) &&
      normal(
        [theme.name, theme.tr, theme.en, theme.f, theme.fe].join(" "),
      ).includes(query),
  );
  const device = { mobile, setMobile, t };
  const item = (theme: Theme) => ({
    ...device,
    theme,
    en,
    saved: saved.includes(theme.id),
    toggle: () => toggle(theme.id),
  });
  return (
    <div className="sc" lang={t("tr", "en")}>
      <a className="sc-skip" href="#collection">
        {t("Koleksiyona geç", "Skip to collection")}
      </a>
      <title>{t("Tema koleksiyonu", "Theme collection") + " · Esniva"}</title>
      <meta
        name="description"
        content={t(
          "Esniva mağaza temaları ve canlı demolar",
          "Esniva storefront themes and live demos",
        )}
      />
      <header className="sc-mast">
        <div className="sc-shell">
          <a href={pageLink("/")} className="sc-wordmark">
            <img src={asset("/esniva.svg")} alt="" width="34" height="34" />
            Esniva
          </a>
          <button
            className="sc-saved"
            type="button"
            aria-label={
              t("Favorilerim", "Favourites") + " (" + saved.length + ")"
            }
            aria-pressed={onlySaved}
            onClick={() => filterSaved(!onlySaved)}
          >
            <Heart
              aria-hidden
              size={19}
              fill={onlySaved ? "currentColor" : "none"}
            />
            <span>{t("Favorilerim", "Favourites")}</span>
            {saved.length > 0 && <b>{saved.length}</b>}
          </button>
          <span className="sc-divider" aria-hidden />
          <label className="sc-language">
            <Globe2 size={18} aria-hidden />
            <select
              value={en ? "en" : "tr"}
              aria-label={t("Dil", "Language")}
              onChange={(e) => setEn(e.target.value === "en")}
            >
              <option value="tr" lang="tr">
                TR
              </option>
              <option value="en" lang="en">
                EN
              </option>
            </select>
            <ChevronDown size={15} aria-hidden />
          </label>
        </div>
      </header>
      <main className="sc-shell" id="collection">
        <h1>
          {onlySaved
            ? t("Favorilerim", "Favourites")
            : t("Tema koleksiyonu", "Theme collection")}
          <sup aria-live="polite">{visible.length}</sup>
        </h1>
        <div className="sc-tools">
          <label className="sc-search">
            <Search aria-hidden size={19} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label={t("Tema ara", "Search themes")}
              placeholder={t("Tema ara", "Search themes")}
            />
          </label>
          <label className="sc-filter">
            <LayoutGrid size={17} aria-hidden />
            <select
              aria-label={t("Sektör", "Industry")}
              value={sector}
              onChange={(e) => setSector(e.target.value)}
            >
              <option value="">{t("Tüm sektörler", "All industries")}</option>
              {directory.map((theme) => (
                <option key={theme.id} value={theme.id}>
                  {t(theme.tr, theme.en)}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden />
          </label>
          <Devices {...device} />
        </div>
        {visible.length ? (
          <div className="sc-grid">
            {visible.map((theme, index) => (
              <Card
                key={theme.id}
                {...item(theme)}
                onOpen={() => setActive(theme)}
                priority={index < 2}
              />
            ))}
          </div>
        ) : (
          <div className="sc-empty">
            {onlySaved && !saved.length ? (
              <Heart aria-hidden size={32} />
            ) : (
              <SearchX aria-hidden size={32} />
            )}
            <h2>
              {onlySaved && !saved.length
                ? t("Henüz favori temanız yok", "No favourite themes yet")
                : t("Eşleşen tema bulunamadı", "No matching themes")}
            </h2>
            <button type="button" onClick={reset}>
              {t("Tüm temaları göster", "Show all themes")}
            </button>
          </div>
        )}
      </main>
      <footer className="sc-shell sc-foot">
        <span>Esniva Technologies</span>
        <span>v{version}</span>
      </footer>
      {active && (
        <Details
          item={item(active)}
          onClose={() => setActive(undefined)}
          scores={scores[active.id]}
        />
      )}
    </div>
  );
}
