// How the site works. For names, prices and stock, edit products.js instead.
{
const TEXT = {
  es: {
    skip: "Ir a la tienda", navShop: "Tienda", navHow: "Cómo comprar", navFaq: "Preguntas", cart: "Carrito",
    h1: "Ropa original, traída de Estados Unidos",
    lead: "Polos, remeras y gorras de Tommy Hilfiger, Armani Exchange y BOSS, en Paraguay. Elegí lo que te gusta y pedí por WhatsApp.",
    seeAll: "Ver toda la ropa", rail: "Perchero: deslizá para ver más prendas",
    shopTitle: "Toda la ropa",
    all: "Todas", type: "Prenda", size: "Talle", sort: "Ordenar", any: "Todos", anyType: "Todas", polo: "Polos", remera: "Remeras", camisa: "Camisas", gorra: "Gorras",
    prev: "Ver prendas anteriores", next: "Ver más prendas", askPrice: "Consultar precio", askSize: "Consultar talle", sizeTbc: "talle a confirmar", tbc: "A confirmar", toBeAdded: "más prendas a consultar", photo: "Foto", askSizeNote: "Te confirmamos el talle por WhatsApp.",
    sortNew: "Destacados", sortLow: "Menor precio", sortHigh: "Mayor precio",
    results: n => n === 1 ? "1 prenda" : n + " prendas",
    none: "No hay prendas con esos filtros.", clear: "Quitar filtros",
    sizesLeft: "Talles", sold: "Agotado", chooseSize: "Elegí tu talle", add: "Agregar al carrito", added: "Agregado al carrito",
    left: n => n === 1 ? "Queda 1 en este talle." : `Quedan ${n} en este talle.`, leftAny: n => n === 1 ? "Queda 1" : `Quedan ${n}`, allInCart: "Ya tenés en el carrito todo lo que queda.",
    needSize: "Elegí un talle para agregarlo.", usSize: "Los talles son los de la etiqueta, en medidas de Estados Unidos.",
    close: "Cerrar", yourCart: "Tu carrito", emptyCart: "Todavía no agregaste nada.", remove: "Quitar", less: "Restar uno", more: "Sumar uno",
    name: "Tu nombre", city: "Ciudad o barrio", note: "Comentario (opcional)", total: "Total", send: "Enviar pedido por WhatsApp",
    sendNote: "Se abre WhatsApp con el pedido escrito. El pago y la entrega se coordinan por ahí.",
    noNumber: "Falta el número de WhatsApp de la tienda. Agregalo en products.js; por ahora WhatsApp te deja elegir a quién enviarlo.",
    msgHi: "Hola, quiero hacer este pedido:", msgName: "Nombre", msgCity: "Ciudad o barrio", msgNote: "Comentario",
    howTitle: "Comprar es una charla de WhatsApp",
    steps: [["Elegí tus prendas", "Mirá las fotos y los talles, y sumá lo que te guste al carrito."],
      ["Mandanos el pedido", "Tocá el botón del carrito y se abre WhatsApp con todo escrito."],
      ["Coordinamos", "Confirmamos stock, talle y precio, y acordamos con vos el pago y la entrega."]],
    faqTitle: "Preguntas frecuentes",
    faqs: [["¿La ropa es original?", "Sí. Importamos prendas originales de Estados Unidos y las vendemos en Paraguay."],
      ["¿Qué talle elijo?", "Usamos el talle que figura en la etiqueta, en medidas de Estados Unidos. Si tenés dudas, escribinos por WhatsApp antes de pedir."],
      ["¿Cómo pago?", "En el sitio no se paga nada. Primero confirmamos tu pedido por WhatsApp y ahí acordamos la forma de pago."],
      ["¿Cómo recibo mi pedido?", "Decinos tu ciudad o barrio en el pedido y coordinamos la entrega por WhatsApp."]],
    footer: "Ropa original importada de Estados Unidos. Paraguay.",
    legal: "Tienda independiente. Las marcas mencionadas pertenecen a sus dueños y se nombran solo para identificar las prendas; no tenemos afiliación con ellas.",
  },
  en: {
    skip: "Skip to the shop", navShop: "Shop", navHow: "How to buy", navFaq: "Questions", cart: "Cart",
    h1: "Original clothes, brought from the United States",
    lead: "Polos, tees and caps from Tommy Hilfiger, Armani Exchange and BOSS, in Paraguay. Pick what you like and order on WhatsApp.",
    seeAll: "See all clothes", rail: "Clothes rail: scroll sideways to see more",
    shopTitle: "All clothes",
    all: "All", type: "Item", size: "Size", sort: "Sort", any: "All", anyType: "All", polo: "Polos", remera: "Tees", camisa: "Shirts", gorra: "Caps",
    prev: "See previous items", next: "See more items", askPrice: "Ask for price", askSize: "Ask for size", sizeTbc: "size to confirm", tbc: "To confirm", toBeAdded: "plus items to price", photo: "Photo", askSizeNote: "We confirm the size on WhatsApp.",
    sortNew: "Featured", sortLow: "Lowest price", sortHigh: "Highest price",
    results: n => n === 1 ? "1 item" : n + " items",
    none: "Nothing matches those filters.", clear: "Clear filters",
    sizesLeft: "Sizes", sold: "Sold out", chooseSize: "Choose your size", add: "Add to cart", added: "Added to cart",
    left: n => n === 1 ? "1 left in this size." : `${n} left in this size.`, leftAny: n => `${n} left`, allInCart: "Everything we have left is already in your cart.",
    needSize: "Choose a size to add it.", usSize: "Sizes are the ones on the label, in US sizing.",
    close: "Close", yourCart: "Your cart", emptyCart: "You haven't added anything yet.", remove: "Remove", less: "One fewer", more: "One more",
    name: "Your name", city: "City or neighborhood", note: "Comment (optional)", total: "Total", send: "Send order on WhatsApp",
    sendNote: "WhatsApp opens with your order written out. Payment and delivery are arranged there.",
    noNumber: "The shop's WhatsApp number is missing. Add it in products.js; for now WhatsApp lets you choose who to send it to.",
    msgHi: "Hi, I'd like to place this order:", msgName: "Name", msgCity: "City or neighborhood", msgNote: "Comment",
    howTitle: "Buying is a WhatsApp chat",
    steps: [["Pick your clothes", "Look at the photos and sizes, and add what you like to the cart."],
      ["Send us the order", "Tap the button in the cart and WhatsApp opens with everything written out."],
      ["We sort out the rest", "We confirm stock, size and price, and agree payment and delivery with you."]],
    faqTitle: "Common questions",
    faqs: [["Are the clothes original?", "Yes. We import original clothes from the United States and sell them in Paraguay."],
      ["Which size should I choose?", "We use the size on the label, in US sizing. If you're unsure, message us on WhatsApp before ordering."],
      ["How do I pay?", "You don't pay on the site. We confirm your order on WhatsApp first and agree the payment method there."],
      ["How do I get my order?", "Tell us your city or neighborhood in the order and we'll arrange delivery on WhatsApp."]],
    footer: "Original clothes imported from the United States. Paraguay.",
    legal: "Independent shop. The brands mentioned belong to their owners and are named only to identify the clothes; we are not affiliated with them.",
  },
};

const SIZES = ["S", "M", "L", "XL", "XXL"];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const gs = n => "Gs. " + String(n).replace(/\B(?=(\d{3})+$)/g, ".");
const price = (p, qty = 1) => p.price ? gs(p.price * qty) : t.askPrice;
const sizeText = l => byId(l.id).count ? "" : l.size ? t.size.toLowerCase() + " " + l.size : t.sizeTbc;
const byId = id => PRODUCTS.find(p => p.id === id);
const KEY = "tienda-v1";

// Things without a size are just a number.
for (const p of PRODUCTS) if (typeof p.sizes === "number") {
  p.count = p.sizes;
  p.sizes = p.count > 0 ? null : [];
}
// Counted sizes, { L: 1, XL: 3 }, become a list of what's in stock plus the counts.
for (const p of PRODUCTS) if (p.sizes && !Array.isArray(p.sizes)) {
  p.stock = p.sizes;
  p.sizes = SIZES.filter(s => p.stock[s] > 0);
}
const most = (id, size) => Math.min(9, byId(id).stock?.[size] ?? byId(id).count ?? 9);

// Saved on this device only: language, cart and the order form.
let state = { lang: "es", cart: [], name: "", city: "", note: "" };
try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
if (!TEXT[state.lang]) state.lang = "es";
state.cart = (Array.isArray(state.cart) ? state.cart : []).filter(l => { const p = byId(l.id); return p && (p.sizes ? p.sizes.includes(l.size) : !l.size); });
state.cart.forEach(l => { l.qty = Math.min(l.qty, most(l.id, l.size)); });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
const filter = { brand: "", type: "", size: "", sort: "" };
let t = TEXT[state.lang];

// ── Garment drawings, used until an item has a photo ──
let uid = 0;
function draw(p, hanging) {
  const id = "g" + uid++, tee = p.type === "remera", polo = p.type === "polo" || tee, c = esc(p.color || "#ccc"), c2 = esc(p.color2 || "#888");
  const dark = parseInt((p.color || "#cccccc").slice(1, 3), 16) * .3 + parseInt((p.color || "#cccccc").slice(3, 5), 16) * .59 + parseInt((p.color || "#cccccc").slice(5, 7), 16) * .11 < 90;
  const line = dark ? "rgba(255,255,255,.34)" : "rgba(30,15,45,.38)";
  const body = polo
    ? "M76 27 Q58 34 46 41 Q32 48 16 82 L43 97 L55 80 Q57 140 52 199 Q100 207 148 199 Q143 140 145 80 L157 97 L184 82 Q168 48 154 41 Q142 34 124 27 Q100 40 76 27Z"
    : "M76 27 Q56 34 44 42 Q31 52 27 84 L15 181 L37 185 L54 98 Q56 150 51 201 Q75 212 100 206 Q125 212 149 201 Q144 150 146 98 L163 185 L185 181 L173 84 Q169 52 156 42 Q144 34 124 27 Q100 40 76 27Z";
  const fill = p.pattern === "stripe" ? `<path d="M2 0V12M8 0V12" stroke="${c2}" stroke-width="1.6"/>`
    : p.pattern === "check" ? `<path d="M3 0V12M0 3H12" stroke="${c2}" stroke-width="4" opacity=".55"/>`
    : `<circle cx="3" cy="3" r=".7" fill="${line}" opacity=".45"/><circle cx="9" cy="9" r=".7" fill="${line}" opacity=".45"/>`;
  const dots = (tee ? [] : polo ? [58, 72, 86] : [62, 86, 110, 134, 158, 182]).map(y => `<circle cx="100" cy="${y}" r="2" fill="#fff" stroke="rgba(30,15,45,.5)" stroke-width=".7"/>`).join("");
  return `<svg viewBox="${hanging ? "0 -44 200 260" : "8 12 184 204"}" aria-hidden="true">
    <defs><pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="${c}"/>${fill}</pattern></defs>
    ${hanging ? `<path d="M100 26V-6Q100 -12 106 -16A12 12 0 1 0 88 -26" fill="none" stroke="#0b0b0b" stroke-width="4" stroke-linecap="round"/>` : ""}
    <path d="M78 27Q100 12 122 27L112 44H88Z" fill="${c}"/><path d="M78 27Q100 12 122 27L112 44H88Z" fill="rgba(20,10,35,.35)"/>
    <g stroke="${line}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
      <path d="${body}" fill="url(#${id})"/>
      <path d="${polo ? "M55 80Q53 62 60 48M145 80Q147 62 140 48M19 77L46 92M181 77L154 92" : "M54 98Q51 66 60 46M146 98Q149 66 140 46M17 169L39 173M183 169L161 173M118 86H138V106L128 112L118 106Z"}" fill="none"/>
      <path d="${tee ? "" : polo ? "M94 46V94H106V46" : "M95 46V206M105 46V206"}" fill="none"/>
      <path d="${tee ? "M76 27Q100 62 124 27L117 25Q100 50 83 25Z" : "M76 26Q80 38 100 47L87 63Q72 50 67 34ZM124 26Q120 38 100 47L113 63Q128 50 133 34Z"}" fill="url(#${id})"/>
    </g>
    <path d="M60 110Q66 150 58 196L52 199Q57 140 55 90ZM140 110Q134 150 142 196L148 199Q143 140 145 90ZM76 120Q80 160 74 198L80 199Q86 160 76 120Z" fill="rgba(20,10,35,.09)"/>
    ${dots}</svg>`;
}
const picture = (p, i = 0) => p.photos?.length ? `<img src="${esc(p.photos[i])}" alt="" loading="lazy">` : draw(p);

// The real garment, cut out of its photo and put on a hanger.
function hang(p) {
  const c = CUTOUTS[p.id], id = "c" + uid++;
  return `<svg viewBox="${c.x - 800} ${c.y - 348} 1600 1860" aria-hidden="true">
    <clipPath id="${id}"><polygon points="${c.p}"/></clipPath>
    <path transform="translate(${c.x} ${c.y}) scale(6) translate(-100 -14)" d="M100 30V-6Q100 -12 106 -16A12 12 0 1 0 88 -26" fill="none" stroke="#0b0b0b" stroke-width="4" stroke-linecap="round"/>
    <image href="${esc(p.photos[0])}" width="${c.w}" height="${c.h}" preserveAspectRatio="none" clip-path="url(#${id})"/></svg>`;
}
const label = p => `<span class="brand">${esc(p.brand)}</span><span class="name">${esc(p.name[state.lang])}</span>`;

// ── Page ──
function renderPage() {
  t = TEXT[state.lang];
  document.documentElement.lang = state.lang;
  document.title = SHOP.name;
  document.querySelectorAll("[data-shop]").forEach(e => e.textContent = SHOP.name);
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t[e.dataset.t]);
  $("lang").textContent = state.lang === "es" ? "English" : "Español";
  $("lang").lang = state.lang === "es" ? "en" : "es";
  $("rail").setAttribute("aria-label", t.rail);
  $("prev").setAttribute("aria-label", t.prev);
  $("next").setAttribute("aria-label", t.next);
  $("railList").innerHTML = PRODUCTS.filter(p => CUTOUTS[p.id] && p.sizes?.length !== 0).map((p, i) =>
    `<li><button data-open="${esc(p.id)}" style="animation-delay:${i * 60}ms" aria-label="${esc(p.brand + ", " + p.name[state.lang])}">${hang(p)}</button></li>`).join("");
  const options = (el, list) => { el.innerHTML = list.map(([v, s]) => `<option value="${v}">${s}</option>`).join(""); };
  options($("fType"), [["", t.anyType], ...["polo", "remera", "camisa", "gorra"].filter(k => PRODUCTS.some(p => p.type === k)).map(k => [k, t[k]])]);
  options($("fSize"), [["", t.any], ...SIZES.filter(s => PRODUCTS.some(p => p.sizes?.includes(s))).map(s => [s, s])]);
  $("fSort").parentElement.hidden = !PRODUCTS.some(p => p.price);
  options($("fSort"), [["", t.sortNew], ["low", t.sortLow], ["high", t.sortHigh]]);
  $("steps").innerHTML = t.steps.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("");
  $("faqs").innerHTML = t.faqs.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("");
  $("footWa").href = "https://wa.me/" + SHOP.whatsapp;
  $("footWa").hidden = !SHOP.whatsapp;
  $("footIg").href = "https://instagram.com/" + SHOP.instagram;
  $("footIg").hidden = !SHOP.instagram;
  renderGrid();
  renderCount();
}

