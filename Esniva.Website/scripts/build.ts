import { content, type Page } from "../src/content.ts";
import { themes, type Theme } from "../src/themes.ts";
import {
  groups,
  mode,
  modes,
  launch,
  production,
  domain,
  system,
} from "../src/config.ts";
import { fields, labels } from "../src/forms.ts";
import {
  mkdirSync,
  readFileSync,
  writeFileSync,
  cpSync,
  existsSync,
  rmSync,
} from "node:fs";
import { createHash } from "node:crypto";
const out = "dist";
if (!modes.includes(mode) || !existsSync("src/content.ts"))
  throw Error("configuration");
const esc = (v: string) =>
  v.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const hash = (file: string) =>
  createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 10);
const css = "site-" + hash("src/style.css") + ".css",
  js = "site-" + hash("src/client.js") + ".js";
rmSync(out, { recursive: true, force: true });
cpSync("public", out, { recursive: true });
cpSync("src/style.css", out + "/" + css);
cpSync("src/client.js", out + "/" + js);
const map: string[] = [];
const demo =
  process.env.DEMO_ORIGIN || (!production ? "http://127.0.0.1:4391" : "");
const login = process.env.SIGN_IN_URL || "";
for (const url of [demo, login])
  if (
    url &&
    !/^https:\/\//.test(url) &&
    !(url === "http://127.0.0.1:4391" && !production)
  )
    throw Error("HTTPS");
const arrow =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
const image = (id: string, size = "small", eager = false) =>
  `<img src="/images/${id}-${size}.webp" alt="${themes.find((x) => x.id === id)!.name}" width="${size === "mobile" ? 390 : 1440}" height="${size === "mobile" ? 844 : 960}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const ids = new Set<string>();
for (const x of themes) {
  if (
    !/^[a-z0-9-]+$/.test(x.id) ||
    ids.has(x.id) ||
    !x.tr ||
    !x.en ||
    !x.version
  )
    throw Error(x.id);
  ids.add(x.id);
  for (const s of ["desktop", "mobile", "small"])
    if (!existsSync(out + "/images/" + x.id + "-" + s + ".webp"))
      throw Error(x.id);
}
for (const en of [false, true]) {
  const t = (a: string, b: string) => (en ? b : a),
    lang = en ? ("en" as const) : ("tr" as const),
    url = (p: string, english = en) => (english ? "/en/" : "/") + p;
  const pages: Page[] = content(en)
    .concat(
      themes.map((x) => ({
        path: "themes/" + x.id,
        title: x.name,
        summary: x[lang] + " · " + (en ? x.fe : x.f),
        steps: [],
        draft: false,
      })),
    )
    .filter((x) => !production || !x.draft);
  const get = (p: string) => pages.find((x) => x.path === p)!;
  const title = (p: string) =>
    (
      ({
        about: t("Şirket", "Company"),
        platform: "Platform",
        themes: t("Temalar", "Themes"),
        solutions: t("Çözümler", "Solutions"),
        resources: t("Kaynaklar", "Resources"),
      }) as Record<string, string>
    )[p] || get(p).title;
  const a = (p: string, label = title(p), c = "") =>
    `<a href="${url(p)}" class="${c}">${label}${c.includes("btn") || c === "row" ? arrow : ""}</a>`;
  const logo = a(
    "",
    '<img width="34" height="34" src="/esniva.svg" alt="">Esniva',
    "logo",
  );
  const cta = a("demo", t("Demo talep et", "Request a demo"), "btn");
  const rows = (paths: string[]) =>
    `<div class="rows">${paths.map((p) => a(p, get(p).title, "row")).join("")}</div>`;
  const homeTitle = t(
    "Ticaretin geleceğini mühendislikle şekillendiriyoruz.",
    "Engineering the Future of Commerce.",
  );
  const header = (
    path: string,
  ) => `<a class="skip" href="#main">${t("İçeriğe geç", "Skip to content")}</a>
