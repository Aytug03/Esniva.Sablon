import type { Theme } from "../registry";
export type Published = {
  themeCode: string;
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  font: "serif" | "sans-serif" | "system";
};
export const sectionSchema = {
  hero: {
    properties: ["headline", "cta", "campaign"],
    blocks: ["link"],
    requires: "campaign 0–2",
  },
  categories: {
    properties: ["navigation"],
    blocks: ["category"],
    requires: "catalog.categories",
  },
  products: {
    properties: ["columns", "card", "recommendations"],
    blocks: ["product"],
    requires: "catalog.products",
  },
  collections: {
    properties: ["featured", "banner"],
    blocks: ["collection"],
    requires: "catalog.collections",
  },
  journal: {
    properties: [],
    blocks: ["article"],
    requires: "catalog.articles",
  },
  newsletter: {
    properties: ["newsletter"],
    blocks: ["text"],
    requires: "demo",
  },
  custom: {
    properties: ["custom"],
    blocks: ["heading", "text"],
    requires: "plain text",
  },
} as const;
export type Section = keyof typeof sectionSchema;
export type Settings = {
  name?: string;
  logo?: string;
  favicon?: string;
  accent?: string;
  published?: Published;
  header?: "compact" | "standard";
  footer?: "compact" | "standard";
  announcement?: string;
  headline?: string;
  cta?: string;
  campaign?: number;
  navigation?: number[];
  featured?: number[];
  banner?: string;
  social?: { label: string; href: string }[];
  columns?: number;
  card?: "compact" | "portrait";
  order?: Section[];
  hidden?: Section[];
  newsletter?: string;
  recommendations?: boolean;
  custom?: { title: string; body: string }[];
};
function luminance(s: string) {
  return [1, 3, 5].reduce((sum, i, n) => {
    const c = parseInt(s.slice(i, i + 2), 16) / 255;
    return (
      sum +
      [0.2126, 0.7152, 0.0722][n] *
        (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
    );
  }, 0);
}
export function contrast(a: string, b: string) {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
function foreground(bg: string) {
  return contrast(bg, "#ffffff") >= 4.5 ? "#ffffff" : "#000000";
}
const hex = /^#[a-f0-9]{6}$/i;
function assert(v: unknown): asserts v {
  if (!v) throw new TypeError("Invalid theme settings");
}
export function resolveSettings(theme: Theme, s: Settings = {}) {
  const p = s.published,
    style: Record<string, string | number> = {};
  if (p) {
    assert(
      Object.keys(p).length === 5 &&
        p.themeCode === theme.manifest.compatibility.themeCode &&
        [p.primaryColor, p.backgroundColor, p.textColor].every(
          (c) => typeof c === "string" && hex.test(c),
        ) &&
        ["sans-serif", "serif", "system"].includes(p.font),
    );
    Object.assign(style, {
      "--brand": p.primaryColor,
      "--canvas": p.backgroundColor,
      "--on-brand": foreground(p.primaryColor),
      "--ink":
        contrast(p.textColor, p.backgroundColor) >= 4.5
          ? p.textColor
          : foreground(p.backgroundColor),
      "--font": p.font === "system" ? "system-ui" : p.font,
      "--heading": "var(--font)",
    });
  }
  if (s.columns !== undefined) {
    assert(Number.isInteger(s.columns) && s.columns >= 2 && s.columns <= 6);
    style["--cols"] = s.columns;
  }
  if (s.accent !== undefined) {
    assert(hex.test(s.accent));
    style["--accent"] = s.accent;
  }
  for (const path of [s.favicon, s.logo])
    if (path !== undefined)
      assert(
        /^\/[a-z0-9_/-]+\.(png|webp|svg|ico)$/i.test(path) &&
          !path.includes("//"),
      );
  for (const val of [s.header, s.footer])
    if (val !== undefined) assert(["compact", "standard"].includes(val));
  if (s.card) assert(["compact", "portrait"].includes(s.card));
  if (s.campaign !== undefined) assert([0, 1, 2].includes(s.campaign));
  const text = (v: unknown, max: number) =>
    typeof v === "string" && v.length <= max && !/[<>]/.test(v);
  for (const v of [
    s.headline,
    s.announcement,
    s.cta,
    s.newsletter,
    s.banner,
    s.name,
  ])
    if (v !== undefined) assert(text(v, 140));
  for (const a of s.social ?? [])
    assert(text(a.label, 50) && new URL(a.href).protocol === "https:");
  for (const a of s.custom ?? [])
    assert(text(a.title, 120) && text(a.body, 2000));
  for (const ids of [s.order, s.hidden])
    if (ids)
      assert(
        new Set(ids).size === ids.length &&
          ids.every((k) => Object.hasOwn(sectionSchema, k)),
      );
  for (const [ids, max] of [
    [s.navigation, 6],
    [s.featured, 3],
  ] as const)
    if (ids)
      assert(
        new Set(ids).size === ids.length &&
          ids.every((n) => Number.isInteger(n) && n >= 0 && n < max),
      );
  const order = (s.order ?? (theme.manifest.sections as Section[])).filter(
    (k) => !s.hidden?.includes(k),
  );
  return { style, order };
}