function renderGrid() {
  $("fType").value = filter.type; $("fSize").value = filter.size; $("fSort").value = filter.sort;
  $("brands").innerHTML = ["", ...new Set(PRODUCTS.map(p => p.brand))].map(b =>
    `<button data-brand="${esc(b)}" aria-pressed="${b === filter.brand}">${esc(b || t.all)}</button>`).join("");
  const list = PRODUCTS.filter(p => (!filter.brand || p.brand === filter.brand) && (!filter.type || p.type === filter.type) && (!filter.size || p.sizes?.includes(filter.size)));
  if (filter.sort) list.sort((a, b) => !a.price - !b.price || (filter.sort === "low" ? a.price - b.price : b.price - a.price));
  $("results").textContent = t.results(list.length);
  $("grid").innerHTML = list.map(p => `<li><button class="card${p.sizes?.length === 0 ? " sold" : ""}" data-open="${esc(p.id)}">
    <span class="pic">${picture(p)}</span>${label(p)}<span class="price">${price(p)}</span>
    <span class="stock">${p.count ? t.leftAny(p.count) : !p.sizes ? t.askSize : p.sizes.length ? (p.sizes.length > 1 ? t.sizesLeft : t.size) + " " + p.sizes.join(", ") : t.sold}</span></button></li>`).join("")
    || `<li class="empty">${t.none} <button class="plain" data-clear>${t.clear}</button></li>`;
}

