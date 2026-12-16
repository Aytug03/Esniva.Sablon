import {
  useState,
  useEffect,
  useRef,
  Component,
  type ReactNode,
  type FormEvent,
} from "react";
import {
  Search,
  UserRound,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Plus,
  Minus,
  LayoutGrid,
  Rows2,
  Expand,
} from "lucide-react";
import {
  seed,
  products,
  tenant,
  variants,
  collections,
  price,
  money,
  submit,
  quote,
  type Product,
  type State,
  type Cart,
} from "./demo";
const url = (g: number) => "#katalog?g=" + g;
const detail = (p: Product) => "#urun/" + p.slug;
const pic = (p: Product) => "p" + p.img + ".webp";
const pr = (id: string) => products.find((p) => p.id === id)!;
const lower = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ı", "i");
const slides = [
  ["İnce bir", "dokunuş.", "model.webp"],
  ["Işığın", "izinde.", "c1.webp"],
  ["Zincirin", "ritmi.", "c2.webp"],
];
function data(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<
    string,
    string
  >;
}
export class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p>
        Görünüm yüklenemedi.{" "}
        <button
          onClick={() => {
            localStorage.removeItem(tenant.key);
            location.reload();
          }}
        >
          Yerel demoyu sıfırla
        </button>
      </p>
    ) : (
      this.props.children
    );
  }
}
function Logo() {
  return (
    <a className="logo" href="#ana">
      3T<small>TURAN TAKI TOKA</small>
    </a>
  );
}
function Link({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="cta" href={href}>
      {children}
      <ArrowRight size={18} />
    </a>
  );
}
export default function App() {
  const [closeUp, crop] = useState(false);
  const [s, set] = useState(seed),
    [route, routeTo] = useState("ana"),
    [modal, open] = useState(""),
    [slide, show] = useState(0),
    [index, select] = useState(0),
    [qty, count] = useState(1),
    [term, search] = useState(""),
    [notice, say] = useState(""),
    [ready, readySet] = useState(false),
    [list, toggleList] = useState(false),
    [limit, more] = useState(12),
    [sku, choose] = useState(variants[0].id),
    [zoom, magnify] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const patch = (x: Partial<State>) => set((prev) => ({ ...prev, ...x }));
  const [path, query] = route.split("?"),
    params = new URLSearchParams(query),
    get = (key: string) => params.get(key) || "";
  const p = products.find((x) => path === "urun/" + x.slug) ?? products[0],
    step = s.business ? s.pack : 1;
  useEffect(() => {
    try {
      const saved = localStorage.getItem(tenant.key);
      if (saved) {
        const a = JSON.parse(saved);
        quote(a);
        set(a);
        show(a.hero);
      }
    } catch {
      say("Kayıt açılamadı, örnek veriler kullanılıyor.");
    }
    function sync() {
      const r = location.hash.slice(1) || "ana";
      crop(false);
      routeTo(r);
      open("");
      select(0);
      more(12);
      search("");
      magnify(false);
      window.scrollTo(0, 0);
    }
    sync();
    readySet(true);
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(tenant.key, JSON.stringify(s));
      } catch {
        say("Bu oturum kaydedilemiyor.");
      }
  }, [ready, s]);
  useEffect(() => {
    count(step);
    if (path.startsWith("urun/"))
      set((a) => ({
        ...a,
        seen: [p.id, ...a.seen.filter((x) => x !== p.id)].slice(0, 5),
      }));
  }, [path, p, step]);
  useEffect(() => {
    if (modal) dialog.current?.showModal();
    else dialog.current?.close();
    document.body.style.overflow = modal ? "hidden" : "";
    if (dialog.current) dialog.current.scrollTop = 0;
  }, [modal]);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => say(""), 3100);
      return () => clearTimeout(t);
    }
  }, [notice]);
  const group = get("g"),
    title = group
      ? s.groups[Number(group)]
      : get("c")
        ? collections[Number(get("c"))]
        : get("q")
          ? "Arama sonuçları"
          : get("y")
            ? "Yeni gelenler"
            : "Koleksiyon";
  useEffect(() => {
    document.title =
      (path === "katalog"
        ? title
        : path.startsWith("urun/")
          ? p.name
          : path === "ana"
            ? "Turan Takı Toka"
            : path) + " | 3T Demo";
  }, [path, title, p]);
  const basket = quote(s),
    active = variants.find((v) => v.id === sku)!,
    owner = s.business
      ? s.approved
        ? s.company
        : s.dealers[0]
      : s.customers[0];
  function add(cart: Cart) {
    const next = { ...s.cart };
    for (const [id, n] of Object.entries(cart)) {
      next[id] = (next[id] || 0) + n;
    }
    try {
      const q = quote(s, next);
      if (q.lines.some((l) => l.n > s.stock[l.v.id]))
        return say("İstenen miktar stokta yok.");
      patch({ cart: next });
      open("Sepetim");
    } catch {
      say("SKU ve adedi kontrol edin.");
    }
  }
  function favorite(x: Product) {
    const on = s.fav.includes(x.id);
    return (
      <button
        className="fav"
        aria-label={x.name + " favori"}
        aria-pressed={on}
        onClick={() =>
          patch({
            fav: on ? s.fav.filter((i) => i !== x.id) : [...s.fav, x.id],
          })
        }
      >
        <Heart size={19} fill={on ? "currentColor" : "none"} />
      </button>
    );
  }
  function cards(items: Product[], rows = false) {
    return items.length ? (
      <div className={"grid " + (rows ? "rows" : "")}>
        {items.map((x) => {
          const v = variants.find((a) => a.p === x)!;
          return (
            <article key={x.id}>
              <div className="photo">
                <a href={detail(x)}>
                  <img loading="lazy" src={pic(x)} alt={x.name} />
                </a>
                {products.indexOf(x) < 12 && <small>YENİ</small>}
                {favorite(x)}
                <button
                  className="quick"
                  onClick={() => {
                    choose(v.id);
                    open("Hızlı inceleme");
                  }}
                >
                  Hızlı inceleme
                </button>
              </div>
              <div className="desc">
                <a href={detail(x)}>{x.name}</a>
                <p>
                  {money(price(s, v.id, step))} {s.business ? " / adet" : ""}
                </p>
                <small>
                  {x.color} · 2 ölçü · {s.stock[v.id] ? "Stokta" : "Tükendi"}
                </small>
                <button
                  disabled={!s.stock[v.id]}
                  aria-label={x.name + " sepete ekle"}
                  onClick={() => add({ [v.id]: step })}
                >
                  <Plus size={18} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    ) : (
      <p>
        Ürün bulunamadı. <a href="#katalog">Tümünü gör →</a>
      </p>
    );
  }
  function section(label: string, items: Product[], href = "#katalog") {
    return (
      <section>
        <div className="line">
          <h2>{label}</h2>
          <a href={href}>
            Tümünü gör <ArrowRight size={17} />
          </a>
        </div>
        {cards(items)}
      </section>
    );
  }
  const nav = (
    <>
      <a href="#katalog?y=1">Yeni Gelenler</a>
      <button onClick={() => open("Kategoriler")}>
        Takı <span>⌄</span>
      </button>
      <a href={url(4)}>Saç Aksesuarları</a>
      <a href="#koleksiyonlar">Koleksiyonlar</a>
      <a className="wine" href="#bayi">
        Toptan Satış
      </a>
    </>
  );
  const home = path === "ana" && (
    <>
      <div className="hero">
        <div className="intro">
          <small className="kicker">YENİ SEZON &nbsp; / &nbsp; 2027</small>
          <h1>
            {slides[slide][0]}
            <br />
            <em>{slides[slide][1]}</em>
          </h1>
          <p>
            Gündelik stilinize eşlik eden takılar ve saç aksesuarlarıyla kendi
            imzanızı yaratın.
          </p>
          <Link href={slide ? url(slide) : "#katalog"}>Koleksiyonu keşfet</Link>
          <a className="under" href="#bayi">
            Toptan alışveriş
          </a>
          <div className="slides">
            <button aria-label="Önceki" onClick={() => show((slide + 2) % 3)}>
              <ArrowLeft />
            </button>{" "}
            0{slide + 1}
            <i>
              <b style={{ width: ((slide + 1) * 100) / 3 + "%" }} />
            </i>
            03{" "}
            <button aria-label="Sonraki" onClick={() => show((slide + 1) % 3)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="cover">
          <img
            fetchPriority="high"
            srcSet={
              slide === 0 ? "model-md.avif 680w, model.webp 1200w" : undefined
            }
            sizes="(max-width:720px) 100vw,54vw"
            src={slides[slide][2]}
            alt={
              [
                "Halka küpe ve saten gömlek",
                "Altın tonlu kolye",
                "Zincir bileklik",
              ][slide]
            }
          />
          <a href={detail(products[slide])}>
            <img src={pic(products[slide])} alt="" />
            <span>
              <small>GÖRÜNÜMÜ KEŞFET</small>
              {products[slide].name}
            </span>
            <ChevronRight size={17} />
          </a>
        </div>
      </div>
      <section>
        <div className="line">
          <h2>Kategorileri keşfet</h2>
          <button onClick={() => open("Kategoriler")}>
            Tüm kategoriler <ArrowRight size={17} />
          </button>
        </div>
        <div className="cats">
          {[0, 1, 2, 3, 4, 5].map((g, i) => (
            <a key={g} href={url(g)}>
              <img src={"p" + [13, 8, 15, 2, 23, 20][i] + ".webp"} alt="" />
              {s.groups[g]}
            </a>
          ))}
        </div>
      </section>
      {section("Yeni gelenler", products.slice(0, 4), "#katalog?y=1")}
      <div className="editor">
        <img loading="lazy" src="c1.webp" alt="Damla kolye" />
        <div>
          <small>EDİTÖRÜN SEÇİMİ</small>
          <h2>Gün Işığı</h2>
          <p>Sıcak tonları ve zarif zincirleri bir araya getirin.</p>
          <Link href="#koleksiyonlar">Seçkileri incele</Link>
        </div>
      </div>
      {section("Çok satanlar · örnek seçki", products.slice(10, 14))}
      <section>
        <h2>Birlikte kullanın</h2>
        {cards([products[0], products[1], products[2], products[3]])}
        <button
          className="cta"
          onClick={() =>
            add(
              Object.fromEntries(
                products.slice(0, 4).map((x) => [x.id + "-A", step]),
              ),
            )
          }
        >
          Kombini sepete ekle
        </button>
      </section>
      <div className="editor dark">
        <div>
          <small>3T / TİCARİ HESAP</small>
          <h2>Mağazanız için</h2>
          <p>Bayi kataloğunu, paket fiyatlarını ve toplu siparişi deneyin.</p>
          <Link href="#bayi">Toptan alışveriş</Link>
        </div>
        <img loading="lazy" src="c2.webp" alt="Bileklik detayı" />
      </div>
      <section>
        <h2>Turan Takı Toka</h2>
        <p>
          Bir toka, bir çift halka, ince bir zincir. 3T seçkisi günlük
          kombinlerinizi küçük dokunuşlarla kişiselleştirmek için hazırlandı.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            patch({ newsletter: true });
            say("Demo tercih kaydedildi. E-posta gönderilmez.");
          }}
        >
          <h3>Yeni koleksiyonlardan haberdar olun</h3>
          <input
            type="email"
            required
            placeholder="Örnek e-posta"
            aria-label="Örnek e-posta"
          />
          <label>
            <input type="checkbox" required /> Tanıtım iletilerine izin
            veriyorum (demo)
          </label>
          <button className="cta">Abone ol</button>
        </form>
      </section>
    </>
  );
  function filter(k: string, val: string) {
    if (val) params.set(k, val);
    else params.delete(k);
    location.hash = "katalog?" + params;
  }
  const results = products.filter((x) => {
    const id = x.id + "-A",
      a = price(s, id, step) / 100;
    return (
      (!group || x.g === +group) &&
      (!get("c") || x.collection === +get("c")) &&
      (!get("y") || products.indexOf(x) < 12) &&
      lower(x.name + " " + x.id + " " + s.groups[x.g]).includes(
        lower(get("q")),
      ) &&
      (!get("renk") || get("renk") === x.color) &&
      (!get("malzeme") || get("malzeme") === x.material) &&
      (!get("stok") || s.stock[id]) &&
      a >= +get("min") &&
      (!get("max") || a <= +get("max"))
    );
  });
  if (get("sort"))
    results.sort(
      (a, b) =>
        (price(s, a.id + "-A", step) - price(s, b.id + "-A", step)) *
        (get("sort") === "asc" ? 1 : -1),
    );
  const filters = (
    <div className="filters">
      {[
        ["g", "Kategori", ...s.groups],
        ["renk", "Renk", "Altın", "Gümüş", "İnci beyazı"],
        ["malzeme", "Materyal", "Pirinç", "Cam inci"],
        ["stok", "Stok", "Stokta"],
        ["sort", "Sıralama", "Artan fiyat", "Azalan fiyat"],
      ].map(([key, label, ...opts]) => (
        <select
          key={key}
          aria-label={label}
          value={get(key)}
          onChange={(e) => filter(key, e.target.value)}
        >
          <option value="">{label}</option>
          {opts.map((o, i) => (
            <option
              key={i}
              value={key === "g" ? i : key === "sort" ? ["asc", "desc"][i] : o}
            >
              {o}
            </option>
          ))}
        </select>
      ))}
      <form
        key={query}
        onSubmit={(e) => {
          const d = data(e);
          params.set("min", d.min);
          filter("max", d.max);
        }}
      >
        {["min", "max"].map((k) => (
          <input
            key={k}
            type="number"
            step=".01"
            min="0"
            name={k}
            aria-label={k}
            defaultValue={get(k)}
            placeholder={k + " ₺"}
          />
        ))}
        <button>Uygula</button>
      </form>
      <a href="#katalog">Temizle</a>
    </div>
  );
  function product(x: Product, quick = false) {
    const v = quick ? active : variants.filter((a) => a.p === x)[index],
      n = quick ? step : qty;
    return (
      <div className="product">
        <div>
          <button
            className="gallery"
            aria-label="Görseli büyüt"
            onClick={() => {
              magnify(closeUp);
              open("Galeri");
            }}
          >
            <img className={closeUp ? "crop" : ""} alt={x.name} src={pic(x)} />
            <Expand />
          </button>
          <button
            className="size"
            aria-pressed={!closeUp}
            onClick={() => crop(false)}
          >
            Ürün
          </button>
          <button
            className="size"
            aria-pressed={closeUp}
            onClick={() => crop(true)}
          >
            Yakın plan
          </button>
          {x.video && <video controls src={x.video} />}
        </div>
        <div>
          <small>
            {s.groups[x.g]} / {v.id}
          </small>
          <h2>{x.name}</h2>
          {favorite(x)}
          <h3>{money(price(s, v.id, n))} / adet</h3>
          <p>{x.description}</p>
          <p>
            {x.material} · {x.color} tonu · Stok {s.stock[v.id]}
          </p>
          {variants
            .filter((a) => a.p === x)
            .map((a, i) => (
              <button
                key={a.id}
                className="size"
                aria-pressed={a === v}
                onClick={() => (quick ? choose(a.id) : select(i))}
              >
                {a.size}
              </button>
            ))}
          <div className="buy">
            {!quick && (
              <input
                aria-label="Adet"
                type="number"
                min={step}
                step={step}
                value={n || ""}
                onChange={(e) => count(+e.target.value)}
              />
            )}
            <button
              className="cta"
              disabled={!n || n % step !== 0 || n > s.stock[v.id]}
              onClick={() => add({ [v.id]: n })}
            >
              Sepete ekle · {money(n * price(s, v.id, n))}
            </button>
          </div>
          {quick ? (
            <a href={detail(x)}>Ürünü incele →</a>
          ) : (
            <>
              <details>
                <summary>Bakım önerileri</summary>Parfüm ve sudan uzak tutun.
                Kuru bir bezle silin.
              </details>
              <details>
                <summary>Teslimat ve iade</summary>Demo kapsamında gönderim
                yapılmaz. Koşullar firma onayı bekliyor.
              </details>
            </>
          )}
        </div>
      </div>
    );
  }

  function change(id: string, n: number) {
    const cart = { ...s.cart };
    if (n > 0) cart[id] = n;
    else delete cart[id];
    patch({ cart });
  }
  function finish(note: string, offer = false) {
    try {
      const next = submit(s, note, offer);
      set(next);
      location.hash = "siparis/" + next.orders[0].id;
    } catch {
      say("Sepeti kontrol edin");
    }
  }
  const cart = (
    <>
      {basket.lines.map(({ v, n, unit }) => (
        <div className="item" key={v.id}>
          <img src={pic(v.p)} alt="" />
          <div>
            <a href={detail(v.p)}>{v.p.name}</a>
            <p>
              {v.id} · {v.size} · {money(unit)}
            </p>
            <button aria-label="Azalt" onClick={() => change(v.id, n - step)}>
              <Minus size={16} />
            </button>{" "}
            {n}{" "}
            <button
              aria-label="Artır"
              disabled={n + step > s.stock[v.id]}
              onClick={() => change(v.id, n + step)}
            >
              <Plus size={16} />
            </button>{" "}
            <button onClick={() => change(v.id, 0)}>Kaldır</button>
          </div>
          <strong>{money(n * unit)}</strong>
        </div>
      ))}
      {s.business ? (
        <p>
          En az {money(s.min)} · Paket {s.pack} adet
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            const valid = data(e).code === "DEMO10";
            patch({ coupon: valid });
            say(valid ? "Demo indirimi uygulandı" : "Geçersiz kod");
          }}
        >
          <input
            name="code"
            aria-label="Kampanya kodu"
            placeholder="Örnek kod DEMO10"
          />
          <button>{s.coupon ? "%10 uygulandı" : "Uygula"}</button>
        </form>
      )}
      <h3>Toplam {money(basket.total)}</h3>
      {basket.error ? (
        <p role="alert">
          {basket.error} · <a href="#katalog">Ürünlere git</a>
        </p>
      ) : (
        <>
          {path !== "odeme" && <Link href="#odeme">Siparişi kontrol et</Link>}
          {s.business && (
            <button onClick={() => finish("Fiyat talebi", true)}>
              Teklif talebi oluştur
            </button>
          )}
        </>
      )}
    </>
  );
  const checkout = (
    <>
      <h1>Demo ödeme</h1>
      {cart}
      {!basket.error && (
        <form
          onSubmit={(e) => {
            const d = data(e);
            finish(
              [d.role, d.shipping, d.bill, d.billing, d.method].join(" · "),
            );
          }}
        >
          <p>
            Yalnızca kurgusal bilgiler girin. Kart bilgisi alınmaz, tahsilat ve
            gönderim yapılmaz.
          </p>
          <label>
            Hesap
            <select name="role">
              <option>{owner}</option>
              {!s.business && <option>Demo misafir</option>}
            </select>
          </label>
          <label>
            Teslimat adresi
            <input
              required
              name="shipping"
              defaultValue={s.address}
              maxLength={120}
            />
          </label>
          <label>
            Fatura türü
            <select
              name="bill"
              defaultValue={s.business ? "Kurumsal" : "Bireysel"}
            >
              <option>Bireysel</option>
              <option>Kurumsal</option>
            </select>
          </label>
          <label>
            Fatura adresi
            <input
              required
              name="billing"
              defaultValue="Teslimat adresiyle aynı"
            />
          </label>
          <label>
            Kargo
            <select name="method">
              <option>Standart (test)</option>
              <option>Mağazadan teslim (test)</option>
            </select>
          </label>
          <label>
            Ödeme
            <select>
              <option>Simülasyon · ödeme alınmaz</option>
            </select>
          </label>
          <label>
            <input type="checkbox" required /> Demo sipariş özetini kontrol
            ettim
          </label>
          <button className="cta">Demo siparişi oluştur</button>
        </form>
      )}
    </>
  );
  function switchMode() {
    if (
      basket.lines.length &&
      !confirm("Hesap değişince demo sepeti temizlenecek. Devam edilsin mi?")
    )
      return;
    patch({ business: !s.business, cart: {}, coupon: false });
    location.hash = s.business ? "ana" : "bayi";
  }
  const selector = (
    <label>
      Ürün ve varyant
      <select value={sku} onChange={(e) => choose(e.target.value)}>
        {variants.map((v) => (
          <option key={v.id} value={v.id}>
            {v.id} · {v.p.name} · {v.size}
          </option>
        ))}
      </select>
    </label>
  );
  const wholesale = path === "bayi" && (
    <>
      <h1>Toptan satış</h1>
      <p>
        Örnek fiyatlar ve işletmeler yalnızca sunum içindir. Kimlik doğrulama
        yapılmaz.
      </p>
      <button className="cta" onClick={switchMode}>
        {s.business ? "Perakendeye dön" : "Demo bayi hesabına geç"}
      </button>
      {s.business && (
        <>
          <h2>{owner}</h2>
          <Link href="#katalog">Bayi kataloğu</Link>
          {selector}
          <div className="tiers">
            {s.tiers.map(([q]) => (
              <div key={q}>
                {q}+ adet<h3>{money(price(s, sku, q))}</h3>
              </div>
            ))}
          </div>
          <p>
            Paket {s.pack} adet · Alt sınır {money(s.min)} · Stok {s.stock[sku]}
          </p>
          <button className="cta" onClick={() => add({ [sku]: step })}>
            Bir paket ekle
          </button>
          <h2>Toplu sipariş</h2>
          <form
            onSubmit={(e) => {
              const batch: Cart = {};
              for (const row of data(e)
                .batch.trim()
                .toUpperCase()
                .split(/\n/)) {
                const [id, n, ...rest] = row.trim().split(/\s+/);
                if (
                  rest.length ||
                  !variants.some((v) => v.id === id) ||
                  !Number.isInteger(+n) ||
                  +n < step ||
                  +n % step
                )
                  return say("SKU veya paket adedi hatalı");
                batch[id] = (batch[id] || 0) + +n;
              }
              add(batch);
            }}
          >
            <label>
              Her satıra SKU ve adet girin
              <textarea
                name="batch"
                required
                defaultValue={"3T-001-A " + step * 5 + "\n3T-002-A " + step}
              />
            </label>
            <button className="cta">Toplu sepete ekle</button>
          </form>
          <a href="#hesap">Sipariş geçmişi →</a>
        </>
      )}
      <h2>Bayi başvurusu</h2>
      {s.company ? (
        <p>
          {s.company} · {s.approved ? "Demo onaylı" : "Onay bekliyor"}
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            const d = data(e);
            patch({ company: d.company.trim() });
          }}
        >
          <label>
            Örnek firma unvanı
            <input required pattern=".*\S.*" name="company" maxLength={50} />
          </label>
          {tenant.tax && (
            <label>
              Örnek vergi dairesi
              <input name="tax" />
            </label>
          )}
          <button className="cta">Yerel başvuru oluştur</button>
        </form>
      )}
    </>
  );
  function orders(admin = false) {
    return s.orders
      .filter((o) => admin || o.owner === owner)
      .map((o) => (
        <details key={o.id} open={path === "siparis/" + o.id}>
          <summary>
            {o.id} · {o.owner} · {money(o.total)} · {o.status}
          </summary>
          <p>{o.note}</p>
          {Object.entries(o.cart).map(([id, n]) => (
            <p key={id}>
              {id} × {n}
            </p>
          ))}
          {admin ? (
            <select
              aria-label="Durum"
              value={o.status}
              onChange={(e) =>
                patch({
                  orders: s.orders.map((a) =>
                    a === o ? { ...a, status: e.target.value } : a,
                  ),
                })
              }
            >
              {[
                "Örnek kayıt",
                "Teklif taslağı",
                "Ödeme bekliyor",
                "İnceleniyor",
                "İade talebi",
              ].map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          ) : (
            <>
              <button onClick={() => add(o.cart)}>Tekrar sipariş</button>
              <button
                onClick={() =>
                  patch({
                    orders: s.orders.map((a) =>
                      a === o ? { ...a, status: "İade talebi" } : a,
                    ),
                  })
                }
              >
                Demo iade talebi
              </button>
            </>
          )}
        </details>
      ));
  }
  const account = (path === "hesap" || path.startsWith("siparis/")) && (
    <>
      <h1>
        {path === "hesap" ? "Hesabım" : "Demo kaydı " + path.split("/")[1]}
      </h1>
      <p>
        {owner} · Test profili · Kimlik ve güvenlik ayarları Esniva.Identity
        bağlantısını bekliyor.
      </p>
      <a href="#favoriler">Favorilerim</a>　<a href="#bayi">Bayi işlemleri</a>　
      <a href="#yonetim">Demo yönetimi</a>
      {path === "hesap" && (
        <form
          onSubmit={(e) => {
            const d = data(e);
            patch({
              profile: d.profile,
              address: d.address,
              newsletter: !!d.news,
            });
            say("Yerel tercihler kaydedildi");
          }}
        >
          <label>
            Örnek ad
            <input name="profile" defaultValue={s.profile} />
          </label>
          <label>
            Örnek adres
            <input name="address" defaultValue={s.address} />
          </label>
          <label>
            <input name="news" type="checkbox" defaultChecked={s.newsletter} />{" "}
            Bülten bildirimleri
          </label>
          <button className="cta">Kaydet</button>
        </form>
      )}
      <h2>Sipariş takibi</h2>
      {orders()}
    </>
  );
  const management = path === "yonetim" && (
    <>
      <h1>Demo yönetimi</h1>
      <p>
        Yalnızca bu tarayıcıdaki sentetik kayıtlar. Esniva yönetim paneli
        bağlantısı bekleniyor.
      </p>
      <div className="tiers">
        {[
          products.length + " ürün",
          variants.length + " varyant",
          s.orders.length + " kayıt",
          s.customers.length + " müşteri",
          s.dealers.length + " bayi",
        ].map((t) => (
          <strong key={t}>{t}</strong>
        ))}
      </div>
      <details>
        <summary>Stok, fiyat ve kategori</summary>
        {selector}
        <form
          key={sku}
          onSubmit={(e) => {
            const d = data(e);
            patch({
              stock: { ...s.stock, [sku]: +d.stock },
              prices: { ...s.prices, [sku]: Math.round(+d.price * 100) },
              groups: s.groups.map((g, i) => (i === active.p.g ? d.group : g)),
            });
            say("Ürün güncellendi");
          }}
        >
          <label>
            Stok
            <input
              name="stock"
              type="number"
              min="0"
              max="99999"
              required
              defaultValue={s.stock[sku]}
            />
          </label>
          <label>
            Perakende ₺
            <input
              name="price"
              type="number"
              min="100"
              max="99999"
              step=".01"
              required
              defaultValue={s.prices[sku] / 100}
            />
          </label>
          <label>
            Kategori
            <input name="group" required defaultValue={s.groups[active.p.g]} />
          </label>
          <button className="cta">Ürünü güncelle</button>
        </form>
      </details>
      <details>
        <summary>Bayi kuralları</summary>
        <form
          onSubmit={(e) => {
            const d = data(e),
              tiers = s.tiers.map((_, i) => [
                +d["n" + i],
                Math.round(100 * +d["p" + i]),
              ]);
            if (
              tiers.some(
                ([q, v], i) =>
                  q % +d.pack ||
                  (i > 0 && (q <= tiers[i - 1][0] || v >= tiers[i - 1][1])),
              )
            )
              return say("Paket katı, artan adet ve azalan fiyat girin");
            patch({ tiers, pack: +d.pack, min: Math.round(+d.min * 100) });
            say("Kurallar kaydedildi");
          }}
        >
          <label>
            Paket
            <input
              type="number"
              min="1"
              required
              name="pack"
              defaultValue={s.pack}
            />
          </label>
          <label>
            Alt sınır ₺
            <input
              type="number"
              min="0"
              required
              name="min"
              defaultValue={s.min / 100}
            />
          </label>
          {s.tiers.map(([q, v], i) => (
            <label key={i}>
              Kademe {i + 1} · adet ve baz fiyat ₺
              <input
                type="number"
                required
                min="1"
                name={"n" + i}
                defaultValue={q}
              />
              <input
                type="number"
                required
                step=".01"
                min="50"
                max="149.9"
                name={"p" + i}
                defaultValue={v / 100}
              />
            </label>
          ))}
          <button className="cta">Kuralları kaydet</button>
        </form>
      </details>
      <details>
        <summary>Müşteriler ve bayiler</summary>
        {s.company && !s.approved && (
          <button onClick={() => patch({ approved: true })}>
            {s.company} başvurusunu onayla
          </button>
        )}
        <p>{s.dealers.concat(s.customers).join(" · ")}</p>
      </details>
      <details>
        <summary>Tema, medya ve duyuru</summary>
        <label>
          Vurgu
          <select
            value={s.accent}
            onChange={(e) => patch({ accent: e.target.value })}
          >
            <option value="#702d3f">Bordo</option>
            <option value="#204638">Yeşil</option>
          </select>
        </label>
        <label>
          Kapak
          <select
            value={s.hero}
            onChange={(e) => {
              patch({ hero: +e.target.value });
              show(+e.target.value);
            }}
          >
            {slides.map(([t], i) => (
              <option key={t} value={i}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          Kampanya
          <select
            value={s.campaigns.findIndex((c) => c.active)}
            onChange={(e) =>
              patch({
                campaigns: s.campaigns.map((c, i) => ({
                  ...c,
                  active: i === +e.target.value,
                })),
              })
            }
          >
            {s.campaigns.map((c, i) => (
              <option key={i} value={i}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
      </details>
      <h2>Siparişler</h2>
      {orders(true)}
      <button
        className="cta"
        onClick={() => {
          if (confirm("Yalnızca 3T demo kayıtları sıfırlansın mı?")) {
            set(seed());
            show(0);
            location.hash = "ana";
          }
        }}
      >
        Demoyu sıfırla
      </button>
    </>
  );

  const campaign = s.campaigns.findIndex((c) => c.active);
  return (
    <div
      style={{ "--wine": s.accent } as React.CSSProperties}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) open("");
      }}
    >
      <div className="bar" role="region" aria-label="Duyurular">
        <a
          href={
            [
              "#katalog?y=1",
              "#katalog?c=1",
              "#bayi",
              "#katalog?c=0",
              "#katalog?c=2",
              url(4),
              url(8),
              url(0),
              url(9),
              url(7),
            ][campaign]
          }
        >
          {s.campaigns[campaign].title}　·　Şimdi keşfet →
        </a>
        <button
          onClick={() =>
            s.business ? switchMode() : (location.hash = "yonetim")
          }
        >
          {s.business ? "Bayi demosu · Çık" : "Demo"}
        </button>
      </div>
      <header>
        <button
          className="mobile"
          aria-label="Menü"
          onClick={() => open("Kategoriler")}
        >
          <Menu />
        </button>
        <Logo />
        <nav>{nav}</nav>
        <div className="icons">
          <button aria-label="Ara" onClick={() => open("Ara")}>
            <Search />
          </button>
          <a href="#hesap" aria-label="Hesabım">
            <UserRound />
          </a>
          <a href="#favoriler" aria-label="Favoriler">
            <Heart fill={s.fav.length ? "currentColor" : "none"} />
          </a>
          <button
            aria-label={"Sepet " + basket.lines.reduce((n, l) => n + l.n, 0)}
            onClick={() => open("Sepetim")}
          >
            <ShoppingBag />
            <sup>{basket.lines.reduce((n, l) => n + l.n, 0)}</sup>
          </button>
        </div>
      </header>
      <main>
        {path === "ana" ? (
          home
        ) : (
          <section
            className={
              ["katalog", "favoriler", "koleksiyonlar"].includes(path) ||
              path.startsWith("urun/")
                ? ""
                : "narrow"
            }
          >
            <div className="crumb">
              <a href="#ana">Ana sayfa</a> / <a href="#katalog">Koleksiyon</a>
              {path.startsWith("urun/") && (
                <a href={url(p.g)}> / {s.groups[p.g]}</a>
              )}
            </div>
            {path === "katalog" ? (
              <>
                <div className="line">
                  <h1>
                    {title} <small>({results.length})</small>
                  </h1>
                  <button
                    aria-label="Görünümü değiştir"
                    onClick={() => toggleList(!list)}
                  >
                    {list ? <LayoutGrid /> : <Rows2 />}
                  </button>
                </div>
                <details className="filter">
                  <summary>Filtrele ve sırala</summary>
                  {filters}
                </details>
                {cards(results.slice(0, limit), list)}
                {limit < results.length && (
                  <button className="cta" onClick={() => more(limit + 12)}>
                    Daha fazla göster
                  </button>
                )}
              </>
            ) : path.startsWith("urun/") ? (
              <>
                {product(p)}
                {section(
                  "Benzer ürünler",
                  products.filter((x) => x.g === p.g && x !== p).slice(0, 4),
                  url(p.g),
                )}
                {section(
                  "Tamamlayıcı parçalar",
                  products.filter((x) => x.g !== p.g).slice(0, 4),
                )}
                {s.seen.length > 1 &&
                  section(
                    "Son baktıklarınız",
                    s.seen.filter((i) => i !== p.id).map(pr),
                  )}
              </>
            ) : path === "favoriler" ? (
              <>
                <h1>Favorilerim</h1>
                {cards(s.fav.map(pr))}
              </>
            ) : path === "sepet" ? (
              cart
            ) : path === "odeme" ? (
              checkout
            ) : path === "bayi" ? (
              wholesale
            ) : path === "yonetim" ? (
              management
            ) : path === "koleksiyonlar" ? (
              collections.map((c, i) =>
                section(
                  c,
                  products.filter((x) => x.collection === i).slice(0, 4),
                  "#katalog?c=" + i,
                ),
              )
            ) : (
              account || <a href="#ana">Ana sayfaya dön</a>
            )}
          </section>
        )}
      </main>
      <footer>
        <div>
          <Logo />
          <p>Esniva Technologies · 3T Demo</p>
          <p>
            Ürünler, fiyatlar ve stoklar örnektir.
            <br />
            Gerçek kişisel bilgi girmeyin.
          </p>
        </div>
        <div>
          <h3>Alışveriş</h3>
          {nav}
        </div>
        <div>
          <h3>Müşteri hizmetleri</h3>
          <a href="#hesap">Hesabım ve siparişler</a>
          <a href="#sepet">Sepetim</a>
          <a href="#yonetim">Demo yönetimi</a>
          {["Kurumsal", "İletişim", "İade ve değişim"].map((t) => (
            <button key={t} onClick={() => open(t)}>
              {t}
            </button>
          ))}
        </div>
        <div>
          <h3>Bilgilendirme</h3>
          {[
            "KVKK",
            "Gizlilik politikası",
            "Çerez tercihleri",
            "Mesafeli satış sözleşmesi",
          ].map((t) => (
            <button key={t} onClick={() => open(t)}>
              {t}
            </button>
          ))}
        </div>
      </footer>
      <dialog
        ref={dialog}
        onCancel={() => open("")}
        className={modal === "Galeri" ? "full" : ""}
      >
        <div className="line">
          <h2>{modal}</h2>
          <button aria-label="Kapat" onClick={() => open("")}>
            <X />
          </button>
        </div>
        {modal === "Kategoriler" ? (
          <div className="links">
            {nav}
            {s.groups.map((g, i) => (
              <a key={i} href={url(i)}>
                {g}
              </a>
            ))}
            <a href="#hesap">Hesabım</a>
          </div>
        ) : modal === "Ara" ? (
          <>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                location.hash = "katalog?q=" + encodeURIComponent(term);
                open("");
              }}
            >
              <input
                autoFocus
                value={term}
                onChange={(e) => search(e.target.value)}
                placeholder="Ürün, kategori veya SKU"
                aria-label="Arama"
              />
              <button className="cta">Ara</button>
            </form>
            {cards(
              products
                .filter((x) =>
                  lower(x.name + x.id + s.groups[x.g]).includes(lower(term)),
                )
                .slice(0, 6),
              true,
            )}
          </>
        ) : modal === "Sepetim" ? (
          <>
            {cart}
            <p>
              <a href="#sepet">Sepete git →</a>
            </p>
          </>
        ) : modal === "Hızlı inceleme" ? (
          product(active.p, true)
        ) : modal === "Galeri" ? (
          <button className="zoom" onClick={() => magnify(!zoom)}>
            <img
              style={{ width: zoom ? "150%" : "100%" }}
              src={pic(path.startsWith("urun/") ? p : active.p)}
              alt="Ürün yakın plan"
            />
          </button>
        ) : modal === "Çerez tercihleri" ? (
          <label>
            <input
              type="checkbox"
              checked={s.analytics}
              onChange={(e) => patch({ analytics: e.target.checked })}
            />{" "}
            İsteğe bağlı analiz izni (demo). İzleme yapılmaz. Tercihler ve sepet
            bu tarayıcıda saklanır.
          </label>
        ) : (
          <p>
            Demo taslağı ·{" "}
            {modal === "İletişim"
              ? "İletişim kanalları firma onayından sonra eklenecek."
              : modal === "Kurumsal"
                ? "Turan Takı Toka için hazırlanan takı ve saç aksesuarı seçkisi."
                : "Bu önizlemede satış ve iade yapılmaz. Örnek kayıtlar yerel olarak tutulur. Firma onayı ve hukuki inceleme bekleniyor."}
          </p>
        )}
        <div role="status">{notice}</div>
      </dialog>
      {!modal && notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}

