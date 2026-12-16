import {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
  type ReactNode,
} from "react";
import { ArrowRight, ShoppingBag, type LucideIcon } from "lucide-react";
import { Link, useShop, type Line } from "./shop";

export interface DemoAddress {
  title: string;
  recipient: string;
  line1: string;
  city: string;
  postalCode: string;
}
export interface DemoOrder {
  number: string;
  date: string;
  lines: Line[];
  pickup: boolean;
  fee: number;
  address?: DemoAddress;
}
interface Session {
  addresses: DemoAddress[];
  saveAddresses: (entries: DemoAddress[]) => void;
  orders: DemoOrder[];
  complete: (order: DemoOrder) => void;
}
const FlowContext = createContext<Session | null>(null);
export function useSession() {
  const session = useContext(FlowContext);
  if (!session) throw new Error("Missing FlowProvider");
  return session;
}

// Per storefront instance, intentionally memory-only. This is never an auth boundary.
export function FlowProvider({ children }: PropsWithChildren) {
  const { catalog, t } = useShop();
  const [addresses, saveAddresses] = useState<DemoAddress[]>(() => [
    {
      title: t("Ev", "Home"),
      recipient: "Deniz Kaya",
      line1: "Örnek Mah. Lale Sok. No. 8",
      city: "İstanbul",
      postalCode: "34710",
    },
  ]);
  const [placed, setPlaced] = useState<DemoOrder[]>([]);
  const sample = catalog.products[0];
  const example: DemoOrder = {
    number: "123",
    date: "2026-11-12",
    lines: sample
      ? [
          {
            product: sample,
            quantity: sample.min,
            variant: Object.values(sample.options)
              .map((x) => x[0])
              .join(" · "),
            key: "example",
          },
        ]
      : [],
    pickup: true,
    fee: 0,
  };
  // Keep product titles in the active language when the shopper switches locale.
  const orders = placed
    .map((order) => ({
      ...order,
      lines: order.lines.map((line) => ({
        ...line,
        product:
          catalog.products.find((p) => p.id === line.product.id) ??
          line.product,
      })),
    }))
    .concat([example]);
  return (
    <FlowContext.Provider
      value={{
        addresses,
        saveAddresses,
        orders,
        complete: (order) => setPlaced((prev) => [order, ...prev]),
      }}
    >
      {children}
    </FlowContext.Provider>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <p className="fl-note">
      <strong>Demo</strong>
      <span>{children}</span>
    </p>
  );
}
export function PageTitle({
  children,
  extra,
}: {
  children: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <div className="fl-heading">
      <h1>{children}</h1>
      {extra}
    </div>
  );
}
export function Blank({
  title,
  body,
  icon: Icon = ShoppingBag,
  home = false,
}: {
  title: string;
  body: string;
  icon?: LucideIcon;
  home?: boolean;
}) {
  const { t } = useShop();
  return (
    <section className="fl-blank">
      <Icon size={42} strokeWidth={1.4} aria-hidden />
      <h1>{title}</h1>
      <p>{body}</p>
      <Link className="btn" to={home ? "/" : "/products"}>
        {home
          ? t("Ana sayfaya dön", "Back to home")
          : t("Ürünleri keşfet", "Explore products")}{" "}
        <ArrowRight size={18} aria-hidden />
      </Link>
    </section>
  );
}

export function AddressView({ entry }: { entry: DemoAddress }) {
  return (
    <span className="fl-street">
      <strong>{entry.title}</strong>
      <span>{entry.recipient}</span>
      <span>{entry.line1}</span>
      <span>
        {entry.postalCode} {entry.city}
      </span>
    </span>
  );
}
export function AddressFields({
  entry,
  change,
}: {
  entry: DemoAddress;
  change: (value: DemoAddress) => void;
}) {
  const { t } = useShop();
  const fields: [keyof DemoAddress, string, number][] = [
    ["title", t("Adres adı", "Address label"), 40],
    ["recipient", t("Ad soyad", "Full name"), 120],
    ["line1", t("Açık adres", "Street address"), 200],
    ["city", t("Şehir", "City"), 100],
    ["postalCode", t("Posta kodu", "Postcode"), 20],
  ];
  return (
    <div className="fl-fields">
      {fields.map(([key, label, limit]) => (
        <label className={key === "line1" ? "fl-wide" : ""} key={key}>
          {label}
          <input
            required
            autoComplete="off"
            value={entry[key]}
            maxLength={limit}
            pattern={key === "postalCode" ? "[0-9]{5}" : ".*\\S.*"}
            inputMode={key === "postalCode" ? "numeric" : undefined}
            title={
              key === "postalCode"
                ? t("Beş haneli posta kodu", "Five-digit postal code")
                : label
            }
            onChange={(e) => change({ ...entry, [key]: e.currentTarget.value })}
          />
        </label>
      ))}
    </div>
  );
}
export function emptyAddress(): DemoAddress {
  return { title: "", recipient: "", line1: "", city: "", postalCode: "" };
}
export function useDate() {
  const { en } = useShop();
  const format = new Intl.DateTimeFormat(en ? "en-US" : "tr-TR", {
    dateStyle: "long",
    timeZone: "UTC",
  });
  return (iso: string) => format.format(new Date(iso));
}
