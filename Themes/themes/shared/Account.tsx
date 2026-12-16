import { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  Heart,
  MapPin,
  Package,
  Pencil,
  Plus,
  Trash2,
  UserRound,
} from "lucide-react";
import { Card, Link, Photo, useShop } from "./shop";
import {
  AddressFields,
  AddressView,
  Blank,
  DemoNote,
  PageTitle,
  emptyAddress,
  useDate,
  useSession,
} from "./FlowState";

type AuthScreen = "login" | "register" | "forgot-password";

export function Identity({ screen }: { screen: AuthScreen }) {
  const { t } = useShop();
  const [done, setDone] = useState(false);
  const login = screen === "login";
  const reset = screen === "forgot-password";
  const title = login
    ? t("Giriş yap", "Sign in")
    : reset
      ? t("Şifremi unuttum", "Forgot password")
      : t("Hesap oluştur", "Create account");
  return (
    <div className="fl-identity">
      <Photo image={1} campaign alt="" sizes="(min-width: 880px) 43vw, 100vw" />
      <section className="fl-stack">
        <h1>{title}</h1>
        <DemoNote>
          {t(
            "Bu adım kimlik hizmeti bağlandığında etkinleşecek. Örnek bilgiler kullanın.",
            "This step awaits the identity service. Use sample details only.",
          )}
        </DemoNote>
        {done ? (
          <div className="fl-stack">
            <p role="status">
              {login
                ? t(
                    "Giriş yapılmadı. Örnek hesabı inceleyebilirsiniz.",
                    "You have not signed in. You can explore a sample account.",
                  )
                : reset
                  ? t(
                      "Canlı mağazada sıfırlama bağlantısı e-posta ile gelir. Bu demoda e-posta gönderilmedi.",
                      "The live store would email you a reset link. This demo sent no email.",
                    )
                  : t(
                      "Kayıt adımını denediniz. Gerçek bir hesap oluşturulmadı.",
                      "You previewed registration. No account was created.",
                    )}
            </p>
            <Link to={reset ? "/login" : "/account"} className="btn">
              {reset
                ? t("Girişe dön", "Back to sign in")
                : t("Örnek hesabı aç", "View sample account")}{" "}
              <ArrowRight size={17} aria-hidden />
            </Link>
            <button
              type="button"
              className="fl-rule"
              onClick={() => setDone(false)}
            >
              {t("Forma dön", "Back to form")}
            </button>
          </div>
        ) : (
          <form
            className="fl-form"
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            {screen === "register" && (
              <label>
                {t("Ad soyad", "Full name")}
                <input
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="off"
                  defaultValue="Deniz Kaya"
                  pattern=".*\S.*"
                />
              </label>
            )}
            <label>
              {t("E-posta", "Email")}
              <input
                type="email"
                required
                maxLength={254}
                autoComplete="off"
                defaultValue="deniz@example.com"
              />
            </label>
            {login && (
              <Link className="fl-rule" to="/forgot-password">
                {t("Şifremi unuttum", "Forgot password")}
              </Link>
            )}
            <button type="submit" className="btn">
              {reset
                ? t("Sıfırlamayı önizle", "Preview reset")
                : login
                  ? t("Girişi önizle", "Preview sign in")
                  : t("Kaydı önizle", "Preview registration")}
              <ArrowRight aria-hidden size={17} />
            </button>
          </form>
        )}
        <Link className="fl-rule" to={login ? "/register" : "/login"}>
          {login
            ? t("Yeni hesap oluştur", "Create an account")
            : t("Giriş yap", "Sign in")}
        </Link>
      </section>
    </div>
  );
}

export function Dashboard() {
  const { t, wishes } = useShop();
  const { orders, addresses } = useSession();
  const links = [
    {
      to: "/orders",
      title: t("Siparişlerim", "My orders"),
      icon: Package,
      count: orders.length,
    },
    {
      to: "/addresses",
      title: t("Adreslerim", "Addresses"),
      icon: MapPin,
      count: addresses.length,
    },
    {
      to: "/wishlist",
      title: t("Favorilerim", "Wishlist"),
      icon: Heart,
      count: wishes.length,
    },
    {
      to: "/login",
      title: t("Giriş yap", "Sign in"),
      icon: UserRound,
      count: null,
    },
  ];
  return (
    <>
      <PageTitle>{t("Hesabım", "My account")}</PageTitle>
      <DemoNote>
        {t(
          "Deniz Kaya için örnek hesap. Değişiklikler yalnızca bu sayfa belleğinde tutulur.",
          "Sample account for Deniz Kaya. Changes live only in this page’s memory.",
        )}
      </DemoNote>
      <nav
        className="fl-tiles"
        aria-label={t("Hesap işlemleri", "Account actions")}
      >
        {links.map(({ to, title, icon: Icon, count }) => (
          <Link key={to} to={to}>
            <Icon aria-hidden size={26} strokeWidth={1.5} />
            <span>
              {title} {count !== null ? "(" + count + ")" : ""}
            </span>
            <ChevronRight aria-hidden size={19} />
          </Link>
        ))}
      </nav>
    </>
  );
}

