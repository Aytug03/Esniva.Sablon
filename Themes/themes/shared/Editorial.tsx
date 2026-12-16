import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Link, Photo, useShop } from "./shop";
import { DemoNote, PageTitle, useDate } from "./FlowState";
import { serviceCopy } from "./serviceCopy";

const stories: Record<string, [string, string]> = {
  aurel: [
    "Bir ceketi omuzlarından, bir eteği adım atarken nasıl hareket ettiğinden tanırız. Sezon seçkilerimizi aynı gardıropta yıllarca yan yana durabilecek parçalar etrafında kuruyoruz.",
    "We get to know a jacket by its shoulders and a skirt by its movement. Our seasonal edits bring together pieces that can share a wardrobe for years.",
  ],
  voltex: [
    "Bir cihazın gün içinde kapladığı yer, ölçülerinden fazlasını anlatır. Seçkimizi kurarken masadaki bağlantılardan yolda gereken pil ömrüne kadar günlük ayrıntıları karşılaştırıyoruz.",
    "A device’s place in your day tells you more than its size. We compare the everyday details that matter, from desk connections to the battery life you need on the road.",
  ],
  forma: [
    "Bir odanın kimi zaman ihtiyacı olan tek şey, ışığı doğru yerde karşılayan bir yüzey. Mobilyaları seçerken dokunun, ölçünün ve boşluğun birlikte nasıl çalıştığına bakıyoruz.",
    "Sometimes a room needs just one surface that catches the light in the right place. Our furniture selection starts with the relationship between texture, scale and empty space.",
  ],
  lumea: [
    "Banyo rafında tuttuğumuz her ürünün bir işi var. Seçkilerimizi sabahın ilk temizliğinden akşamın son bakım adımına kadar dokular ve kullanım sırası üzerinden düzenliyoruz.",
    "Everything on our bathroom shelf has a role. We organise our edits around texture and application, from the first cleanse of the morning to the last step at night.",
  ],
  verdant: [
    "Haftanın alışverişini planlarken mutfaktan başlıyoruz. Sofraya hemen gelecekleri ve kilerde bekleyebilecekleri ayrı düşünerek farklı paket seçeneklerini bir araya getiriyoruz.",
    "A weekly shop begins in the kitchen. We think about what goes straight to the table and what keeps in the pantry, then bring together pack sizes for both.",
  ],
  velora: [
    "Bir takının hikâyesi, onu hediye ettiğiniz gün başlayabilir. Taşın ışığı, metalin tonu ve parçanın elde bıraktığı his seçkilerimize yön veriyor.",
    "The story of a piece may begin on the day you give it away. The light in a stone, the tone of the metal and the weight in your palm guide our selection.",
  ],
  stride: [
    "Bir parkurun başı ve sonu aynı havada geçmeyebilir. Şehirdeki kısa koşulardan uzun doğa yürüyüşlerine kadar her rota için katmanları ve ekipmanı birlikte düşünüyoruz.",
    "A trail can end in very different weather from where it starts. We pair layers and equipment for the route, from short city runs to long hikes.",
  ],
  "little-bloom": [
    "Çocuk büyürken oyun da şekil değiştirir. Ailelerin bir sonraki oyunu seçmesini kolaylaştırmak için ürünleri yaş aralığına ve oyun biçimine göre bir araya getiriyoruz.",
    "Play changes as children grow. We group products by age and type of activity to help families choose what to try together next.",
  ],
  nexora: [
    "Alışveriş listeleri tek bir kategoriye sığmıyor. Evde, işte ve yolda kullanılan parçaları aynı yerde karşılaştırabilmeniz için ürünleri kullanım alanına göre düzenliyoruz.",
    "Shopping lists rarely fit into a single category. We arrange everyday items by use so you can compare options for home, work and travel in one place.",
  ],
  axiom: [
    "Satın alma ekiplerinin aynı ürünü tekrar bulmasını kolaylaştırmak için katalog satırlarını ürün kodu, teknik değer ve asgari sipariş adedi etrafında düzenliyoruz.",
    "For repeat procurement, every catalogue line puts the item code, technical values and minimum order quantity together so teams can identify the same part again.",
  ],
};

