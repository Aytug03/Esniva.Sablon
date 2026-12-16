import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheck,
  CreditCard,
  Minus,
  Plus,
  Store,
  Trash2,
  Truck,
} from "lucide-react";
import { Link, Photo, useShop, type Line } from "./shop";
import {
  AddressFields,
  AddressView,
  Blank,
  DemoNote,
  PageTitle,
  emptyAddress,
  useDate,
  useSession,
  type DemoOrder,
} from "./FlowState";

function CartLine({
  line,
  editable = false,
}: {
  line: Line;
  editable?: boolean;
}) {
  const { t, money, update, id } = useShop();
  const { product, quantity, variant, key } = line;
  const href = "/products/" + product.slug;
  return (
    <li className="fl-item">
      <div className="fl-thumb">
        <Photo
          image={product.image}
          alt=""
          sizes={editable ? "148px" : "76px"}
        />
      </div>
      <div className="fl-detail">
        <Link className="fl-name" to={href}>
          {product.name}
        </Link>
        {id === "axiom" && <span>{product.sku}</span>}
        {variant && <span>{variant}</span>}
        {!editable || quantity > 1 ? (
          <span>
            {quantity} × {money(product.price)}
          </span>
        ) : null}
        {editable && (
          <div className="fl-actions">
            <div className="fl-stepper" role="group" aria-label={product.name}>
              <button
                type="button"
                data-testid="decrement"
                disabled={quantity <= product.min}
                onClick={() => update(key, quantity - 1)}
                aria-label={t("Adedi azalt", "Decrease quantity")}
              >
                <Minus aria-hidden size={15} />
              </button>
              <output data-testid="quantity" aria-label={t("Adet", "Quantity")}>
                {quantity}
              </output>
              <button
                type="button"
                data-testid="increment"
                disabled={quantity >= 9999}
                onClick={() => update(key, quantity + 1)}
                aria-label={t("Adedi artır", "Increase quantity")}
              >
                <Plus aria-hidden size={15} />
              </button>
            </div>
            <button
              type="button"
              className="fl-remove"
              data-testid="remove"
              onClick={() => update(key, 0)}
              aria-label={
                t("Sepetten kaldır", "Remove from cart") + " · " + product.name
              }
            >
              <Trash2 size={16} aria-hidden />
              <span>{t("Kaldır", "Remove")}</span>
            </button>
          </div>
        )}
      </div>
      <strong className="fl-value">{money(quantity * product.price)}</strong>
    </li>
  );
}

function Summary({
  lines,
  fee,
  children,
}: {
  lines: Line[];
  fee?: number;
  children?: ReactNode;
}) {
  const { t, money } = useShop();
  const subtotal = lines.reduce(
    (total, x) => total + x.product.price * x.quantity,
    0,
  );
  const count = lines.reduce((n, x) => n + x.quantity, 0);
  return (
    <section
      className="fl-summary"
      aria-label={t("Sipariş özeti", "Order summary")}
    >
      <h2>{t("Sipariş özeti", "Order summary")}</h2>
      {fee !== undefined && (
        <ul className="fl-list fl-compact">
          {lines.map((line) => (
            <CartLine line={line} key={line.key} />
          ))}
        </ul>
      )}
      <dl aria-live="polite">
        <div>
          <dt>
            {t("Ara toplam", "Subtotal")} ({count})
          </dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div>
          <dt>{t("Teslimat", "Delivery")}</dt>
          <dd>
            {fee === undefined
              ? t("Ödeme adımında", "At checkout")
              : fee === 0
                ? t("Ücretsiz", "Free")
                : money(fee)}
          </dd>
        </div>
        <div className="fl-total">
          <dt>{t("Toplam", "Total")}</dt>
          <dd>{money(subtotal + (fee ?? 0))}</dd>
        </div>
      </dl>
      {children}
    </section>
  );
}

function Steps({ step }: { step: number }) {
  const { t } = useShop();
  return (
    <ol className="fl-progress">
      {[
        t("Sepet", "Cart"),
        t("Ödeme", "Checkout"),
        t("Onay", "Confirmation"),
      ].map((label, i) => (
        <li
          key={label}
          aria-current={i === step ? "step" : undefined}
          className={i <= step ? "fl-active" : ""}
        >
          <span>{i < step ? <Check aria-hidden size={14} /> : i + 1}</span>
          {label}
        </li>
      ))}
    </ol>
  );
}

export function Cart() {
  const { cart, t } = useShop();
  if (!cart.length)
    return (
      <Blank
        title={t("Sepetiniz boş", "Your cart is empty")}
        body={t(
          "Ürünleri keşfedin ve beğendiklerinizi sepetinize ekleyin.",
          "Explore the catalogue and add your favourites to your cart.",
        )}
      />
    );
  return (
    <>
      <PageTitle extra={<Steps step={0} />}>
        {t("Sepetim", "My cart")}
      </PageTitle>
      <div className="fl-pair">
        <div>
          <ul className="fl-list fl-editable">
            {cart.map((line) => (
              <CartLine key={line.key} line={line} editable />
            ))}
          </ul>
          <Link className="fl-back" to="/products">
            <ArrowLeft aria-hidden size={17} />
            {t("Alışverişe devam et", "Continue shopping")}
          </Link>
        </div>
        <Summary lines={cart}>
          <Link to="/checkout" className="btn" data-testid="checkout">
            {t("Ödemeye geç", "Checkout")} <ArrowRight aria-hidden size={18} />
          </Link>
          <DemoNote>
            {t(
              "Fiyatlar örnektir. Ödeme alınmaz.",
              "Sample prices. No payment will be taken.",
            )}
          </DemoNote>
          <Link className="fl-rule" to="/shipping">
            {t("Teslimat ve iade", "Shipping and returns")}
          </Link>
        </Summary>
      </div>
    </>
  );
}

