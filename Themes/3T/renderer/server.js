import { renderToString } from "react-dom/server";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronRight, Expand, Heart, LayoutGrid, Menu, Minus, Plus, Rows2, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// demo.ts
var tenant = {
	key: "esniva.3t.demo.v1",
	brand: "Turan Takı Toka",
	accent: "#702d3f",
	min: 75e3,
	pack: 10,
	tiers: [
		[10, 10990],
		[50, 8990],
		[100, 6990]
	],
	tax: true
};
var groups = [
	"Küpeler",
	"Kolyeler",
	"Bileklikler",
	"Yüzükler",
	"Saç Tokaları",
	"Broşlar",
	"İnci Kolyeler",
	"Saç İğneleri",
	"Zincirler",
	"Takı Setleri"
];
var pictures = [
	[
		10,
		11,
		12,
		13,
		14
	],
	[
		5,
		6,
		7,
		8,
		9
	],
	[
		15,
		16,
		17,
		18,
		19
	],
	[
		0,
		1,
		2,
		3,
		4
	],
	[23, 21],
	[
		20,
		21,
		24
	],
	[
		25,
		26,
		27,
		28,
		29
	],
	[22],
	[
		15,
		5,
		8,
		9
	],
	[
		11,
		12,
		10
	]
];
var names = "Tektaş|Işıltılı Sıra|Zümrüt Tonlu|Pembe Altın Tonlu|Gece Mavisi|Kristal Damla|Madalyon|Vişne Taşlı|Kutup Yıldızı|Kalp|Halka|İnci|Damla|Burgu|Yeşil Kristal|Oval Zincir|Saten Dokulu|Kristal Sıra|İnce Çember|İnci Dizisi|Zeytin Dalı|Çiçek|Tek İnci|Fiyonk|Güneş|Klasik İnci|Barok İnci|Antrasit|Çift Sıra|İnci Uçlu".split("|");
var type = [
	"Küpe",
	"Kolye",
	"Bileklik",
	"Yüzük",
	"Toka",
	"Broş",
	"Kolye",
	"Saç İğnesi",
	"Zincir",
	"Küpe ve Kolye Seti"
];
var collections = [
	"Gün Işığı",
	"İnci Hikâyesi",
	"Gece Parıltısı"
];
var series = (n, f) => Array.from({ length: n }, (_, i) => f(i));
var products = series(100, (i) => {
	const g = i % 10, j = Math.floor(i / 10), img = pictures[g][j % pictures[g].length], id = "3T-" + String(i + 1).padStart(3, "0");
	const color = [
		16,
		21,
		23,
		27
	].includes(img) ? "Gümüş" : [
		11,
		19,
		22,
		25,
		26,
		28
	].includes(img) ? "İnci beyazı" : "Altın";
	const material = [
		11,
		19,
		22,
		25,
		26,
		27,
		28,
		29
	].includes(img) ? "Cam inci" : "Pirinç";
	return {
		id,
		name: [
			"Lina",
			"Mira",
			"Ada",
			"İris",
			"Duru",
			"Vera",
			"Lara",
			"Ela",
			"Alin",
			"Sena"
		][j] + " " + names[img] + " " + type[g],
		slug: id.toLowerCase() + "-" + type[g].toLocaleLowerCase("tr").normalize("NFD").replace(/ı/g, "i").replace(/[^a-z ]/g, "").replaceAll(" ", "-"),
		g,
		img,
		color,
		material,
		collection: material === "Cam inci" ? 1 : i % 2 ? 2 : 0,
		description: [
			"Yüzü çerçeveleyen bu çift, toplu saçla öne çıkar.",
			"Açık yakalarda tek başına veya kısa zincirlerle katmanlı kullanın.",
			"Bileğinizde sade bir vurgu için saatinizle eşleştirin.",
			"Tek başına ya da ince halkalarla birlikte kullanın.",
			"Yarım toplu saçlarda tokayı ensenin hemen üzerine yerleştirin.",
			"Ceket yakasında veya fular üzerinde kullanın.",
			"İnci dokusunu düz renk bir bluzla öne çıkarın.",
			"Topuzun kenarına yerleştirerek inci detayını görünür kılın.",
			"Farklı uzunlukta zincirlerle kendi katmanınızı oluşturun.",
			"Uyumlu kolye ve küpeleri birlikte ya da ayrı kullanın."
		][g],
		video: ""
	};
});
var variants = products.flatMap((p, i) => series(2, (k) => {
	const stock = i % 17 === 16 ? 0 : 220 + i + k;
	return {
		id: p.id + (k ? "-B" : "-A"),
		price: 14990 + i % 6 * 2e3 + k * 1e3,
		currency: "TRY",
		inStock: !!stock,
		stock,
		p,
		size: [
			["18 mm", "24 mm"],
			["40 cm", "45 cm"],
			["16 cm", "18 cm"],
			["12 numara", "14 numara"]
		][p.g]?.[k] ?? (p.g === 6 || p.g >= 8 ? ["42 cm", "48 cm"][k] : ["5 cm", "7 cm"][k])
	};
}));
function seed() {
	return {
		stock: Object.fromEntries(variants.map((v) => [v.id, v.stock])),
		prices: Object.fromEntries(variants.map((v) => [v.id, v.price])),
		tiers: tenant.tiers,
		min: tenant.min,
		pack: tenant.pack,
		cart: {},
		fav: [],
		seen: [],
		business: false,
		company: "",
		approved: false,
		newsletter: false,
		analytics: false,
		accent: tenant.accent,
		groups: [...groups],
		campaigns: series(10, (i) => ({
			title: [
				"Yeni sezon seçkisi",
				"İnci koleksiyonu",
				"Bayi kataloğu",
				"Gün ışığı",
				"Gece seçkisi",
				"Yeni tokalar",
				"Zincirler",
				"Halka küpeler",
				"İkili setler",
				"İnci iğneler"
			][i],
			active: i === 0
		})),
		customers: series(30, (i) => "Demo Müşteri " + (i + 1)),
		dealers: series(5, (i) => "Örnek Bayi " + (i + 1)),
		orders: series(50, (i) => ({
			id: "D-" + (50 - i),
			owner: i < 5 ? "Örnek Bayi " + (i + 1) : "Demo Müşteri " + (1 + i % 30),
			cart: { [variants[i].id]: i < 5 ? 10 : 1 },
			total: i < 5 ? (variants[i].price - 4e3) * 10 : variants[i].price,
			status: "Örnek kayıt",
			note: ""
		})),
		coupon: false,
		profile: "Demo Müşteri 1",
		address: "",
		hero: 0
	};
}
function price(s, id, n) {
	const tier = s.business ? s.tiers.filter(([q]) => q <= n).at(-1) : void 0;
	return tier ? Math.max(1, s.prices[id] + tier[1] - 14990) : s.prices[id];
}
function quote(s, cart = s.cart) {
	const lines = Object.entries(cart).map(([id, n]) => {
		const v = variants.find((x) => x.id === id);
		if (!v || !Number.isSafeInteger(n) || n < 1) throw Error("SKU veya adet geçersiz");
		return {
			v,
			n,
			unit: price(s, id, n)
		};
	});
	const subtotal = lines.reduce((a, l) => a + l.n * l.unit, 0);
	const total = s.coupon && !s.business ? Math.round(subtotal * .9) : subtotal;
	return {
		lines,
		total,
		error: !lines.length ? "Sepet boş" : lines.some((l) => l.n > s.stock[l.v.id]) ? "Stok yetersiz" : s.business && lines.some((l) => l.n % s.pack) ? "Paket katlarını kullanın" : s.business && total < s.min ? "Minimum sepet tutarına ulaşın" : ""
	};
}
var money = (n) => new Intl.NumberFormat("tr-TR", {
	style: "currency",
	currency: "TRY"
}).format(n / 100);
function submit(s, note, offer = false) {
	const { lines, total, error } = quote(s);
	if (error) throw Error(error);
	const stock = { ...s.stock };
	if (!offer) for (const l of lines) stock[l.v.id] -= l.n;
	const order = {
		id: "D-" + (s.orders.length + 1),
		cart: s.cart,
		owner: s.business ? s.approved ? s.company : s.dealers[0] : s.customers[0],
		total,
		status: offer ? "Teklif taslağı" : "Ödeme bekliyor",
		note
	};
	return {
		...s,
		stock,
		orders: [order, ...s.orders],
		cart: {},
		coupon: false
	};
}
// App.tsx
var url = (g) => "#katalog?g=" + g;
var detail = (p) => "#urun/" + p.slug;
var pic = (p) => "p" + p.img + ".webp";
var pr = (id) => products.find((p) => p.id === id);
var lower = (s) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ı", "i");
var slides = [
	[
		"İnce bir",
		"dokunuş.",
		"model.webp"
	],
	[
		"Işığın",
		"izinde.",
		"c1.webp"
	],
	[
		"Zincirin",
		"ritmi.",
		"c2.webp"
	]
];
function data(e) {
	e.preventDefault();
	return Object.fromEntries(new FormData(e.currentTarget));
}
function Logo() {
	return /* @__PURE__ */ jsxs("a", {
		className: "logo",
		href: "#ana",
		children: ["3T", /* @__PURE__ */ jsx("small", { children: "TURAN TAKI TOKA" })]
	});
}
function Link({ href, children }) {
	return /* @__PURE__ */ jsxs("a", {
		className: "cta",
		href,
		children: [children, /* @__PURE__ */ jsx(ArrowRight, { size: 18 })]
	});
}
function App() {
	const [closeUp, crop] = useState(false);
	const [s, set] = useState(seed), [route, routeTo] = useState("ana"), [modal, open] = useState(""), [slide, show] = useState(0), [index, select] = useState(0), [qty, count] = useState(1), [term, search] = useState(""), [notice, say] = useState(""), [ready, readySet] = useState(false), [list, toggleList] = useState(false), [limit, more] = useState(12), [sku, choose] = useState(variants[0].id), [zoom, magnify] = useState(false);
	const dialog = useRef(null);
	const patch = (x) => set((prev) => ({
		...prev,
		...x
	}));
	const [path, query] = route.split("?"), params = new URLSearchParams(query), get = (key) => params.get(key) || "";
	const p = products.find((x) => path === "urun/" + x.slug) ?? products[0], step = s.business ? s.pack : 1;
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
		if (ready) try {
			localStorage.setItem(tenant.key, JSON.stringify(s));
		} catch {
			say("Bu oturum kaydedilemiyor.");
		}
	}, [ready, s]);
	useEffect(() => {
		count(step);
		if (path.startsWith("urun/")) set((a) => ({
			...a,
			seen: [p.id, ...a.seen.filter((x) => x !== p.id)].slice(0, 5)
		}));
	}, [
		path,
		p,
		step
	]);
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
	const group = get("g"), title = group ? s.groups[Number(group)] : get("c") ? collections[Number(get("c"))] : get("q") ? "Arama sonuçları" : get("y") ? "Yeni gelenler" : "Koleksiyon";
	useEffect(() => {
		document.title = (path === "katalog" ? title : path.startsWith("urun/") ? p.name : path === "ana" ? "Turan Takı Toka" : path) + " | 3T Demo";
	}, [
		path,
		title,
		p
	]);
	const basket = quote(s), active = variants.find((v) => v.id === sku), owner = s.business ? s.approved ? s.company : s.dealers[0] : s.customers[0];
	function add(cart) {
		const next = { ...s.cart };
		for (const [id, n] of Object.entries(cart)) next[id] = (next[id] || 0) + n;
		try {
			if (quote(s, next).lines.some((l) => l.n > s.stock[l.v.id])) return say("İstenen miktar stokta yok.");
			patch({ cart: next });
			open("Sepetim");
		} catch {
			say("SKU ve adedi kontrol edin.");
		}
	}
	function favorite(x) {
		const on = s.fav.includes(x.id);
		return /* @__PURE__ */ jsx("button", {
			className: "fav",
			"aria-label": x.name + " favori",
			"aria-pressed": on,
			onClick: () => patch({ fav: on ? s.fav.filter((i) => i !== x.id) : [...s.fav, x.id] }),
			children: /* @__PURE__ */ jsx(Heart, {
				size: 19,
				fill: on ? "currentColor" : "none"
			})
		});
	}
	function cards(items, rows = false) {
		return items.length ? /* @__PURE__ */ jsx("div", {
			className: "grid " + (rows ? "rows" : ""),
			children: items.map((x) => {
				const v = variants.find((a) => a.p === x);
				return /* @__PURE__ */ jsxs("article", { children: [/* @__PURE__ */ jsxs("div", {
					className: "photo",
					children: [
						/* @__PURE__ */ jsx("a", {
							href: detail(x),
							children: /* @__PURE__ */ jsx("img", {
								loading: "lazy",
								src: pic(x),
								alt: x.name
							})
						}),
						products.indexOf(x) < 12 && /* @__PURE__ */ jsx("small", { children: "YENİ" }),
						favorite(x),
						/* @__PURE__ */ jsx("button", {
							className: "quick",
							onClick: () => {
								choose(v.id);
								open("Hızlı inceleme");
							},
							children: "Hızlı inceleme"
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "desc",
					children: [
						/* @__PURE__ */ jsx("a", {
							href: detail(x),
							children: x.name
						}),
						/* @__PURE__ */ jsxs("p", { children: [
							money(price(s, v.id, step)),
							" ",
							s.business ? " / adet" : ""
						] }),
						/* @__PURE__ */ jsxs("small", { children: [
							x.color,
							" · 2 ölçü · ",
							s.stock[v.id] ? "Stokta" : "Tükendi"
						] }),
						/* @__PURE__ */ jsx("button", {
							disabled: !s.stock[v.id],
							"aria-label": x.name + " sepete ekle",
							onClick: () => add({ [v.id]: step }),
							children: /* @__PURE__ */ jsx(Plus, { size: 18 })
						})
					]
				})] }, x.id);
			})
		}) : /* @__PURE__ */ jsxs("p", { children: ["Ürün bulunamadı. ", /* @__PURE__ */ jsx("a", {
			href: "#katalog",
			children: "Tümünü gör →"
		})] });
	}
	function section(label, items, href = "#katalog") {
		return /* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsxs("div", {
			className: "line",
			children: [/* @__PURE__ */ jsx("h2", { children: label }), /* @__PURE__ */ jsxs("a", {
				href,
				children: ["Tümünü gör ", /* @__PURE__ */ jsx(ArrowRight, { size: 17 })]
			})]
		}), cards(items)] });
	}
	const nav = /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("a", {
			href: "#katalog?y=1",
			children: "Yeni Gelenler"
		}),
		/* @__PURE__ */ jsxs("button", {
			onClick: () => open("Kategoriler"),
			children: ["Takı ", /* @__PURE__ */ jsx("span", { children: "⌄" })]
		}),
		/* @__PURE__ */ jsx("a", {
			href: url(4),
			children: "Saç Aksesuarları"
		}),
		/* @__PURE__ */ jsx("a", {
			href: "#koleksiyonlar",
			children: "Koleksiyonlar"
		}),
		/* @__PURE__ */ jsx("a", {
			className: "wine",
			href: "#bayi",
			children: "Toptan Satış"
		})
	] });
	const home = path === "ana" && /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "hero",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "intro",
				children: [
					/* @__PURE__ */ jsx("small", {
						className: "kicker",
						children: "YENİ SEZON \xA0 / \xA0 2027"
					}),
					/* @__PURE__ */ jsxs("h1", { children: [
						slides[slide][0],
						/* @__PURE__ */ jsx("br", {}),
						/* @__PURE__ */ jsx("em", { children: slides[slide][1] })
					] }),
					/* @__PURE__ */ jsx("p", { children: "Gündelik stilinize eşlik eden takılar ve saç aksesuarlarıyla kendi imzanızı yaratın." }),
					/* @__PURE__ */ jsx(Link, {
						href: slide ? url(slide) : "#katalog",
						children: "Koleksiyonu keşfet"
					}),
					/* @__PURE__ */ jsx("a", {
						className: "under",
						href: "#bayi",
						children: "Toptan alışveriş"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "slides",
						children: [
							/* @__PURE__ */ jsx("button", {
								"aria-label": "Önceki",
								onClick: () => show((slide + 2) % 3),
								children: /* @__PURE__ */ jsx(ArrowLeft, {})
							}),
							" ",
							"0",
							slide + 1,
							/* @__PURE__ */ jsx("i", { children: /* @__PURE__ */ jsx("b", { style: { width: (slide + 1) * 100 / 3 + "%" } }) }),
							"03",
							" ",
							/* @__PURE__ */ jsx("button", {
								"aria-label": "Sonraki",
								onClick: () => show((slide + 1) % 3),
								children: /* @__PURE__ */ jsx(ArrowRight, {})
							})
						]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "cover",
				children: [/* @__PURE__ */ jsx("img", {
					fetchPriority: "high",
					srcSet: slide === 0 ? "model-md.avif 680w, model.webp 1200w" : void 0,
					sizes: "(max-width:720px) 100vw,54vw",
					src: slides[slide][2],
					alt: [
						"Halka küpe ve saten gömlek",
						"Altın tonlu kolye",
						"Zincir bileklik"
					][slide]
				}), /* @__PURE__ */ jsxs("a", {
					href: detail(products[slide]),
					children: [
						/* @__PURE__ */ jsx("img", {
							src: pic(products[slide]),
							alt: ""
						}),
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("small", { children: "GÖRÜNÜMÜ KEŞFET" }), products[slide].name] }),
						/* @__PURE__ */ jsx(ChevronRight, { size: 17 })
					]
				})]
			})]
		}),
		/* @__PURE__ */ jsxs("section", { children: [/* @__PURE__ */ jsxs("div", {
			className: "line",
			children: [/* @__PURE__ */ jsx("h2", { children: "Kategorileri keşfet" }), /* @__PURE__ */ jsxs("button", {
				onClick: () => open("Kategoriler"),
				children: ["Tüm kategoriler ", /* @__PURE__ */ jsx(ArrowRight, { size: 17 })]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "cats",
			children: [
				0,
				1,
				2,
				3,
				4,
				5
			].map((g, i) => /* @__PURE__ */ jsxs("a", {
				href: url(g),
				children: [/* @__PURE__ */ jsx("img", {
					src: "p" + [
						13,
						8,
						15,
						2,
						23,
						20
					][i] + ".webp",
					alt: ""
				}), s.groups[g]]
			}, g))
		})] }),
		section("Yeni gelenler", products.slice(0, 4), "#katalog?y=1"),
		/* @__PURE__ */ jsxs("div", {
			className: "editor",
			children: [/* @__PURE__ */ jsx("img", {
				loading: "lazy",
				src: "c1.webp",
				alt: "Damla kolye"
			}), /* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("small", { children: "EDİTÖRÜN SEÇİMİ" }),
				/* @__PURE__ */ jsx("h2", { children: "Gün Işığı" }),
				/* @__PURE__ */ jsx("p", { children: "Sıcak tonları ve zarif zincirleri bir araya getirin." }),
				/* @__PURE__ */ jsx(Link, {
					href: "#koleksiyonlar",
					children: "Seçkileri incele"
				})
			] })]
		}),
		section("Çok satanlar · örnek seçki", products.slice(10, 14)),
		/* @__PURE__ */ jsxs("section", { children: [
			/* @__PURE__ */ jsx("h2", { children: "Birlikte kullanın" }),
			cards([
				products[0],
				products[1],
				products[2],
				products[3]
			]),
			/* @__PURE__ */ jsx("button", {
				className: "cta",
				onClick: () => add(Object.fromEntries(products.slice(0, 4).map((x) => [x.id + "-A", step]))),
				children: "Kombini sepete ekle"
			})
		] }),
		/* @__PURE__ */ jsxs("div", {
			className: "editor dark",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("small", { children: "3T / TİCARİ HESAP" }),
				/* @__PURE__ */ jsx("h2", { children: "Mağazanız için" }),
				/* @__PURE__ */ jsx("p", { children: "Bayi kataloğunu, paket fiyatlarını ve toplu siparişi deneyin." }),
				/* @__PURE__ */ jsx(Link, {
					href: "#bayi",
					children: "Toptan alışveriş"
				})
			] }), /* @__PURE__ */ jsx("img", {
				loading: "lazy",
				src: "c2.webp",
				alt: "Bileklik detayı"
			})]
		}),
		/* @__PURE__ */ jsxs("section", { children: [
			/* @__PURE__ */ jsx("h2", { children: "Turan Takı Toka" }),
			/* @__PURE__ */ jsx("p", { children: "Bir toka, bir çift halka, ince bir zincir. 3T seçkisi günlük kombinlerinizi küçük dokunuşlarla kişiselleştirmek için hazırlandı." }),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: (e) => {
					e.preventDefault();
					patch({ newsletter: true });
					say("Demo tercih kaydedildi. E-posta gönderilmez.");
				},
				children: [
					/* @__PURE__ */ jsx("h3", { children: "Yeni koleksiyonlardan haberdar olun" }),
					/* @__PURE__ */ jsx("input", {
						type: "email",
						required: true,
						placeholder: "Örnek e-posta",
						"aria-label": "Örnek e-posta"
					}),
					/* @__PURE__ */ jsxs("label", { children: [/* @__PURE__ */ jsx("input", {
						type: "checkbox",
						required: true
					}), " Tanıtım iletilerine izin veriyorum (demo)"] }),
					/* @__PURE__ */ jsx("button", {
						className: "cta",
						children: "Abone ol"
					})
				]
			})
		] })
	] });
	function filter(k, val) {
		if (val) params.set(k, val);
		else params.delete(k);
		location.hash = "katalog?" + params;
	}
	const results = products.filter((x) => {
		const id = x.id + "-A", a = price(s, id, step) / 100;
		return (!group || x.g === +group) && (!get("c") || x.collection === +get("c")) && (!get("y") || products.indexOf(x) < 12) && lower(x.name + " " + x.id + " " + s.groups[x.g]).includes(lower(get("q"))) && (!get("renk") || get("renk") === x.color) && (!get("malzeme") || get("malzeme") === x.material) && (!get("stok") || s.stock[id]) && a >= +get("min") && (!get("max") || a <= +get("max"));
	});
	if (get("sort")) results.sort((a, b) => (price(s, a.id + "-A", step) - price(s, b.id + "-A", step)) * (get("sort") === "asc" ? 1 : -1));
	const filters = /* @__PURE__ */ jsxs("div", {
		className: "filters",
		children: [
			[
				[
					"g",
					"Kategori",
					...s.groups
				],
				[
					"renk",
					"Renk",
					"Altın",
					"Gümüş",
					"İnci beyazı"
				],
				[
					"malzeme",
					"Materyal",
					"Pirinç",
					"Cam inci"
				],
				[
					"stok",
					"Stok",
					"Stokta"
				],
				[
					"sort",
					"Sıralama",
					"Artan fiyat",
					"Azalan fiyat"
				]
			].map(([key, label, ...opts]) => /* @__PURE__ */ jsxs("select", {
				"aria-label": label,
				value: get(key),
				onChange: (e) => filter(key, e.target.value),
				children: [/* @__PURE__ */ jsx("option", {
					value: "",
					children: label
				}), opts.map((o, i) => /* @__PURE__ */ jsx("option", {
					value: key === "g" ? i : key === "sort" ? ["asc", "desc"][i] : o,
					children: o
				}, i))]
			}, key)),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: (e) => {
					const d = data(e);
					params.set("min", d.min);
					filter("max", d.max);
				},
				children: [["min", "max"].map((k) => /* @__PURE__ */ jsx("input", {
					type: "number",
					step: ".01",
					min: "0",
					name: k,
					"aria-label": k,
					defaultValue: get(k),
					placeholder: k + " ₺"
				}, k)), /* @__PURE__ */ jsx("button", { children: "Uygula" })]
			}, query),
			/* @__PURE__ */ jsx("a", {
				href: "#katalog",
				children: "Temizle"
			})
		]
	});
	function product(x, quick = false) {
		const v = quick ? active : variants.filter((a) => a.p === x)[index], n = quick ? step : qty;
		return /* @__PURE__ */ jsxs("div", {
			className: "product",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("button", {
					className: "gallery",
					"aria-label": "Görseli büyüt",
					onClick: () => {
						magnify(closeUp);
						open("Galeri");
					},
					children: [/* @__PURE__ */ jsx("img", {
						className: closeUp ? "crop" : "",
						alt: x.name,
						src: pic(x)
					}), /* @__PURE__ */ jsx(Expand, {})]
				}),
				/* @__PURE__ */ jsx("button", {
					className: "size",
					"aria-pressed": !closeUp,
					onClick: () => crop(false),
					children: "Ürün"
				}),
				/* @__PURE__ */ jsx("button", {
					className: "size",
					"aria-pressed": closeUp,
					onClick: () => crop(true),
					children: "Yakın plan"
				}),
				x.video && /* @__PURE__ */ jsx("video", {
					controls: true,
					src: x.video
				})
			] }), /* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("small", { children: [
					s.groups[x.g],
					" / ",
					v.id
				] }),
				/* @__PURE__ */ jsx("h2", { children: x.name }),
				favorite(x),
				/* @__PURE__ */ jsxs("h3", { children: [money(price(s, v.id, n)), " / adet"] }),
				/* @__PURE__ */ jsx("p", { children: x.description }),
				/* @__PURE__ */ jsxs("p", { children: [
					x.material,
					" · ",
					x.color,
					" tonu · Stok ",
					s.stock[v.id]
				] }),
				variants.filter((a) => a.p === x).map((a, i) => /* @__PURE__ */ jsx("button", {
					className: "size",
					"aria-pressed": a === v,
					onClick: () => quick ? choose(a.id) : select(i),
					children: a.size
				}, a.id)),
				/* @__PURE__ */ jsxs("div", {
					className: "buy",
					children: [!quick && /* @__PURE__ */ jsx("input", {
						"aria-label": "Adet",
						type: "number",
						min: step,
						step,
						value: n || "",
						onChange: (e) => count(+e.target.value)
					}), /* @__PURE__ */ jsxs("button", {
						className: "cta",
						disabled: !n || n % step !== 0 || n > s.stock[v.id],
						onClick: () => add({ [v.id]: n }),
						children: ["Sepete ekle · ", money(n * price(s, v.id, n))]
					})]
				}),
				quick ? /* @__PURE__ */ jsx("a", {
					href: detail(x),
					children: "Ürünü incele →"
				}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("details", { children: [/* @__PURE__ */ jsx("summary", { children: "Bakım önerileri" }), "Parfüm ve sudan uzak tutun. Kuru bir bezle silin."] }), /* @__PURE__ */ jsxs("details", { children: [/* @__PURE__ */ jsx("summary", { children: "Teslimat ve iade" }), "Demo kapsamında gönderim yapılmaz. Koşullar firma onayı bekliyor."] })] })
			] })]
		});
	}
	function change(id, n) {
		const cart = { ...s.cart };
		if (n > 0) cart[id] = n;
		else delete cart[id];
		patch({ cart });
	}
	function finish(note, offer = false) {
		try {
			const next = submit(s, note, offer);
			set(next);
			location.hash = "siparis/" + next.orders[0].id;
		} catch {
			say("Sepeti kontrol edin");
		}
	}
	const cart = /* @__PURE__ */ jsxs(Fragment, { children: [
		basket.lines.map(({ v, n, unit }) => /* @__PURE__ */ jsxs("div", {
			className: "item",
			children: [
				/* @__PURE__ */ jsx("img", {
					src: pic(v.p),
					alt: ""
				}),
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("a", {
						href: detail(v.p),
						children: v.p.name
					}),
					/* @__PURE__ */ jsxs("p", { children: [
						v.id,
						" · ",
						v.size,
						" · ",
						money(unit)
					] }),
					/* @__PURE__ */ jsx("button", {
						"aria-label": "Azalt",
						onClick: () => change(v.id, n - step),
						children: /* @__PURE__ */ jsx(Minus, { size: 16 })
					}),
					" ",
					n,
					" ",
					/* @__PURE__ */ jsx("button", {
						"aria-label": "Artır",
						disabled: n + step > s.stock[v.id],
						onClick: () => change(v.id, n + step),
						children: /* @__PURE__ */ jsx(Plus, { size: 16 })
					}),
					" ",
					/* @__PURE__ */ jsx("button", {
						onClick: () => change(v.id, 0),
						children: "Kaldır"
					})
				] }),
				/* @__PURE__ */ jsx("strong", { children: money(n * unit) })
			]
		}, v.id)),
		s.business ? /* @__PURE__ */ jsxs("p", { children: [
			"En az ",
			money(s.min),
			" · Paket ",
			s.pack,
			" adet"
		] }) : /* @__PURE__ */ jsxs("form", {
			onSubmit: (e) => {
				const valid = data(e).code === "DEMO10";
				patch({ coupon: valid });
				say(valid ? "Demo indirimi uygulandı" : "Geçersiz kod");
			},
			children: [/* @__PURE__ */ jsx("input", {
				name: "code",
				"aria-label": "Kampanya kodu",
				placeholder: "Örnek kod DEMO10"
			}), /* @__PURE__ */ jsx("button", { children: s.coupon ? "%10 uygulandı" : "Uygula" })]
		}),
		/* @__PURE__ */ jsxs("h3", { children: ["Toplam ", money(basket.total)] }),
		basket.error ? /* @__PURE__ */ jsxs("p", {
			role: "alert",
			children: [
				basket.error,
				" · ",
				/* @__PURE__ */ jsx("a", {
					href: "#katalog",
					children: "Ürünlere git"
				})
			]
		}) : /* @__PURE__ */ jsxs(Fragment, { children: [path !== "odeme" && /* @__PURE__ */ jsx(Link, {
			href: "#odeme",
			children: "Siparişi kontrol et"
		}), s.business && /* @__PURE__ */ jsx("button", {
			onClick: () => finish("Fiyat talebi", true),
			children: "Teklif talebi oluştur"
		})] })
	] });
	const checkout = /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("h1", { children: "Demo ödeme" }),
		cart,
		!basket.error && /* @__PURE__ */ jsxs("form", {
			onSubmit: (e) => {
				const d = data(e);
				finish([
					d.role,
					d.shipping,
					d.bill,
					d.billing,
					d.method
				].join(" · "));
			},
			children: [
				/* @__PURE__ */ jsx("p", { children: "Yalnızca kurgusal bilgiler girin. Kart bilgisi alınmaz, tahsilat ve gönderim yapılmaz." }),
				/* @__PURE__ */ jsxs("label", { children: ["Hesap", /* @__PURE__ */ jsxs("select", {
					name: "role",
					children: [/* @__PURE__ */ jsx("option", { children: owner }), !s.business && /* @__PURE__ */ jsx("option", { children: "Demo misafir" })]
				})] }),
				/* @__PURE__ */ jsxs("label", { children: ["Teslimat adresi", /* @__PURE__ */ jsx("input", {
					required: true,
					name: "shipping",
					defaultValue: s.address,
					maxLength: 120
				})] }),
				/* @__PURE__ */ jsxs("label", { children: ["Fatura türü", /* @__PURE__ */ jsxs("select", {
					name: "bill",
					defaultValue: s.business ? "Kurumsal" : "Bireysel",
					children: [/* @__PURE__ */ jsx("option", { children: "Bireysel" }), /* @__PURE__ */ jsx("option", { children: "Kurumsal" })]
				})] }),
				/* @__PURE__ */ jsxs("label", { children: ["Fatura adresi", /* @__PURE__ */ jsx("input", {
					required: true,
					name: "billing",
					defaultValue: "Teslimat adresiyle aynı"
				})] }),
				/* @__PURE__ */ jsxs("label", { children: ["Kargo", /* @__PURE__ */ jsxs("select", {
					name: "method",
					children: [/* @__PURE__ */ jsx("option", { children: "Standart (test)" }), /* @__PURE__ */ jsx("option", { children: "Mağazadan teslim (test)" })]
				})] }),
				/* @__PURE__ */ jsxs("label", { children: ["Ödeme", /* @__PURE__ */ jsx("select", { children: /* @__PURE__ */ jsx("option", { children: "Simülasyon · ödeme alınmaz" }) })] }),
				/* @__PURE__ */ jsxs("label", { children: [/* @__PURE__ */ jsx("input", {
					type: "checkbox",
					required: true
				}), " Demo sipariş özetini kontrol ettim"] }),
				/* @__PURE__ */ jsx("button", {
					className: "cta",
					children: "Demo siparişi oluştur"
				})
			]
		})
	] });
	function switchMode() {
		if (basket.lines.length && !confirm("Hesap değişince demo sepeti temizlenecek. Devam edilsin mi?")) return;
		patch({
			business: !s.business,
			cart: {},
			coupon: false
		});
		location.hash = s.business ? "ana" : "bayi";
	}
	const selector = /* @__PURE__ */ jsxs("label", { children: ["Ürün ve varyant", /* @__PURE__ */ jsx("select", {
		value: sku,
		onChange: (e) => choose(e.target.value),
		children: variants.map((v) => /* @__PURE__ */ jsxs("option", {
			value: v.id,
			children: [
				v.id,
				" · ",
				v.p.name,
				" · ",
				v.size
			]
		}, v.id))
	})] });
	const wholesale = path === "bayi" && /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("h1", { children: "Toptan satış" }),
		/* @__PURE__ */ jsx("p", { children: "Örnek fiyatlar ve işletmeler yalnızca sunum içindir. Kimlik doğrulama yapılmaz." }),
		/* @__PURE__ */ jsx("button", {
			className: "cta",
			onClick: switchMode,
			children: s.business ? "Perakendeye dön" : "Demo bayi hesabına geç"
		}),
		s.business && /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx("h2", { children: owner }),
			/* @__PURE__ */ jsx(Link, {
				href: "#katalog",
				children: "Bayi kataloğu"
			}),
			selector,
			/* @__PURE__ */ jsx("div", {
				className: "tiers",
				children: s.tiers.map(([q]) => /* @__PURE__ */ jsxs("div", { children: [
					q,
					"+ adet",
					/* @__PURE__ */ jsx("h3", { children: money(price(s, sku, q)) })
				] }, q))
			}),
			/* @__PURE__ */ jsxs("p", { children: [
				"Paket ",
				s.pack,
				" adet · Alt sınır ",
				money(s.min),
				" · Stok ",
				s.stock[sku]
			] }),
			/* @__PURE__ */ jsx("button", {
				className: "cta",
				onClick: () => add({ [sku]: step }),
				children: "Bir paket ekle"
			}),
			/* @__PURE__ */ jsx("h2", { children: "Toplu sipariş" }),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: (e) => {
					const batch = {};
					for (const row of data(e).batch.trim().toUpperCase().split(/\n/)) {
						const [id, n, ...rest] = row.trim().split(/\s+/);
						if (rest.length || !variants.some((v) => v.id === id) || !Number.isInteger(+n) || +n < step || +n % step) return say("SKU veya paket adedi hatalı");
						batch[id] = (batch[id] || 0) + +n;
					}
					add(batch);
				},
				children: [/* @__PURE__ */ jsxs("label", { children: ["Her satıra SKU ve adet girin", /* @__PURE__ */ jsx("textarea", {
					name: "batch",
					required: true,
					defaultValue: "3T-001-A " + step * 5 + "\n3T-002-A " + step
				})] }), /* @__PURE__ */ jsx("button", {
					className: "cta",
					children: "Toplu sepete ekle"
				})]
			}),
			/* @__PURE__ */ jsx("a", {
				href: "#hesap",
				children: "Sipariş geçmişi →"
			})
		] }),
		/* @__PURE__ */ jsx("h2", { children: "Bayi başvurusu" }),
		s.company ? /* @__PURE__ */ jsxs("p", { children: [
			s.company,
			" · ",
			s.approved ? "Demo onaylı" : "Onay bekliyor"
		] }) : /* @__PURE__ */ jsxs("form", {
			onSubmit: (e) => {
				const d = data(e);
				patch({ company: d.company.trim() });
			},
			children: [
				/* @__PURE__ */ jsxs("label", { children: ["Örnek firma unvanı", /* @__PURE__ */ jsx("input", {
					required: true,
					pattern: ".*\\S.*",
					name: "company",
					maxLength: 50
				})] }),
				tenant.tax && /* @__PURE__ */ jsxs("label", { children: ["Örnek vergi dairesi", /* @__PURE__ */ jsx("input", { name: "tax" })] }),
				/* @__PURE__ */ jsx("button", {
					className: "cta",
					children: "Yerel başvuru oluştur"
				})
			]
		})
	] });
	function orders(admin = false) {
		return s.orders.filter((o) => admin || o.owner === owner).map((o) => /* @__PURE__ */ jsxs("details", {
			open: path === "siparis/" + o.id,
			children: [
				/* @__PURE__ */ jsxs("summary", { children: [
					o.id,
					" · ",
					o.owner,
					" · ",
					money(o.total),
					" · ",
					o.status
				] }),
				/* @__PURE__ */ jsx("p", { children: o.note }),
				Object.entries(o.cart).map(([id, n]) => /* @__PURE__ */ jsxs("p", { children: [
					id,
					" × ",
					n
				] }, id)),
				admin ? /* @__PURE__ */ jsx("select", {
					"aria-label": "Durum",
					value: o.status,
					onChange: (e) => patch({ orders: s.orders.map((a) => a === o ? {
						...a,
						status: e.target.value
					} : a) }),
					children: [
						"Örnek kayıt",
						"Teklif taslağı",
						"Ödeme bekliyor",
						"İnceleniyor",
						"İade talebi"
					].map((a) => /* @__PURE__ */ jsx("option", { children: a }, a))
				}) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("button", {
					onClick: () => add(o.cart),
					children: "Tekrar sipariş"
				}), /* @__PURE__ */ jsx("button", {
					onClick: () => patch({ orders: s.orders.map((a) => a === o ? {
						...a,
						status: "İade talebi"
					} : a) }),
					children: "Demo iade talebi"
				})] })
			]
		}, o.id));
	}
	const account = (path === "hesap" || path.startsWith("siparis/")) && /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("h1", { children: path === "hesap" ? "Hesabım" : "Demo kaydı " + path.split("/")[1] }),
		/* @__PURE__ */ jsxs("p", { children: [owner, " · Test profili · Kimlik ve güvenlik ayarları Esniva.Identity bağlantısını bekliyor."] }),
		/* @__PURE__ */ jsx("a", {
			href: "#favoriler",
			children: "Favorilerim"
		}),
		"　",
		/* @__PURE__ */ jsx("a", {
			href: "#bayi",
			children: "Bayi işlemleri"
		}),
		/* @__PURE__ */ jsx("a", {
			href: "#yonetim",
			children: "Demo yönetimi"
		}),
		path === "hesap" && /* @__PURE__ */ jsxs("form", {
			onSubmit: (e) => {
				const d = data(e);
				patch({
					profile: d.profile,
					address: d.address,
					newsletter: !!d.news
				});
				say("Yerel tercihler kaydedildi");
			},
			children: [
				/* @__PURE__ */ jsxs("label", { children: ["Örnek ad", /* @__PURE__ */ jsx("input", {
					name: "profile",
					defaultValue: s.profile
				})] }),
				/* @__PURE__ */ jsxs("label", { children: ["Örnek adres", /* @__PURE__ */ jsx("input", {
					name: "address",
					defaultValue: s.address
				})] }),
				/* @__PURE__ */ jsxs("label", { children: [
					/* @__PURE__ */ jsx("input", {
						name: "news",
						type: "checkbox",
						defaultChecked: s.newsletter
					}),
					" ",
					"Bülten bildirimleri"
				] }),
				/* @__PURE__ */ jsx("button", {
					className: "cta",
					children: "Kaydet"
				})
			]
		}),
		/* @__PURE__ */ jsx("h2", { children: "Sipariş takibi" }),
		orders()
	] });
	const management = path === "yonetim" && /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("h1", { children: "Demo yönetimi" }),
		/* @__PURE__ */ jsx("p", { children: "Yalnızca bu tarayıcıdaki sentetik kayıtlar. Esniva yönetim paneli bağlantısı bekleniyor." }),
		/* @__PURE__ */ jsx("div", {
			className: "tiers",
			children: [
				products.length + " ürün",
				variants.length + " varyant",
				s.orders.length + " kayıt",
				s.customers.length + " müşteri",
				s.dealers.length + " bayi"
			].map((t) => /* @__PURE__ */ jsx("strong", { children: t }, t))
		}),
		/* @__PURE__ */ jsxs("details", { children: [
			/* @__PURE__ */ jsx("summary", { children: "Stok, fiyat ve kategori" }),
			selector,
			/* @__PURE__ */ jsxs("form", {
				onSubmit: (e) => {
					const d = data(e);
					patch({
						stock: {
							...s.stock,
							[sku]: +d.stock
						},
						prices: {
							...s.prices,
							[sku]: Math.round(+d.price * 100)
						},
						groups: s.groups.map((g, i) => i === active.p.g ? d.group : g)
					});
					say("Ürün güncellendi");
				},
				children: [
					/* @__PURE__ */ jsxs("label", { children: ["Stok", /* @__PURE__ */ jsx("input", {
						name: "stock",
						type: "number",
						min: "0",
						max: "99999",
						required: true,
						defaultValue: s.stock[sku]
					})] }),
					/* @__PURE__ */ jsxs("label", { children: ["Perakende ₺", /* @__PURE__ */ jsx("input", {
						name: "price",
						type: "number",
						min: "100",
						max: "99999",
						step: ".01",
						required: true,
						defaultValue: s.prices[sku] / 100
					})] }),
					/* @__PURE__ */ jsxs("label", { children: ["Kategori", /* @__PURE__ */ jsx("input", {
						name: "group",
						required: true,
						defaultValue: s.groups[active.p.g]
					})] }),
					/* @__PURE__ */ jsx("button", {
						className: "cta",
						children: "Ürünü güncelle"
					})
				]
			}, sku)
		] }),
		/* @__PURE__ */ jsxs("details", { children: [/* @__PURE__ */ jsx("summary", { children: "Bayi kuralları" }), /* @__PURE__ */ jsxs("form", {
			onSubmit: (e) => {
				const d = data(e), tiers = s.tiers.map((_, i) => [+d["n" + i], Math.round(100 * +d["p" + i])]);
				if (tiers.some(([q, v], i) => q % +d.pack || i > 0 && (q <= tiers[i - 1][0] || v >= tiers[i - 1][1]))) return say("Paket katı, artan adet ve azalan fiyat girin");
				patch({
					tiers,
					pack: +d.pack,
					min: Math.round(+d.min * 100)
				});
				say("Kurallar kaydedildi");
			},
			children: [
				/* @__PURE__ */ jsxs("label", { children: ["Paket", /* @__PURE__ */ jsx("input", {
					type: "number",
					min: "1",
					required: true,
					name: "pack",
					defaultValue: s.pack
				})] }),
				/* @__PURE__ */ jsxs("label", { children: ["Alt sınır ₺", /* @__PURE__ */ jsx("input", {
					type: "number",
					min: "0",
					required: true,
					name: "min",
					defaultValue: s.min / 100
				})] }),
				s.tiers.map(([q, v], i) => /* @__PURE__ */ jsxs("label", { children: [
					"Kademe ",
					i + 1,
					" · adet ve baz fiyat ₺",
					/* @__PURE__ */ jsx("input", {
						type: "number",
						required: true,
						min: "1",
						name: "n" + i,
						defaultValue: q
					}),
					/* @__PURE__ */ jsx("input", {
						type: "number",
						required: true,
						step: ".01",
						min: "50",
						max: "149.9",
						name: "p" + i,
						defaultValue: v / 100
					})
				] }, i)),
				/* @__PURE__ */ jsx("button", {
					className: "cta",
					children: "Kuralları kaydet"
				})
			]
		})] }),
		/* @__PURE__ */ jsxs("details", { children: [
			/* @__PURE__ */ jsx("summary", { children: "Müşteriler ve bayiler" }),
			s.company && !s.approved && /* @__PURE__ */ jsxs("button", {
				onClick: () => patch({ approved: true }),
				children: [s.company, " başvurusunu onayla"]
			}),
			/* @__PURE__ */ jsx("p", { children: s.dealers.concat(s.customers).join(" · ") })
		] }),
		/* @__PURE__ */ jsxs("details", { children: [
			/* @__PURE__ */ jsx("summary", { children: "Tema, medya ve duyuru" }),
			/* @__PURE__ */ jsxs("label", { children: ["Vurgu", /* @__PURE__ */ jsxs("select", {
				value: s.accent,
				onChange: (e) => patch({ accent: e.target.value }),
				children: [/* @__PURE__ */ jsx("option", {
					value: "#702d3f",
					children: "Bordo"
				}), /* @__PURE__ */ jsx("option", {
					value: "#204638",
					children: "Yeşil"
				})]
			})] }),
			/* @__PURE__ */ jsxs("label", { children: ["Kapak", /* @__PURE__ */ jsx("select", {
				value: s.hero,
				onChange: (e) => {
					patch({ hero: +e.target.value });
					show(+e.target.value);
				},
				children: slides.map(([t], i) => /* @__PURE__ */ jsx("option", {
					value: i,
					children: t
				}, t))
			})] }),
			/* @__PURE__ */ jsxs("label", { children: ["Kampanya", /* @__PURE__ */ jsx("select", {
				value: s.campaigns.findIndex((c) => c.active),
				onChange: (e) => patch({ campaigns: s.campaigns.map((c, i) => ({
					...c,
					active: i === +e.target.value
				})) }),
				children: s.campaigns.map((c, i) => /* @__PURE__ */ jsx("option", {
					value: i,
					children: c.title
				}, i))
			})] })
		] }),
		/* @__PURE__ */ jsx("h2", { children: "Siparişler" }),
		orders(true),
		/* @__PURE__ */ jsx("button", {
			className: "cta",
			onClick: () => {
				if (confirm("Yalnızca 3T demo kayıtları sıfırlansın mı?")) {
					set(seed());
					show(0);
					location.hash = "ana";
				}
			},
			children: "Demoyu sıfırla"
		})
	] });
	const campaign = s.campaigns.findIndex((c) => c.active);
	return /* @__PURE__ */ jsxs("div", {
		style: { "--wine": s.accent },
		onClick: (e) => {
			if (e.target.closest("a")) open("");
		},
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "bar",
				role: "region",
				"aria-label": "Duyurular",
				children: [/* @__PURE__ */ jsxs("a", {
					href: [
						"#katalog?y=1",
						"#katalog?c=1",
						"#bayi",
						"#katalog?c=0",
						"#katalog?c=2",
						url(4),
						url(8),
						url(0),
						url(9),
						url(7)
					][campaign],
					children: [s.campaigns[campaign].title, "　·　Şimdi keşfet →"]
				}), /* @__PURE__ */ jsx("button", {
					onClick: () => s.business ? switchMode() : location.hash = "yonetim",
					children: s.business ? "Bayi demosu · Çık" : "Demo"
				})]
			}),
			/* @__PURE__ */ jsxs("header", { children: [
				/* @__PURE__ */ jsx("button", {
					className: "mobile",
					"aria-label": "Menü",
					onClick: () => open("Kategoriler"),
					children: /* @__PURE__ */ jsx(Menu, {})
				}),
				/* @__PURE__ */ jsx(Logo, {}),
				/* @__PURE__ */ jsx("nav", { children: nav }),
				/* @__PURE__ */ jsxs("div", {
					className: "icons",
					children: [
						/* @__PURE__ */ jsx("button", {
							"aria-label": "Ara",
							onClick: () => open("Ara"),
							children: /* @__PURE__ */ jsx(Search, {})
						}),
						/* @__PURE__ */ jsx("a", {
							href: "#hesap",
							"aria-label": "Hesabım",
							children: /* @__PURE__ */ jsx(UserRound, {})
						}),
						/* @__PURE__ */ jsx("a", {
							href: "#favoriler",
							"aria-label": "Favoriler",
							children: /* @__PURE__ */ jsx(Heart, { fill: s.fav.length ? "currentColor" : "none" })
						}),
						/* @__PURE__ */ jsxs("button", {
							"aria-label": "Sepet " + basket.lines.reduce((n, l) => n + l.n, 0),
							onClick: () => open("Sepetim"),
							children: [/* @__PURE__ */ jsx(ShoppingBag, {}), /* @__PURE__ */ jsx("sup", { children: basket.lines.reduce((n, l) => n + l.n, 0) })]
						})
					]
				})
			] }),
			/* @__PURE__ */ jsx("main", { children: path === "ana" ? home : /* @__PURE__ */ jsxs("section", {
				className: [
					"katalog",
					"favoriler",
					"koleksiyonlar"
				].includes(path) || path.startsWith("urun/") ? "" : "narrow",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "crumb",
					children: [
						/* @__PURE__ */ jsx("a", {
							href: "#ana",
							children: "Ana sayfa"
						}),
						" / ",
						/* @__PURE__ */ jsx("a", {
							href: "#katalog",
							children: "Koleksiyon"
						}),
						path.startsWith("urun/") && /* @__PURE__ */ jsxs("a", {
							href: url(p.g),
							children: [" / ", s.groups[p.g]]
						})
					]
				}), path === "katalog" ? /* @__PURE__ */ jsxs(Fragment, { children: [
					/* @__PURE__ */ jsxs("div", {
						className: "line",
						children: [/* @__PURE__ */ jsxs("h1", { children: [
							title,
							" ",
							/* @__PURE__ */ jsxs("small", { children: [
								"(",
								results.length,
								")"
							] })
						] }), /* @__PURE__ */ jsx("button", {
							"aria-label": "Görünümü değiştir",
							onClick: () => toggleList(!list),
							children: list ? /* @__PURE__ */ jsx(LayoutGrid, {}) : /* @__PURE__ */ jsx(Rows2, {})
						})]
					}),
					/* @__PURE__ */ jsxs("details", {
						className: "filter",
						children: [/* @__PURE__ */ jsx("summary", { children: "Filtrele ve sırala" }), filters]
					}),
					cards(results.slice(0, limit), list),
					limit < results.length && /* @__PURE__ */ jsx("button", {
						className: "cta",
						onClick: () => more(limit + 12),
						children: "Daha fazla göster"
					})
				] }) : path.startsWith("urun/") ? /* @__PURE__ */ jsxs(Fragment, { children: [
					product(p),
					section("Benzer ürünler", products.filter((x) => x.g === p.g && x !== p).slice(0, 4), url(p.g)),
					section("Tamamlayıcı parçalar", products.filter((x) => x.g !== p.g).slice(0, 4)),
					s.seen.length > 1 && section("Son baktıklarınız", s.seen.filter((i) => i !== p.id).map(pr))
				] }) : path === "favoriler" ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("h1", { children: "Favorilerim" }), cards(s.fav.map(pr))] }) : path === "sepet" ? cart : path === "odeme" ? checkout : path === "bayi" ? wholesale : path === "yonetim" ? management : path === "koleksiyonlar" ? collections.map((c, i) => section(c, products.filter((x) => x.collection === i).slice(0, 4), "#katalog?c=" + i)) : account || /* @__PURE__ */ jsx("a", {
					href: "#ana",
					children: "Ana sayfaya dön"
				})]
			}) }),
			/* @__PURE__ */ jsxs("footer", { children: [
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx(Logo, {}),
					/* @__PURE__ */ jsx("p", { children: "Esniva Technologies · 3T Demo" }),
					/* @__PURE__ */ jsxs("p", { children: [
						"Ürünler, fiyatlar ve stoklar örnektir.",
						/* @__PURE__ */ jsx("br", {}),
						"Gerçek kişisel bilgi girmeyin."
					] })
				] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Alışveriş" }), nav] }),
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("h3", { children: "Müşteri hizmetleri" }),
					/* @__PURE__ */ jsx("a", {
						href: "#hesap",
						children: "Hesabım ve siparişler"
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#sepet",
						children: "Sepetim"
					}),
					/* @__PURE__ */ jsx("a", {
						href: "#yonetim",
						children: "Demo yönetimi"
					}),
					[
						"Kurumsal",
						"İletişim",
						"İade ve değişim"
					].map((t) => /* @__PURE__ */ jsx("button", {
						onClick: () => open(t),
						children: t
					}, t))
				] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Bilgilendirme" }), [
					"KVKK",
					"Gizlilik politikası",
					"Çerez tercihleri",
					"Mesafeli satış sözleşmesi"
				].map((t) => /* @__PURE__ */ jsx("button", {
					onClick: () => open(t),
					children: t
				}, t))] })
			] }),
			/* @__PURE__ */ jsxs("dialog", {
				ref: dialog,
				onCancel: () => open(""),
				className: modal === "Galeri" ? "full" : "",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "line",
						children: [/* @__PURE__ */ jsx("h2", { children: modal }), /* @__PURE__ */ jsx("button", {
							"aria-label": "Kapat",
							onClick: () => open(""),
							children: /* @__PURE__ */ jsx(X, {})
						})]
					}),
					modal === "Kategoriler" ? /* @__PURE__ */ jsxs("div", {
						className: "links",
						children: [
							nav,
							s.groups.map((g, i) => /* @__PURE__ */ jsx("a", {
								href: url(i),
								children: g
							}, i)),
							/* @__PURE__ */ jsx("a", {
								href: "#hesap",
								children: "Hesabım"
							})
						]
					}) : modal === "Ara" ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("form", {
						onSubmit: (e) => {
							e.preventDefault();
							location.hash = "katalog?q=" + encodeURIComponent(term);
							open("");
						},
						children: [/* @__PURE__ */ jsx("input", {
							autoFocus: true,
							value: term,
							onChange: (e) => search(e.target.value),
							placeholder: "Ürün, kategori veya SKU",
							"aria-label": "Arama"
						}), /* @__PURE__ */ jsx("button", {
							className: "cta",
							children: "Ara"
						})]
					}), cards(products.filter((x) => lower(x.name + x.id + s.groups[x.g]).includes(lower(term))).slice(0, 6), true)] }) : modal === "Sepetim" ? /* @__PURE__ */ jsxs(Fragment, { children: [cart, /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", {
						href: "#sepet",
						children: "Sepete git →"
					}) })] }) : modal === "Hızlı inceleme" ? product(active.p, true) : modal === "Galeri" ? /* @__PURE__ */ jsx("button", {
						className: "zoom",
						onClick: () => magnify(!zoom),
						children: /* @__PURE__ */ jsx("img", {
							style: { width: zoom ? "150%" : "100%" },
							src: pic(path.startsWith("urun/") ? p : active.p),
							alt: "Ürün yakın plan"
						})
					}) : modal === "Çerez tercihleri" ? /* @__PURE__ */ jsxs("label", { children: [
						/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							checked: s.analytics,
							onChange: (e) => patch({ analytics: e.target.checked })
						}),
						" ",
						"İsteğe bağlı analiz izni (demo). İzleme yapılmaz. Tercihler ve sepet bu tarayıcıda saklanır."
					] }) : /* @__PURE__ */ jsxs("p", { children: [
						"Demo taslağı ·",
						" ",
						modal === "İletişim" ? "İletişim kanalları firma onayından sonra eklenecek." : modal === "Kurumsal" ? "Turan Takı Toka için hazırlanan takı ve saç aksesuarı seçkisi." : "Bu önizlemede satış ve iade yapılmaz. Örnek kayıtlar yerel olarak tutulur. Firma onayı ve hukuki inceleme bekleniyor."
					] }),
					/* @__PURE__ */ jsx("div", {
						role: "status",
						children: notice
					})
				]
			}),
			!modal && notice && /* @__PURE__ */ jsx("div", {
				className: "toast",
				role: "status",
				children: notice
			})
		]
	});
}
// server.tsx
function render() {
	return renderToString(/* @__PURE__ */ jsx(App, {}));
}
export { render };
