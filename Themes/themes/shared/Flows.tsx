import { HeartOff, MapPinOff, Settings2 } from "lucide-react";
import { useShop } from "./shop";
import { Blank, useSession } from "./FlowState";
import { Cart, Checkout, OrderDetails } from "./Checkout";
import { Addresses, Dashboard, History, Identity, Wishlist } from "./Account";
import { About, Article, Contact, Journal, Service } from "./Editorial";
import "./flows.css";

export { FlowProvider } from "./FlowState";

function Screen({ path }: { path: string }) {
  const { t, catalog } = useShop();
  const { orders } = useSession();
  switch (path) {
    case "/cart":
      return <Cart />;
    case "/checkout":
      return <Checkout />;
    case "/order-confirmation":
      return <OrderDetails order={orders[0]} confirmation />;
    case "/login":
      return <Identity screen="login" />;
    case "/register":
      return <Identity screen="register" />;
    case "/forgot-password":
      return <Identity screen="forgot-password" />;
    case "/account":
      return <Dashboard />;
    case "/orders":
      return <History />;
    case "/addresses":
      return <Addresses />;
    case "/wishlist":
      return <Wishlist />;
    case "/about":
      return <About />;
    case "/blog":
      return <Journal />;
    case "/contact":
      return <Contact />;
    case "/faq":
      return <Service kind="faq" />;
    case "/privacy":
      return <Service kind="privacy" />;
    case "/terms":
      return <Service kind="terms" />;
    case "/shipping":
      return <Service kind="shipping" />;
    case "/empty":
      return (
        <Blank
          title={t("Burada henüz ürün yok", "No items yet")}
          body={t(
            "Diğer seçkilerdeki ürünlere göz atabilirsiniz.",
            "Take a look at the other collections.",
          )}
          icon={HeartOff}
        />
      );
    case "/maintenance":
      return (
        <Blank
          title={t("Kısa bir ara", "A short break")}
          body={t(
            "Mağazayı güncelliyoruz. Lütfen biraz sonra tekrar deneyin.",
            "We are updating the store. Please try again soon.",
          )}
          home
          icon={Settings2}
        />
      );
  }
  const order = orders.find((item) => path === "/orders/" + item.number);
  if (order) return <OrderDetails order={order} />;
  const index = catalog.articles.findIndex((_, i) => path === "/blog/" + i);
  if (index !== -1) return <Article index={index} />;
  return (
    <Blank
      title={t("404 · Sayfa bulunamadı", "404 · Page not found")}
      body={t(
        "Bağlantı değişmiş olabilir. Mağazaya geri dönebilirsiniz.",
        "This link may have changed. You can return to the store.",
      )}
      home
      icon={MapPinOff}
    />
  );
}
export function Flows() {
  const { id, path } = useShop();
  const clean = path.split("?")[0];
  return (
    <div className="wrap fl-page" data-flow={id}>
      <Screen path={clean} key={clean} />
    </div>
  );
}