export function About() {
  const { t, id, name, catalog } = useShop();
  const story = stories[id];
  return (
    <section className="fl-identity">
      <Photo image={2} campaign alt="" sizes="(min-width: 880px) 45vw, 100vw" />
      <div className="fl-stack">
        <span className="eyebrow">{name}</span>
        <h1>{t("Hakkımızda", "About us")}</h1>
        <p className="fl-intro">
          {story ? t(...story) : catalog.articles[0]?.intro}
        </p>
        <div className="fl-actions">
          <Link className="btn" to="/products">
            {t("Ürünleri keşfet", "Explore products")}{" "}
            <ArrowRight size={17} aria-hidden />
          </Link>
          <Link className="fl-rule" to="/blog">
            {t("Yazılar", "Journal")}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Journal() {
  const { catalog, t, name } = useShop();
  return (
    <>
      <PageTitle extra={<span className="eyebrow">{name}</span>}>
        {t("Yazılar", "Journal")}
      </PageTitle>
      <div className="fl-posts">
        {catalog.articles.map((article, index) => (
          <article key={index}>
            <Link to={"/blog/" + index}>
              <Photo
                image={article.image}
                campaign
                alt=""
                sizes="(min-width: 760px) 35vw, 100vw"
              />
              <h2>{article.title}</h2>
              <p>{article.intro}</p>
              <span className="fl-rule">
                {t("Yazıyı oku", "Read story")}{" "}
                <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}

export function Article({ index }: { index: number }) {
  const { t, catalog, name } = useShop();
  const article = catalog.articles[index];
  const date = useDate();
  if (!article) return null;
  const iso = "2026-11-" + String(20 - index).padStart(2, "0");
  return (
    <article className="fl-article">
      <div className="fl-copy">
        <span className="eyebrow">
          {name} · <time dateTime={iso}>{date(iso)}</time>
        </span>
        <h1>{article.title}</h1>
        <p className="fl-intro">{article.intro}</p>
      </div>
      <Photo
        image={article.image}
        campaign
        alt=""
        sizes="(min-width: 1100px) 1080px, 100vw"
      />
      <div className="fl-copy">
        {article.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <div className="fl-actions">
          <Link to="/blog" className="fl-rule">
            {t("Tüm yazılar", "All stories")}
          </Link>
          <Link to="/products" className="btn">
            {t("Ürünleri keşfet", "Explore products")}{" "}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Contact() {
  const { t, name } = useShop();
  const [done, setDone] = useState(false);
  return (
    <div className="fl-pair fl-contact">
      <section className="fl-stack">
        <span className="eyebrow">{name}</span>
        <h1>{t("İletişim", "Contact us")}</h1>
        <p className="fl-intro">
          {t(
            "Ürün seçimi, teslimat veya iadeyle ilgili bir sorunuz mu var? Önce sık sorulan sorulara göz atabilirsiniz.",
            "Have a question about a product, delivery or return? Our frequently asked questions are a good place to start.",
          )}
        </p>
        <Link className="fl-rule" to="/faq">
          {t("Sık sorulan sorular", "Frequently asked questions")}{" "}
          <ArrowRight size={17} aria-hidden />
        </Link>
      </section>
      <form
        className="fl-form fl-panel"
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
        onInput={() => setDone(false)}
      >
        <DemoNote>
          {t(
            "Örnek bilgiler kullanın. Mesaj gönderilmez.",
            "Use sample details. No message is sent.",
          )}
        </DemoNote>
        <label>
          {t("E-posta", "Email")}
          <input
            required
            autoComplete="off"
            type="email"
            maxLength={254}
            placeholder="deniz@example.com"
          />
        </label>
        <label>
          {t("Konu", "Subject")}
          <select>
            <option>{t("Ürün bilgisi", "Product enquiry")}</option>
            <option>{t("Teslimat", "Delivery")}</option>
            <option>{t("İade", "Returns")}</option>
          </select>
        </label>
        <label>
          {t("Mesaj", "Message")}
          <textarea
            required
            minLength={3}
            maxLength={1400}
            rows={5}
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim().length >= 3
                  ? ""
                  : t(
                      "En az üç karakter yazın.",
                      "Enter at least three characters.",
                    ),
              )
            }
          />
        </label>
        <button type="submit" className="btn">
          {t("Mesajı kontrol et", "Check message")}
          <ArrowRight aria-hidden size={16} />
        </button>
        {done && (
          <p role="status">
            {t(
              "Form hazır. Bu demoda mesajınız iletilmedi.",
              "The form is ready. Your message was not sent in this demo.",
            )}
          </p>
        )}
      </form>
    </div>
  );
}

export function Service({
  kind,
}: {
  kind: keyof ReturnType<typeof serviceCopy>;
}) {
  const { t } = useShop();
  const titles = {
    faq: t("Sık sorulan sorular", "Frequently asked questions"),
    privacy: t("Gizlilik politikası", "Privacy policy"),
    terms: t("Kullanım koşulları", "Terms and conditions"),
    shipping: t("Teslimat ve iade", "Shipping and returns"),
  };
  return (
    <section className="fl-copy">
      <h1>{titles[kind]}</h1>
      {kind !== "faq" && (
        <DemoNote>
          {t(
            "Bu örnek metin yayın öncesi mağaza onayı bekliyor.",
            "This sample text awaits merchant approval before publication.",
          )}
        </DemoNote>
      )}
      {serviceCopy(t)[kind].map(([title, body]) =>
        kind === "faq" ? (
          <details key={title}>
            <summary>
              {title}
              <Plus size={18} aria-hidden />
            </summary>
            <p>{body}</p>
          </details>
        ) : (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ),
      )}
      <Link to="/contact" className="fl-rule">
        {t("İletişim", "Contact us")} <ArrowRight size={16} aria-hidden />
      </Link>
    </section>
  );
}
