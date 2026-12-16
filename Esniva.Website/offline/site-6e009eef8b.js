const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  tr = document.documentElement.lang === "tr",
  t = (a, b) => (tr ? a : b);
const page = document.body.dataset.path;
function event(name) {
  try {
    if (
      document.body.dataset.stage === "production" &&
      localStorage.getItem("esniva-analytics") === "yes"
    )
      window.esnivaAnalytics?.({ name, page });
  } catch {}
}
event("page_viewed");
if (page.startsWith("platform")) event("product_viewed");
if (page.startsWith("themes/")) event("theme_viewed");
$(".lang").onclick = () => event("language_changed");
all(".btn").forEach((a) =>
  a.addEventListener("click", () =>
    event(a.target ? "theme_preview_opened" : "cta_clicked"),
  ),
);
const dialog = $("dialog");
$("[data-prefs]").onclick = () => {
  dialog.returnValue = "";
  dialog.showModal();
};
dialog.onclose = () => {
  try {
    if (dialog.returnValue)
      localStorage.setItem("esniva-analytics", dialog.returnValue);
  } catch {}
};
const nav = $("#nav"),
  burger = $(".burger");
function menu(v) {
  burger.setAttribute("aria-expanded", v);
  nav.classList.toggle("open", v);
  burger.textContent = v ? "×" : "☰";
}
burger.onclick = () => {
  menu(!nav.classList.contains("open"));
  if (nav.classList.contains("open")) nav.querySelector("summary").focus();
};
function shut(except) {
  all("#nav details").forEach((d) => {
    if (d !== except) d.open = false;
  });
}
all("#nav summary").forEach((s) => (s.onclick = () => shut(s.parentNode)));
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) {
    shut();
    menu(false);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const active = $("#nav details[open] summary");
    if (active) {
      shut();
      active.focus();
    } else if (nav.classList.contains("open")) {
      menu(false);
      burger.focus();
    }
  }
});
nav.onfocusout = (e) => {
  if (e.relatedTarget && !nav.contains(e.relatedTarget)) shut();
};
const bar = $("[data-launch]");
if (bar) {
  const tick = () => {
    const ms = Date.parse(bar.dataset.launch) - Date.now();
    if (ms <= 0) {
      bar.hidden = true;
      if ($("[data-count]")) $("[data-count]").hidden = true;
      return;
    }
    if ($("[data-count]"))
      $("[data-count]").textContent =
        Math.floor(ms / 86400000) +
        t(" gün ", " days ") +
        Math.floor((ms / 3600000) % 24) +
        t(" saat ", " hours ") +
        Math.floor((ms / 60000) % 60) +
        t(" dakika", " minutes");
  };
  tick();
  setInterval(tick, 30000);
}
const stage = $(".stage");
if (stage) {
  const slides = JSON.parse(stage.dataset.slides);
  let i = 0;
  all(".slider button").forEach(
    (b, n) =>
      (b.onclick = () => {
        i = (i + (n ? 1 : -1) + slides.length) % slides.length;
        const [id, name] = slides[i];
        for (const [sel, size] of [
          [".screen", "desktop"],
          [".phone", "mobile"],
        ]) {
          const img = $(sel + " img");
          img.alt = name;
          img.src = (tr ? "./images/" : "../images/") + id + "-" + size + ".webp";
        }
        $(".screen").href = "./themes/" + id + "/index.html";
        $(".slider span").textContent =
          String(i + 1).padStart(2, "0") +
          " / " +
          slides.length +
          "   ·   " +
          name;
      }),
  );
}
all("[data-tab]").forEach(
  (b) =>
    (b.onclick = () => {
      all("[data-tab]").forEach((el) =>
        el.setAttribute("aria-pressed", el === b),
      );
      all(".pane").forEach((el) => (el.hidden = el.id !== b.dataset.tab));
      if (page.startsWith("themes/")) event("theme_preview_opened");
    }),
);
if ($(".filters")) {
  const norm = (v) =>
    v
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replaceAll("ı", "i");
  const apply = () => {
    let count = 0;
    const industry = $("select").value;
    all(".card").forEach((c) => {
      c.hidden =
        !!(industry && c.dataset.industry !== industry) ||
        !norm(c.textContent + " " + c.dataset.id).includes(
          norm($(".filters input").value.trim()),
        );
      if (!c.hidden) count++;
    });
    $(".filters output").textContent = count
      ? count + t(" tema", " themes")
      : t("Eşleşme yok. Aramayı temizleyin.", "No matches. Clear your search.");
  };
  $(".filters").oninput = apply;
  apply();
}
all(".lead").forEach((f) => {
  const kind = f.dataset.kind,
    out = f.querySelector("output");
  if (kind === "demo")
    f.addEventListener("input", () => event("demo_form_started"), {
      once: true,
    });
  f.onsubmit = async (e) => {
    e.preventDefault();
    if (location.protocol === "file:") {
      out.textContent = t(
        "Sunucu doğrulaması için yerel sunucuyu başlatın.",
        "Start the local server for validation.",
      );
      return;
    }
    const data = Object.fromEntries(new FormData(f));
    data.consent = data.consent === "on";
    try {
      const r = await fetch("/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Preview": "validate",
        },
        body: JSON.stringify({ kind, data }),
      });
      out.textContent =
        r.status === 200
          ? t(
              "Alanlar geçerli. Gönderim kapalı, kayıt oluşturulmadı.",
              "Fields valid. Delivery is disabled. No record created.",
            )
          : r.status === 422
            ? t(
                "Lütfen alanları kontrol edin. Web adresi https ile başlamalıdır.",
                "Check your entries. Website URLs must use https.",
              )
            : t("Daha sonra yeniden deneyin.", "Please retry later.");
    } catch {
      out.textContent = t(
        "Yerel sunucuya bağlanılamadı.",
        "Local server unavailable.",
      );
    }
  };
});