const renderCount = () => { $("count").textContent = state.cart.reduce((n, l) => n + l.qty, 0); };

// ── Product ──
function setHash(h) { try { history.replaceState(null, "", h || location.pathname + location.search); } catch {} }

function openProduct(id) {
  const p = byId(id);
  if (!p) return;
  $("product").innerHTML = `<button class="close" data-close aria-label="${t.close}">×</button>
    <div class="detail"><div class="shots"><div class="pic" id="shot">${picture(p)}</div>${p.photos?.length > 1 ? `<div class="thumbs">${p.photos.map((f, i) => `<button data-shot="${i}" aria-pressed="${!i}" aria-label="${t.photo} ${i + 1}"><img src="${esc(f)}" alt=""></button>`).join("")}</div>` : ""}</div>
    <form class="info" data-id="${esc(p.id)}" novalidate>
      <div><span class="brand">${esc(p.brand)}</span><h2 id="pName">${esc(p.name[state.lang])}</h2></div>
      <p class="price">${price(p)}</p>
      ${!p.sizes ? `<p>${p.count ? t.leftAny(p.count) + "." : t.askSizeNote}</p><p class="error" role="alert"></p><button class="btn">${t.add}</button>` : p.sizes.length ? `<fieldset><legend>${t.chooseSize}</legend><div class="sizes">${SIZES.map(s =>
        `<label><input type="radio" name="size" value="${s}"${p.sizes.includes(s) ? "" : " disabled"}${p.sizes.length === 1 && p.sizes[0] === s ? " checked" : ""}><span>${s}</span></label>`).join("")}</div></fieldset>
      <p class="note" id="left" aria-live="polite"></p>
      <p class="error" role="alert"></p>
      <button class="btn">${t.add}</button><p class="note">${t.usSize}</p>` : `<p><b>${t.sold}</b></p>`}
    </form></div>`;
  showLeft();
  if (!$("product").open) $("product").showModal();
  setHash("#" + p.id);
}