export function Checkout() {
  const { cart, t, money, go, clear } = useShop();
  const { orders, addresses, complete } = useSession();
  const [pickup, setPickup] = useState(false);
  const [index, select] = useState(addresses.length ? 0 : -1);
  const [draft, change] = useState(emptyAddress);
  const fee = pickup ? 0 : 75;
  const address = index < 0 ? draft : addresses[index];
  if (!cart.length) return <Cart />;
  return (
    <>
      <PageTitle extra={<Steps step={1} />}>{t("Ödeme", "Checkout")}</PageTitle>
      <form
        className="fl-pair"
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          complete({
            number: String(123 + orders.length),
            lines: cart,
            date: new Date().toISOString(),
            pickup,
            fee,
            address: pickup ? undefined : address,
          });
          clear();
          go("/order-confirmation");
        }}
      >
        <div className="fl-form">
          <DemoNote>
            {t(
              "Örnek bilgileri kullanın. Sipariş gönderilmez ve ödeme alınmaz.",
              "Use sample details. No order or payment is submitted.",
            )}
          </DemoNote>
          <label>
            {t("İletişim e-postası", "Contact email")}
            <input
              autoComplete="off"
              type="email"
              required
              maxLength={254}
              defaultValue="deniz@example.com"
            />
          </label>
          <fieldset>
            <legend>{t("Teslimat yöntemi", "Delivery method")}</legend>
            <div className="fl-choice-pair">
              {[false, true].map((collect, i) => {
                const Icon = collect ? Store : Truck;
                return (
                  <label className="fl-choice" key={i}>
                    <input
                      name="delivery"
                      type="radio"
                      value={i}
                      checked={pickup === collect}
                      onChange={() => setPickup(collect)}
                    />
                    <Icon size={20} aria-hidden />
                    <span>
                      {collect
                        ? t("Mağazadan al", "Store pickup")
                        : t("Adrese teslim", "Home delivery")}
                      <small>
                        {collect ? t("Ücretsiz", "Free") : money(75)}
                      </small>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          {pickup ? (
            <div className="fl-panel">
              <h2>{t("Örnek teslim noktası", "Sample collection point")}</h2>
              <p>
                {t(
                  "Merkez mağaza · Kadıköy, İstanbul",
                  "Main store · Kadıköy, Istanbul",
                )}
              </p>
            </div>
          ) : (
            <fieldset>
              <legend>{t("Teslimat adresi", "Delivery address")}</legend>
              {addresses.map((entry, i) => (
                <label className="fl-choice" key={i}>
                  <input
                    type="radio"
                    name="address"
                    checked={index === i}
                    onChange={() => select(i)}
                  />
                  <AddressView entry={entry} />
                </label>
              ))}
              <label className="fl-choice">
                <input
                  type="radio"
                  name="address"
                  checked={index === -1}
                  onChange={() => select(-1)}
                />
                {t("Yeni adres kullan", "Use a new address")}
              </label>
              {index === -1 && <AddressFields entry={draft} change={change} />}
            </fieldset>
          )}
          <div className="fl-payment">
            <CreditCard aria-hidden size={22} />
            <div>
              <h2>{t("Ödeme önizlemesi", "Payment preview")}</h2>
              <p>
                {t(
                  "Kart bilgisi gerekmez. Yalnızca örnek sipariş özeti oluşturulur.",
                  "No card details needed. You will only receive a sample order summary here.",
                )}
              </p>
            </div>
          </div>
        </div>
        <Summary lines={cart} fee={fee}>
          <button className="btn" type="submit" data-testid="place-order">
            {t("Demo siparişi tamamla", "Complete demo order")}{" "}
            <ArrowRight aria-hidden size={18} />
          </button>
          <Link className="fl-back" to="/cart">
            <ArrowLeft size={16} aria-hidden />
            {t("Sepeti düzenle", "Edit cart")}
          </Link>
        </Summary>
      </form>
    </>
  );
}

export function OrderDetails({
  order,
  confirmation = false,
}: {
  order: DemoOrder;
  confirmation?: boolean;
}) {
  const { t } = useShop();
  const date = useDate();
  return (
    <>
      <PageTitle extra={confirmation ? <Steps step={2} /> : undefined}>
        {confirmation
          ? t("Sipariş onayı", "Order confirmation")
          : t("Sipariş detayı", "Order details")}
      </PageTitle>
      <div className="fl-pair">
        <section className="fl-stack">
          <CircleCheck size={40} strokeWidth={1.4} aria-hidden />
          <h2>
            {t("Örnek sipariş", "Sample order")} #{order.number}
          </h2>
          <time dateTime={order.date}>{date(order.date)}</time>
          <DemoNote>
            {t(
              "Bu bir önizlemedir. Ödeme alınmadı, sipariş iletilmedi.",
              "This is a preview. No payment was taken and no order was submitted.",
            )}
          </DemoNote>
          {order.address ? (
            <AddressView entry={order.address} />
          ) : (
            <p>{t("Mağazadan teslim · Kadıköy", "Store pickup · Kadıköy")}</p>
          )}
          <div className="fl-actions">
            <Link to="/orders" className="btn outline">
              {t("Siparişlerim", "My orders")}
            </Link>
            <Link to="/products" className="fl-rule">
              {t("Alışverişe devam et", "Continue shopping")}
            </Link>
          </div>
        </section>
        <Summary lines={order.lines} fee={order.fee} />
      </div>
    </>
  );
}