${mode === "PRE_LAUNCH" ? `<div class="announcement" role="region" aria-label="${t("Duyuru", "Announcement")}" data-launch="${launch}">${a("launch", "<i></i>Esniva Platform &nbsp; / &nbsp; " + t("Lansman 1 Ocak 2027", "Launch January 1, 2027") + " " + arrow)}</div>` : ""}
<header><div class="shell nav">${logo}<nav id="nav" aria-label="${t("Ana menü", "Main menu")}">${Object.entries(
    groups,
  )
    .map(([p, links]) =>
      links.length
        ? `<details><summary>${title(p)}</summary><div class="mega"><div class="shell split"><div><b>${get(p).title}</b><p>${get(p).summary}</p>${a(p, t("Genel bakış", "Overview"), "btn")}</div>${rows(links)}${a("themes/aurel", image("aurel") + "AUREL ↗", "peek")}</div></div></details>`
        : a(p),
    )
    .join(
      "",
    )}${login ? `<a href="${esc(login)}">${t("Giriş yap", "Sign in")}</a>` : ""}</nav><div class="tools"><a class="lang" hreflang="${t("en", "tr")}" href="${url(path, !en)}"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="10" cy="10" r="9"/><ellipse cx="10" cy="10" rx="4" ry="9"/><path d="M1 10h18"/></svg>${t("EN", "TR")}</a>${cta}<button class="burger" aria-controls="nav" aria-expanded="false" aria-label="${t("Menü", "Menu")}">☰</button></div></div></header>`;
  const footer = `<footer><div class="shell"><div class="foot"><div>${logo}<p>${t("Dijital ticaret için yazılım geliştiriyoruz.", "Building software for digital commerce.")}</p></div>${Object.entries(
    groups,
  )
    .filter(([p]) => p !== "themes")
    .map(
      ([p, ls]) =>
        `<div><strong>${a(p)}</strong>${ls.map((l) => a(l, get(l).title)).join("")}</div>`,
    )
    .join("")}</div><div class="bottom">© Esniva Technologies ${a("themes")} ${
    !production
      ? pages
          .filter((x) => x.path.startsWith("legal/"))
          .map((x) => a(x.path))
          .join("")
      : ""
  }<button data-prefs>${t("Tercihler", "Preferences")}</button> ${a("launch", t("Bülten", "Newsletter"))}</div></div></footer>
<dialog><form method="dialog"><h2>${t("Analiz tercihleri", "Analytics preferences")}</h2><p>${t("İsteğe bağlı ölçümler varsayılan olarak kapalıdır. Bu sürümde sağlayıcı bağlı değildir.", "Optional analytics are off by default. This version has no provider.")}</p><button value="no">${t("Reddet", "Reject")}</button> <button class="btn" value="yes">${t("İzin ver", "Allow")}</button></form></dialog>`;
  const eyebrow = (s: string) => `<div class="eyebrow">${s}</div>`;
  const section = (label: string, heading: string, body: string, cls = "") =>
    `<section class="block ${cls}"><div class="shell">${eyebrow(label)}<h2>${heading}</h2>${body}</div></section>`;
  const cards = (list: Theme[]) =>
    `<div class="cards">${list.map((x) => `<a class="card" data-id="${x.id}" data-industry="${x[lang]}" href="${url("themes/" + x.id)}"><div class="pic">${image(x.id)}</div><h3>${x.name} ${arrow}</h3><p>${x[lang]}</p></a>`).join("")}</div>`;
  const posts = () =>
    `<div class="posts">${pages
      .filter((x) => x.path.startsWith("blog/"))
      .map((x, i) =>
        a(
          x.path,
          `${image(i ? "forma" : "aurel")}<h3>${x.title} ↗</h3><p>${x.summary}</p>`,
        ),
      )
      .join("")}</div>`;
  const modules = pages.filter((x) => x.path.startsWith("platform/"));
  const roadmap = (x: Page) =>
    x.path.startsWith("platform/") &&
    !["platform/catalog", "platform/storefront", "platform/security"].includes(
      x.path,
    );
  const tag = (x: Page) =>
    roadmap(x) ? t("Planlanıyor", "Planned") : t("Önizleme", "Preview");
  const ecosystem = () =>
    `<div class="eco">${modules.map((x, i) => a(x.path, `<small>0${i + 1} / ${tag(x)}</small><h3>${x.title} ${arrow}</h3><p>${x.summary}</p>`)).join("")}</div>`;
  const concept = (x: Page) =>
    `<div class="concept">${eyebrow(t("Konsept akış", "Concept flow"))}<h3>${x.title}</h3>${x.steps.map((s, i) => `<div class="line"><small>0${i + 1}</small> ${s}</div>`).join("")}</div>`;
  const tabs = () =>
    `<div class="tabs">${[
      "store-management",
      "catalog",
      "inventory",
      "orders",
      "customers",
      "themes",
    ]
      .map((key, i) => {
        const x = get(key === "themes" ? key : "platform/" + key);
        return `<button aria-pressed="${!i}" data-tab="t${i}">${[t("Panel", "Dashboard"), t("Ürünler", "Products"), t("Stok", "Inventory"), t("Siparişler", "Orders"), t("Müşteriler", "Customers"), title("themes")][i]}</button>`;
      })
      .join("")}</div>${[
      "store-management",
      "catalog",
      "inventory",
      "orders",
      "customers",
      "themes",
    ]
      .map((key, i) => {
        const x = get(key === "themes" ? key : "platform/" + key);
        return `<div id="t${i}" class="pair pane" ${i ? "hidden" : ""}><div><h3>${x.title}</h3><p>${x.summary}</p>${a(x.path, t("Ayrıntılar", "Details"), "btn")}</div>${i === 5 ? image("forma") : i === 1 ? image("voltex") : concept(x)}</div>`;
      })
      .join("")}`;
  const diagram = `<div class="diagram"><b>Esniva Storefront</b><div>${[t("Katalog", "Catalog"), t("Tema kaydı", "Registry"), t("Bileşenler", "Components")].map((s) => "<span>" + s + "</span>").join("")}</div></div>`;
  const dev = `<div class="pair"><div><p>${get("developers").summary}</p>${rows(groups.developers)}</div><pre><code>theme.manifest.json