// "2 left", once a size with a counted stock is chosen.
function showLeft() {
  const f = $("product").querySelector("form"), size = new FormData(f).get("size"), n = byId(f.dataset.id).stock?.[size];
  if (!$("left")) return;
  $("left").textContent = n ? t.left(n) : "";
  $("left").hidden = !n;
  f.querySelector(".error").textContent = "";
}
$("product").addEventListener("change", showLeft);

$("product").addEventListener("submit", e => {
  e.preventDefault();
  const id = e.target.dataset.id, size = new FormData(e.target).get("size") || "";
  if (!size && byId(id).sizes) { e.target.querySelector(".error").textContent = t.needSize; return; }
  const line = state.cart.find(l => l.id === id && l.size === size);
  if (line && line.qty >= most(id, size)) { e.target.querySelector(".error").textContent = t.allInCart; return; }
  line ? line.qty += 1 : state.cart.push({ id, size, qty: 1 });
  save(); renderCount();
  $("product").close();
  toast(t.added);
});
$("product").addEventListener("close", () => setHash(""));

// ── Cart ──
function totalText() {
  const sum = state.cart.reduce((n, l) => n + (byId(l.id).price || 0) * l.qty, 0);
  return !sum ? t.tbc : gs(sum) + (state.cart.some(l => !byId(l.id).price) ? " + " + t.toBeAdded : "");
}