export function History() {
  const { t, money } = useShop();
  const { orders } = useSession();
  const date = useDate();
  return (
    <>
      <PageTitle
        extra={
          <Link className="fl-rule" to="/account">
            {t("Hesabım", "My account")}
          </Link>
        }
      >
        {t("Siparişlerim", "My orders")}
      </PageTitle>
      <DemoNote>
        {t(
          "Örnek sipariş geçmişi. Gerçek bir alışveriş kaydı içermez.",
          "Sample history. There are no real purchases here.",
        )}
      </DemoNote>
      <ul className="fl-history">
        {orders.map((order) => {
          const first = order.lines[0];
          const total = order.lines.reduce(
            (s, item) => s + item.quantity * item.product.price,
            order.fee,
          );
          return (
            <li key={order.number}>
              <Link to={"/orders/" + order.number}>
                {first && (
                  <Photo image={first.product.image} sizes="80px" alt="" />
                )}
                <span>
                  <strong>#{order.number}</strong>
                  <time dateTime={order.date}>{date(order.date)}</time>
                </span>
                <strong>{money(total)}</strong>
                <ChevronRight aria-hidden size={18} />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function Addresses() {
  const { t } = useShop();
  const { addresses, saveAddresses } = useSession();
  const [editing, edit] = useState<number | null>(null);
  const [draft, change] = useState(emptyAddress);
  const [status, setStatus] = useState("");
  function start(index: number) {
    edit(index);
    setStatus("");
    change(addresses[index] ?? emptyAddress());
  }
  return (
    <>
      <PageTitle
        extra={
          <Link className="fl-rule" to="/account">
            {t("Hesabım", "My account")}
          </Link>
        }
      >
        {t("Adreslerim", "Addresses")}
      </PageTitle>
      <DemoNote>
        {t(
          "Yalnızca örnek Türkiye adresleri kullanın. Liste sayfa yenilendiğinde sıfırlanır.",
          "Use sample addresses in Türkiye only. Refreshing the page resets the list.",
        )}
      </DemoNote>
      <span role="status">{status}</span>
      {editing === null ? (
        <div className="fl-tiles">
          {addresses.map((entry, index) => (
            <section className="fl-panel" key={index}>
              <AddressView entry={entry} />
              <div className="fl-actions">
                <button
                  className="fl-rule"
                  type="button"
                  onClick={() => start(index)}
                >
                  <Pencil size={17} aria-hidden />
                  {t("Düzenle", "Edit")}
                </button>
                <button
                  className="fl-rule"
                  type="button"
                  onClick={() => {
                    saveAddresses(addresses.filter((_, i) => i !== index));
                    setStatus(t("Adres kaldırıldı.", "Address removed."));
                  }}
                >
                  <Trash2 size={17} aria-hidden />
                  {t("Kaldır", "Remove")}
                </button>
              </div>
            </section>
          ))}
          <button
            type="button"
            className="fl-add"
            onClick={() => start(addresses.length)}
          >
            <Plus size={22} aria-hidden />
            {t("Yeni adres ekle", "Add address")}
          </button>
        </div>
      ) : (
        <form
          autoComplete="off"
          className="fl-form fl-editor"
          onSubmit={(e) => {
            e.preventDefault();
            const next = [...addresses];
            next[editing] = draft;
            saveAddresses(next);
            edit(null);
            setStatus(t("Örnek adres kaydedildi.", "Sample address saved."));
          }}
        >
          <h2>
            {editing < addresses.length
              ? t("Adresi düzenle", "Edit address")
              : t("Yeni adres", "New address")}
          </h2>
          <AddressFields entry={draft} change={change} />
          <div className="fl-actions">
            <button type="submit" className="btn">
              {t("Kaydet", "Save")}
            </button>
            <button
              type="button"
              className="fl-rule"
              onClick={() => edit(null)}
            >
              {t("Vazgeç", "Cancel")}
            </button>
          </div>
        </form>
      )}
    </>
  );
}

export function Wishlist() {
  const { wishes, t } = useShop();
  if (!wishes.length)
    return (
      <Blank
        title={t("Favorileriniz boş", "Your wishlist is empty")}
        body={t(
          "Beğendiğiniz ürünleri buraya kaydetmek için kalbe dokunun.",
          "Tap the heart on your favourite products to save them here.",
        )}
        icon={Heart}
      />
    );
  return (
    <>
      <PageTitle>
        {t("Favorilerim", "Wishlist")} ({wishes.length})
      </PageTitle>
      <div className="grid">
        {wishes.map((p) => (
          <Card key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