${JSON.stringify({ id: "aurel", name: "AUREL", version: themes[0].version, compatibility: { foundation: themes[0].foundation, themeCode: "fashion", manifest: "provisional/1" } }, null, 2)}</code></pre></div>`;
  const final = `<section class="finish"><div class="shell"><h2>${t("Yeni adımınızı Esniva ile atın.", "Your next chapter starts with Esniva.")}</h2><div class="actions">${cta}${a("contact", t("Bize ulaşın", "Contact our team"), "btn light")}</div></div></section>`;
  const form = (key: string) =>
    `<form class="lead" data-kind="${key}" method="post" action="/requests"><p>${t("Önizleme • Gönderim kapalı. Yalnızca örnek verilerle alanları kontrol edin. Bilgiler kaydedilmez.", "Preview • Delivery disabled. Check fields with sample data only. Entries are not stored.")}</p>${fields[key].map((k) => `<label>${labels[k][Number(en)]}${["message", "needs"].includes(k) ? `<textarea required maxlength="1200" name="${k}"></textarea>` : `<input type="${k === "email" ? "email" : k === "website" ? "url" : k === "phone" ? "tel" : "text"}" name="${k}" maxlength="180" ${["phone", "current"].includes(k) ? "" : "required"}>`}</label>`).join("")}<input hidden name="trap" tabindex="-1" autocomplete="off"><label class="check"><input type="checkbox" required name="consent">${key === "newsletter" ? t("Bülten e-postaları almak istiyorum.", "I want to receive newsletter emails.") : t("Önizleme koşullarını okudum.", "I have read the preview conditions.")}</label><button class="btn">${t("Alanları kontrol et", "Validate fields")}</button><output role="status"></output></form>`;
  const stage = `<div class="stage" data-slides='${JSON.stringify(themes.map((x) => [x.id, x.name, x[lang]]))}'><div class="orbits"></div><a class="screen" href="${url("themes/aurel")}"><div class="chrome"><i></i><i></i><i></i><span>Esniva Storefront</span></div>${image("aurel", "desktop", true)}</a><div class="phone">${image("aurel", "mobile", true)}</div><div class="slider"><span aria-live="polite">01 / 10 &nbsp; · &nbsp; AUREL</span><button aria-label="${t("Önceki tema", "Previous theme")}">${arrow}</button><button aria-label="${t("Sonraki tema", "Next theme")}">${arrow}</button></div></div>`;
  function home() {
    return (
      `<section class="hero"><div class="shell duo"><div class="copy">${eyebrow(t("Dijital ticaret platformu", "Digital commerce platform"))}<h1>${homeTitle.slice(0, -1)}<em>.</em></h1><p>${get("").summary}</p><div class="actions">${a("platform", t("Platformu keşfet", "Explore the platform"), "btn")}${a("demo", t("Demo talep et", "Request a demo"), "btn light")}</div></div>${stage}</div></section>` +
      section(
        t("Ürün ekosistemi", "Product ecosystem"),
        t(
          "Mağazanızın tüm parçaları.",
          "Everything your commerce business needs.",
        ),
        ecosystem(),
      ) +
      section(
        "Esniva Platform",
        t("Mağazanız nasıl çalışır?", "How your store works"),
        tabs(),
        "soft",
      ) +
      section(
        "Esniva Storefront",
        t("Her sektörün vitrini farklı.", "A storefront for every industry."),
        cards(themes) +
          a("themes", t("Tüm temaları incele", "Explore all themes"), "btn"),
        "rail",
      ) +
      section(
        t("Teknoloji", "Technology"),
        t(
          "Büyümeye açık bir mimari.",
          "Built on engineering. Designed for scale.",
        ),
        `<div class="pair"><p>${get("technology").summary}</p>${diagram}</div>`,
        "dark",
      ) +
      section(
        title("solutions"),
        get("solutions").title,
        rows(groups.solutions),
      ) +
      section(
        title("developers"),
        t(
          "İşletmeler ve geliştiriciler için.",
          "Built for businesses. Engineered for developers.",
        ),
        dev,
        "soft",
      ) +
      section(
        get("platform/security").title,
        t("Önizlemenin sınırları", "Preview boundaries"),
        "<p>" +
          get("platform/security").summary +
          "</p>" +
          a("platform/security", t("Daha fazla bilgi", "Learn more"), "btn"),
      ) +
      section("Blog", get("blog").title, posts(), "soft") +
      final
    );
  }
  function body(x: Page) {
    const p = x.path;
    if (!p) return home();
    const th = themes.find((v) => p === "themes/" + v.id),
      parent = p.includes("/") ? p.split("/")[0] : "";
    const intro = `<div class="intro">${eyebrow(x.draft ? t("Taslak • onay bekliyor", "Draft • pending review") : p.startsWith("platform/") ? tag(x) : th ? "Storefront / Alpha" : "Esniva Technologies")}<h1>${x.title}</h1><p>${x.summary}</p></div>`;
    const start = `<div class="shell inside"><nav class="crumb" aria-label="${t("Sayfa yolu", "Breadcrumb")}">${a("", t("Ana sayfa", "Home"))} / ${parent && get(parent) ? a(parent) + " / " : ""}${x.title}</nav>`;
    let b = "";
    if (th)
      b = `<div class="pair detail"><div>${intro}<p>v${th.version} · Foundation ${th.foundation}</p><p>${t("Örnek verilerle önizleme. Üretim uyumluluğu doğrulanmadı.", "Sample data preview. Production compatibility is unverified.")}</p>${demo ? `<a class="btn" target="_blank" rel="noopener noreferrer" href="${esc(demo)}/Esniva.html?store=${th.id}#/${th.id}/${en ? "?lang=en" : ""}">${t("Canlı demoyu aç", "Open live demo")} ↗</a>` : ""}</div><div><div class="tabs"><button aria-pressed="true" data-tab="desk">${t("Masaüstü", "Desktop")}</button><button data-tab="mob" aria-pressed="false">${t("Mobil", "Mobile")}</button></div><div id="desk" class="pane">${image(th.id, "desktop", true)}</div><div hidden class="pane" id="mob">${image(th.id, "mobile")}</div></div></div>`;
    else if (p === "themes")
      b =
        intro +
        `<div class="filters"><input type="search" aria-label="${t("Tema ara", "Search themes")}" placeholder="${t("Tema ara", "Search themes")}"><select aria-label="${t("Sektör", "Industry")}"><option value="">${t("Tüm sektörler", "All industries")}</option>${themes.map((v) => "<option>" + v[lang] + "</option>").join("")}</select><output aria-live="polite"></output></div>` +
        cards(themes);
    else if (p === "platform") b = intro + tabs() + ecosystem();
    else if (p === "launch")
      b =
        intro +
        `<h2 data-count></h2><h3>${t("Lansman bülteni", "Launch newsletter")}</h3>` +
        form("newsletter");
    else if (Object.hasOwn(fields, p))
      b = '<div class="pair formpair">' + intro + form(p) + "</div>";
    else if (p === "blog") b = intro + posts();
    else if (parent === "blog")
      b = `<article>${intro}${image(p.endsWith("variants") ? "aurel" : "forma", "desktop", true)}${x.steps.map((s) => "<p>" + s + "</p>").join("")}${a("themes", title("themes"), "btn")}</article>`;
    else if (p === "developers" || p === "developers/documentation")
      b = intro + dev;
    else if (parent === "platform" || parent === "solutions") {
      const id =
        (
          {
            retail: "voltex",
            b2b: "axiom",
            "growing-business": "nexora",
            agencies: "forma",
            catalog: "voltex",
          } as Record<string, string>
        )[p.split("/")[1]] || "aurel";
      b = `<div class="pair">${intro}${roadmap(x) ? concept(x) : p.endsWith("security") ? diagram : image(id, "desktop", true)}</div>${roadmap(x) ? "" : `<div class="steps">${x.steps.map((s, i) => "<h3>0" + (i + 1) + " / " + s + "</h3>").join("")}</div>`}<details class="faq"><summary>${t("Bugün neleri deneyebilirim?", "What can I try today?")}</summary><p>${t("Tema demosunda katalog, arama ve örnek sepet çalışır. Canlı ödeme veya sistem bağlantısı kurulmaz.", "Catalog, search and cart are available in preview. Live payments and system connections are disabled.")}</p></details>${a("themes/" + id, t("Örnek mağazayı incele", "Explore a sample store"), "btn")}`;
    } else if (p === "brand")
      b =
        intro +
        '<div class="concept">' +
        logo +
        '</div><a download href="/esniva.svg">SVG ↓</a>';
    else if (p === "technology")
      b =
        intro +
        diagram +
        rows(["developers/documentation", "platform/security"]);
    else if (p === "vision") b = intro + cards(themes.slice(0, 3));
    else if (p === "help")
      b = intro + rows(["themes", "developers/documentation", "contact"]);
    else if (p === "changelog") b = intro + rows(["themes/aurel", "themes"]);
    else if (p === "pricing") b = intro + rows(["platform", "themes"]);
    else if (p === "developers/integrations")
      b = intro + rows(["platform/integrations", "developers/documentation"]);
    else
      b =
        intro +
        (groups[p] ? rows(groups[p]) : a("", t("Ana sayfa", "Home"), "btn"));
    return (
      start +
      b +
      "</div>" +
      (system.test(p) || x.draft || Object.hasOwn(fields, p) || p === "launch"
        ? ""
        : final)
    );
  }
  for (const x of pages) {
    if (
      !x.title ||
      !x.summary ||
      pages.filter((v) => v.path === x.path).length !== 1
    )
      throw Error(x.path);
    const path = url(x.path),
      canonical = domain + path,
      heading = x.path
        ? x.title + " | Esniva Technologies"
        : "Esniva Technologies | " + homeTitle;
    const robot =
      production &&
      !system.test(x.path) &&
      process.env.INDEX_APPROVED === "yes";
    if (!system.test(x.path) && !x.draft) map.push(canonical);
    const meta = [
      ["tr-TR", url(x.path, false)],
      ["en-US", url(x.path, true)],
      ["x-default", url(x.path, false)],
    ]
      .map(
        ([l, u]) =>
          `<link rel="alternate" hreflang="${l}" href="${domain + u}">`,
      )
      .join("");
    const schema = {
      "@context": "https://schema.org",
      "@type": x.path.startsWith("blog/")
        ? "Article"
        : x.path
          ? "WebPage"
          : "Organization",
      name: x.title,
      url: canonical,
      ...(!x.path
        ? { logo: domain + "/esniva.svg" }
        : {
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [domain + url(""), canonical].map((item, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item,
                name: i ? x.title : "Esniva",
              })),
            },
          }),
    };
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(heading)}</title><meta name="description" content="${esc(x.summary)}"><meta name="robots" content="${robot ? "index,follow" : "noindex,nofollow"}"><link rel="canonical" href="${canonical}">${meta}<meta property="og:title" content="${esc(heading)}"><meta property="og:description" content="${esc(x.summary)}"><meta property="og:url" content="${canonical}"><meta property="og:type" content="website"><meta property="og:image" content="${domain}/images/${x.path.startsWith("themes/") ? x.path.split("/")[1] : "aurel"}-desktop.webp"><link rel="icon" href="/esniva.svg"><link rel="stylesheet" href="/${css}"><script type="application/ld+json">${JSON.stringify(schema)}</script><script defer src="/${js}"></script></head><body data-stage="${production ? "production" : "preview"}" data-path="${x.path}">${header(x.path)}<main id="main">${x.path ? body(x).replaceAll("<h3>", '<h2 class="subhead">').replaceAll("</h3>", "</h2>") : body(x)}</main>${footer}</body></html>`;
    const file = out + path.replace(/\/$/, "") + "/index.html";
    mkdirSync(file.slice(0, -11), { recursive: true });
    writeFileSync(file, html);
  }
}
writeFileSync(
  out + "/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    map.map((x) => "<url><loc>" + x + "</loc></url>").join("") +
    "</urlset>",
);
writeFileSync(
  out + "/robots.txt",
  "User-agent: *\n" +
    (production && process.env.INDEX_APPROVED === "yes"
      ? "Allow: /"
      : "Disallow: /") +
    "\nSitemap: " +
    domain +
    "/sitemap.xml",
);
console.log(mode, map.length, "public routes");