function orderLink() {
  const lines = state.cart.map(l => { const p = byId(l.id); return `• ${l.qty} x ${p.brand}, ${[p.name[state.lang], sizeText(l)].filter(Boolean).join(", ")}${p.price ? ": " + price(p, l.qty) : ""}`; });
  const extra = [["msgName", "name"], ["msgCity", "city"], ["msgNote", "note"]].filter(([, k]) => state[k].trim()).map(([m, k]) => `${t[m]}: ${state[k].trim()}`);
  return `https://wa.me/${SHOP.whatsapp}?text=` + encodeURIComponent([t.msgHi, "", ...lines, "", `${t.total}: ${totalText()}`, ...(extra.length ? ["", ...extra] : [])].join("\n"));
}

function renderCart() {
  const head = `<button class="close" data-close aria-label="${t.close}">×</button><div class="panel"><h2 id="cartTitle">${t.yourCart}</h2>`;
  $("cart").innerHTML = head + (!state.cart.length
    ? `<p>${t.emptyCart}</p><button class="btn" data-shop-now>${t.seeAll}</button></div>`
    : `<ul class="lines">${state.cart.map((l, i) => { const p = byId(l.id); return `<li><div class="pic">${picture(p)}</div><div>${label(p).replaceAll("span", "div")}
        <div class="stock">${[sizeText(l), price(p, l.qty).toLowerCase().replace("gs.", "Gs.")].filter(Boolean).join(", ")}</div>
        <div class="qty"><button data-qty="${i},-1" aria-label="${t.less}"${l.qty < 2 ? " disabled" : ""}>−</button><output>${l.qty}</output><button data-qty="${i},1" aria-label="${t.more}"${l.qty >= most(l.id, l.size) ? " disabled" : ""}>+</button>
        <button class="plain" data-remove="${i}">${t.remove}</button></div></div></li>`; }).join("")}</ul>
      <div class="fields">
        <label>${t.name}<input id="name" autocomplete="name" value="${esc(state.name)}"></label>
        <label>${t.city}<input id="city" autocomplete="address-level2" value="${esc(state.city)}"></label>
        <label>${t.note}<textarea id="note" rows="2">${esc(state.note)}</textarea></label>
      </div>
      <div class="total"><span>${t.total}</span><span>${totalText()}</span></div>
      ${SHOP.whatsapp ? "" : `<p class="owner">${t.noNumber}</p>`}
      <a class="btn" id="send" target="_blank" rel="noopener" href="${esc(orderLink())}">${t.send}</a>
      <p class="note">${t.sendNote}</p></div>`);
}
$("cart").addEventListener("input", e => { state[e.target.id] = e.target.value; save(); $("send").href = orderLink(); });

let timer;
function toast(msg) { $("toast").textContent = msg; $("toast").classList.add("on"); clearTimeout(timer); timer = setTimeout(() => $("toast").classList.remove("on"), 2200); }

const moveRail = px => $("rail").scrollBy({ left: px, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

// ── Events ──
document.addEventListener("click", e => {
  if (e.target.tagName === "DIALOG") return e.target.close();
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.open) openProduct(d.open);
  else if (d.move) moveRail(d.move * $("rail").clientWidth * .7);
  else if (d.shot) { $("shot").innerHTML = picture(byId($("product").querySelector("form").dataset.id), +d.shot); [...b.parentElement.children].forEach(x => x.setAttribute("aria-pressed", x === b)); }
  else if ("close" in d) b.closest("dialog").close();
  else if ("brand" in d) { filter.brand = d.brand; renderGrid(); [...$("brands").children].find(x => x.dataset.brand === filter.brand).focus(); }
  else if ("clear" in d) { Object.assign(filter, { brand: "", type: "", size: "" }); renderGrid(); }
  else if ("shopNow" in d) { $("cart").close(); $("tienda").scrollIntoView(); }
  else if (d.qty) { const [i, n] = d.qty.split(",").map(Number); state.cart[i].qty += n; save(); renderCount(); renderCart(); ($("cart").querySelector(`[data-qty="${d.qty}"]:enabled`) || $("cart").querySelector("[data-close]")).focus(); }
  else if (d.remove) { state.cart.splice(+d.remove, 1); save(); renderCount(); renderCart(); $("cart").querySelector("[data-close]").focus(); }
  else if (b.id === "cartBtn") { renderCart(); $("cart").showModal(); }
  else if (b.id === "lang") { state.lang = state.lang === "es" ? "en" : "es"; save(); renderPage(); }
});
for (const [id, k] of [["fType", "type"], ["fSize", "size"], ["fSort", "sort"]]) $(id).addEventListener("change", e => { filter[k] = e.target.value; renderGrid(); });
$("rail").addEventListener("keydown", e => {
  const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (dir) { e.preventDefault(); moveRail(dir * 260); }
});
const railEnds = () => { const r = $("rail"); $("prev").disabled = r.scrollLeft < 8; $("next").disabled = r.scrollLeft + r.clientWidth > r.scrollWidth - 8; };
$("rail").addEventListener("scroll", railEnds, { passive: true });
addEventListener("resize", railEnds);

const fromHash = () => { const id = location.hash.slice(1); if (byId(id)) openProduct(id); };
addEventListener("hashchange", fromHash);
renderPage();
railEnds();
fromHash();
}
