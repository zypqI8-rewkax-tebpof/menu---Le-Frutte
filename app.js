// ========= Utils =========
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
const formatPYG = (n) =>
  new Intl.NumberFormat("es-PY", {
    style: "currency",
    currency: "PYG",
    maximumFractionDigits: 0,
  }).format(n);

// ========= CONFIG =========
const BRAND_NAME = "Le Frutte Bar";
// WhatsApp del negocio (formato internacional SIN +, SIN espacios)
// Ej Paraguay: 595981000000
const WA_PHONE = "595XXXXXXXXX"; // <-- CAMBIÁ ESTO
const INSTAGRAM_URL = "https://www.instagram.com/lefruttebar/";
const MAPS_URL = "https://maps.app.goo.gl/";

// ========= Menú =========
const MENU_ITEMS = [
  // =======================
  // AÇAÍ - CAMADINHA (VASOS)
  // =======================
  {
    id: "acai-cama-200",
    name: "Camadinha (Vaso 200 ml)",
    category: "Açaí",
    desc: "Açaí, leche condensada, leche en polvo, banana, cereal, frutilla",
    price: 20000,
    img: "camadinha.jpg",
    tag: "Camadinha",
  },
  {
    id: "acai-cama-300",
    name: "Camadinha (Vaso 300 ml)",
    category: "Açaí",
    desc: "Açaí, leche condensada, leche en polvo, banana, cereal, frutilla",
    price: 25000,
    img: "camadinha.jpg",
    tag: "Camadinha",
  },
  {
    id: "acai-cama-400",
    name: "Camadinha (Vaso 400 ml)",
    category: "Açaí",
    desc: "Açaí, leche condensada, leche en polvo, banana, cereal, frutilla",
    price: 30000,
    img: "camadinha.jpg",
    tag: "Camadinha",
  },
  {
    id: "acai-cama-500",
    name: "Camadinha (Vaso 500 ml)",
    category: "Açaí",
    desc: "Açaí, leche condensada, leche en polvo, banana, cereal, frutilla",
    price: 35000,
    img: "camadinha.jpg",
    tag: "Camadinha",
  },
  {
    id: "acai-cama-700",
    name: "Camadinha (Vaso 700 ml)",
    category: "Açaí",
    desc: "Açaí, leche condensada, leche en polvo, banana, cereal, frutilla",
    price: 45000,
    img: "camadinha.jpg",
    tag: "Camadinha",
  },

  // =======================
  // AÇAÍ - BOWLS (500 ml)
  // =======================
  {
    id: "bowl-tigela",
    name: "Açaí Na Tigela (500 ml)",
    category: "Açaí Bowls",
    desc: "Açaí, banana, durazno, kiwi, granola, frutilla",
    price: 30000,
    img: "bowl.png",
    tag: "Bowl",
  },
  {
    id: "bowl-power",
    name: "Açaí Power Bowl (500 ml)",
    category: "Açaí Bowls",
    desc: "Açaí, banana, farofa de maní, mantequilla de maní, cereal de chocolate, frutilla",
    price: 30000,
    img: "bowl.png",
    tag: "Energía",
  },
  {
    id: "bowl-5leches",
    name: "Açaí 5 Leches (500 ml)",
    category: "Açaí Bowls",
    desc: "Açaí, leche en polvo, condensada, chantilli, dulce de leche, crema de chocolate blanco",
    price: 30000,
    img: "bowl.png",
    tag: "Top",
  },
  {
    id: "bowl-tropical",
    name: "Açaí Tropical Bowl (500 ml)",
    category: "Açaí Bowls",
    desc: "Açaí, coco, mburucuja, leche en polvo, condensada",
    price: 30000,
    img: "bowl.png",
    tag: "Tropical",
  },
  {
    id: "bowl-berry",
    name: "Açaí Berry Bowl (500 ml)",
    category: "Açaí Bowls",
    desc: "Açaí, leche condensada, frutillas",
    price: 35000,
    img: "bowl.png",
    tag: "Frutal",
  },
  {
    id: "bowl-honey",
    name: "Açaí Honey Bowl (500 ml)",
    category: "Açaí Bowls",
    desc: "Açaí, miel, almendras, nueces, castañas, avellanas, pistachos, banana",
    price: 35000,
    img: "bowl.png",
    tag: "Premium",
  },

  // =======================
  // AÇAÍ - ESPECIALES
  // =======================
  {
    id: "esp-bosque",
    name: "Açaí Frutos del Bosque",
    category: "Açaí Especiales",
    desc: "Açaí, frutilla, arándanos, frambuesa",
    price: 35000,
    img: "especiales.jpg",
    tag: "Especial",
  },
  {
    id: "esp-cookie",
    name: "Açaí Cookie Bowl",
    category: "Açaí Especiales",
    desc: "Açaí, americana, cookies, leche en polvo, condensada",
    price: 30000,
    img: "especiales.jpg",
    tag: "Cookie",
  },
  {
    id: "esp-pistacho",
    name: "Açaí Pistacho Bowl",
    category: "Açaí Especiales",
    desc: "Açaí, helado de pistacho, crema de pistacho, salsa de pistacho, trocitos de pistachos",
    price: 40000,
    img: "especiales.jpg",
    tag: "Gourmet",
  },

  // =======================
  // AÇAÍ POR KILO
  // =======================
  {
    id: "acai-1kg",
    name: "Açaí Puro (1 kilo)",
    category: "Açaí",
    desc: "Açaí puro por kilo",
    price: 60000,
    img: "acai puro.jpg",
    tag: "1 kg",
  },

  // =======================
  // BATIDOS
  // =======================
  {
    id: "bat-frutilla",
    name: "Batido Frutilla",
    category: "Batidos",
    desc: "Batido natural",
    price: 25000,
    img: "batidos.jpg",
  },
  {
    id: "bat-mburucuja",
    name: "Batido Mburucuja",
    category: "Batidos",
    desc: "Batido natural",
    price: 25000,
    img: "batidos.jpg",
  },
  {
    id: "bat-durazno",
    name: "Batido Durazno",
    category: "Batidos",
    desc: "Batido natural",
    price: 18000,
    img: "batidos.jpg",
  },
  {
    id: "bat-pina",
    name: "Batido Piña",
    category: "Batidos",
    desc: "Batido natural",
    price: 18000,
    img: "batidos.jpg",
  },
  {
    id: "bat-frutosrojos",
    name: "Batido Frutos Rojos",
    category: "Batidos",
    desc: "Frutilla, arándanos, frambuesas",
    price: 25000,
    img: "batidos.jpg",
    tag: "Nuevo",
  },
  {
    id: "bat-frappe",
    name: "Frappe",
    category: "Batidos",
    desc: "Café, leche, crema de leche",
    price: 25000,
    img: "batidos.jpg",
  },
  {
    id: "bat-nutella",
    name: "Batido Nutella",
    category: "Batidos",
    desc: "Nutella, leche, crema de leche",
    price: 25000,
    img: "batidos.jpg",
    tag: "Top",
  },
  {
    id: "bat-frudensada",
    name: "Frudensada",
    category: "Batidos",
    desc: "Frutillas, condensada, americana, leche",
    price: 18000,
    img: "batidos.jpg",
  },
  {
    id: "bat-greenpower",
    name: "Green Power",
    category: "Batidos",
    desc: "Naranja, piña, limón, espinaca, acelga",
    price: 18000,
    img: "batidos.jpg",
    tag: "Healthy",
  },
  {
    id: "bat-tropicana",
    name: "Tropicana",
    category: "Batidos",
    desc: "Naranja, piña, limón, menta",
    price: 18000,
    img: "batidos.jpg",
    tag: "Fresh",
  },

  // =======================
  // OTROS
  // =======================
  {
    id: "ensalada-frutas",
    name: "Ensalada de frutas (400 ml)",
    category: "Otros",
    desc: "Ensalada de frutas",
    price: 20000,
    img: "ensalada de frutas.jpg",
  },
  {
    id: "cookies",
    name: "Cookies",
    category: "Otros",
    desc: "Porción",
    price: 10000,
    img: "cookies.png",
  },
  // =======================
  // CAFETERÍA
  // =======================
  {
    id: "cafe-capuccino",
    name: "Cappuccino / Café con leche",
    category: "Cafetería",
    desc: "Cafetería Dolce Gusto",
    price: 20000,
    img: "Capuccino.jpg",
  },
];

// ========= Render Menú =========
const grid = $("#menuGrid");

function createCard(item) {
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML = `
    <div class="card__media">
      ${item.tag ? `<div class="card__tag">${item.tag}</div>` : ""}
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
    </div>
    <div class="card__body">
      <h3 class="card__title">${item.name}</h3>
      <p class="card__desc">${item.desc || ""}</p>
      <div class="card__row">
        <div class="price">${formatPYG(item.price)}</div>
        <button class="btn-add" type="button" data-id="${item.id}">
          <i class="bi bi-plus-circle"></i> Agregar
        </button>
      </div>
    </div>
  `;
  return el;
}

function renderMenu(filter = "all", q = "") {
  grid.innerHTML = "";
  const normalized = q.trim().toLowerCase();

  const items = MENU_ITEMS.filter((it) => {
    const byCategory = filter === "all" ? true : it.category === filter;
    const byQuery = !normalized
      ? true
      : [it.name, it.desc, it.category]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
    return byCategory && byQuery;
  });

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No hay productos para mostrar.";
    grid.appendChild(empty);
    return;
  }

  items.forEach((item) => grid.appendChild(createCard(item)));
}

// Chips
$$(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    $$(".chip").forEach((c) => c.classList.remove("chip--active"));
    chip.classList.add("chip--active");
    renderMenu(chip.getAttribute("data-filter"), $("#searchInput")?.value || "");
  });
});

// Search
$("#searchInput")?.addEventListener("input", (e) => {
  const active = $(".chip--active");
  const filter = active ? active.getAttribute("data-filter") : "all";
  renderMenu(filter, e.target.value);
});

// ========= SIDEBAR (Drawer) =========
const navToggle = $(".nav__toggle");
const drawer = $("#navDrawer");
const backdrop = $("#drawerBackdrop");
const drawerClose = $(".drawer__close");

function openDrawer() {
  drawer.classList.add("is-open");
  backdrop.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.setAttribute("aria-hidden", "false");
  navToggle.classList.add("is-open");
  navToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("nav-lock");
}

function closeDrawer() {
  drawer.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.setAttribute("aria-hidden", "true");
  navToggle.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-lock");
}

navToggle?.addEventListener("click", () => {
  drawer.classList.contains("is-open") ? closeDrawer() : openDrawer();
});

drawerClose?.addEventListener("click", closeDrawer);
backdrop?.addEventListener("click", closeDrawer);

drawer?.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  closeDrawer();
});

// ========= Carrito =========
const CART_KEY = "lefrutte_cart";
let cart = loadCart();

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadges();
}

function findItem(id) {
  return MENU_ITEMS.find((i) => i.id === id);
}

function addToCart(id, qty = 1) {
  const item = cart.find((x) => x.id === id);
  if (item) item.qty += qty;
  else cart.push({ id, qty });

  saveCart();
  renderCart();
  showToast("Agregado al carrito");
}

function setQty(id, qty) {
  const idx = cart.findIndex((i) => i.id === id);
  if (idx >= 0) {
    if (qty <= 0) cart.splice(idx, 1);
    else cart[idx].qty = qty;

    saveCart();
    renderCart();
  }
}

function removeFromCart(id) {
  const idx = cart.findIndex((i) => i.id === id);
  if (idx < 0) return null;
  const removed = cart[idx];
  cart.splice(idx, 1);
  saveCart();
  renderCart();
  return removed;
}

const inc = (id) => setQty(id, (cart.find((x) => x.id === id)?.qty || 0) + 1);
const dec = (id) => setQty(id, (cart.find((x) => x.id === id)?.qty || 0) - 1);

function cartTotals() {
  let subtotal = 0;
  cart.forEach((c) => {
    const p = findItem(c.id);
    if (p) subtotal += p.price * c.qty;
  });
  return { subtotal, delivery: 0, total: subtotal };
}

function updateCartBadges() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  $("#cartCount").textContent = count;
  $("#cartCountSticky").textContent = count;
  $("#cartCountDrawer").textContent = count;
}

function renderCart() {
  const wrap = $("#cartItems");
  wrap.innerHTML = "";

  if (cart.length === 0) {
    wrap.innerHTML = `<div class="muted" style="padding:14px;">Tu carrito está vacío. Agregá productos 😋</div>`;
  } else {
    cart.forEach((c) => {
      const p = findItem(c.id);
      if (!p) return;

      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img class="cart-item__img" src="${p.img}" alt="${p.name}" />
        <div>
          <p class="cart-item__title">${p.name}</p>
          <p class="muted" style="margin:0; font-size:12px;">${p.desc || ""}</p>
          <div class="cart-item__price">${formatPYG(p.price)}</div>
        </div>
        <div>
          <div class="qty">
            <button type="button" data-act="dec" data-id="${p.id}">−</button>
            <span>${c.qty}</span>
            <button type="button" data-act="inc" data-id="${p.id}">+</button>
          </div>
          <div style="margin-top:8px; text-align:right;">
            <button type="button" class="btn-add" data-act="remove" data-id="${p.id}" title="Eliminar">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
        </div>
      `;
      wrap.appendChild(row);
    });
  }

  const { subtotal, total } = cartTotals();
  $("#subtotalTxt").textContent = formatPYG(subtotal);
  $("#totalTxt").textContent = formatPYG(total);
  $("#deliveryTxt").textContent = cart.length ? "A confirmar" : "—";

  // checkout espejo
  $("#ckSubtotal").textContent = formatPYG(subtotal);
  $("#ckTotal").textContent = formatPYG(total);
  $("#ckDelivery").textContent = cart.length ? "A confirmar" : "—";

  const ckItems = $("#checkoutItems");
  ckItems.innerHTML = "";
  cart.forEach((c) => {
    const p = findItem(c.id);
    if (!p) return;
    const line = document.createElement("div");
    line.className = "ck-item";
    line.innerHTML = `<span>${c.qty}× ${p.name}</span><strong>${formatPYG(p.price * c.qty)}</strong>`;
    ckItems.appendChild(line);
  });
}

// ========= Toast (con acción) =========
let toastTimer = null;
function showToast(msg = "Hecho", opts = {}) {
  const toast = $("#toast");
  if (!toast) return;

  if (toastTimer) clearTimeout(toastTimer);
  toast.innerHTML = "";

  const text = document.createElement("span");
  text.textContent = msg;
  toast.appendChild(text);

  if (opts.actionLabel && typeof opts.onAction === "function") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = opts.actionLabel;

    // estilo inline para que se vea bien sin tocar CSS
    btn.style.marginLeft = "10px";
    btn.style.border = "none";
    btn.style.padding = "6px 10px";
    btn.style.borderRadius = "10px";
    btn.style.fontWeight = "900";
    btn.style.cursor = "pointer";
    btn.style.background = "rgba(255,255,255,.18)";
    btn.style.color = "#fff";

    btn.addEventListener("click", () => {
      toast.classList.remove("show");
      if (toastTimer) clearTimeout(toastTimer);
      opts.onAction();
    });

    toast.appendChild(btn);
  }

  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), opts.duration || 1600);
}

// ========= Modal confirm (simple) =========
function confirmModal({
  title = "Confirmar",
  message = "¿Estás seguro?",
  confirmText = "Sí",
  cancelText = "Cancelar",
} = {}) {
  return new Promise((resolve) => {
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.background = "rgba(32,31,14,.45)";
    overlay.style.backdropFilter = "blur(6px)";
    overlay.style.zIndex = "2000";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");

    const box = document.createElement("div");
    box.style.width = "min(420px, 92vw)";
    box.style.background = "rgba(255,255,255,.96)";
    box.style.border = "1px solid rgba(32,31,14,.12)";
    box.style.borderRadius = "18px";
    box.style.boxShadow = "0 24px 60px rgba(0,0,0,.18)";
    box.style.padding = "16px";

    const h = document.createElement("h3");
    h.textContent = title;
    h.style.margin = "0 0 8px";
    h.style.fontFamily = "Poppins, Inter, system-ui";

    const p = document.createElement("p");
    p.textContent = message;
    p.style.margin = "0 0 14px";

    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "10px";
    actions.style.justifyContent = "flex-end";

    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.textContent = cancelText;
    cancel.style.padding = "10px 14px";
    cancel.style.borderRadius = "999px";
    cancel.style.border = "1px solid rgba(32,31,14,.14)";
    cancel.style.background = "rgba(255,255,255,.7)";
    cancel.style.fontWeight = "900";
    cancel.style.cursor = "pointer";

    const ok = document.createElement("button");
    ok.type = "button";
    ok.textContent = confirmText;
    ok.style.padding = "10px 14px";
    ok.style.borderRadius = "999px";
    ok.style.border = "1px solid transparent";
    ok.style.background = "linear-gradient(135deg, #5B3491, #3E2273)";
    ok.style.color = "#fff";
    ok.style.fontWeight = "900";
    ok.style.cursor = "pointer";

    function cleanup(val) {
      document.removeEventListener("keydown", onKey);
      overlay.remove();
      resolve(val);
    }

    function onKey(e) {
      if (e.key === "Escape") cleanup(false);
    }

    cancel.addEventListener("click", () => cleanup(false));
    ok.addEventListener("click", () => cleanup(true));
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) cleanup(false);
    });
    document.addEventListener("keydown", onKey);

    actions.appendChild(cancel);
    actions.appendChild(ok);

    box.appendChild(h);
    box.appendChild(p);
    box.appendChild(actions);
    overlay.appendChild(box);

    document.body.appendChild(overlay);
  });
}

// ========= Carrito / Checkout UI =========
const cartDrawer = $("#cartDrawer");
const cartOverlay = $("#cartOverlay");
const checkoutModal = $("#checkoutModal");
const checkoutOverlay = $("#checkoutOverlay");

function openCart() {
  cartDrawer.classList.add("is-open");
  cartOverlay.classList.add("is-open");
  cartOverlay.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartOverlay.classList.remove("is-open");
  cartOverlay.setAttribute("aria-hidden", "true");
}

function openCheckout() {
  renderCart();
  checkoutModal.classList.add("is-open");
  checkoutOverlay.classList.add("is-open");
  checkoutOverlay.setAttribute("aria-hidden", "false");
}

function closeCheckout() {
  checkoutModal.classList.remove("is-open");
  checkoutOverlay.classList.remove("is-open");
  checkoutOverlay.setAttribute("aria-hidden", "true");
}

// ========= Vaciar carrito con confirm + undo =========
async function clearCartFlow() {
  if (cart.length === 0) return showToast("El carrito ya está vacío.");

  const ok = await confirmModal({
    title: "Vaciar carrito",
    message: "¿Querés vaciar el carrito? Esta acción se puede deshacer por 5 segundos.",
    confirmText: "Sí, vaciar",
    cancelText: "Cancelar",
  });

  if (!ok) return;

  const snapshot = JSON.parse(JSON.stringify(cart));
  cart = [];
  saveCart();
  renderCart();

  showToast("Carrito vaciado", {
    actionLabel: "Deshacer",
    duration: 5000,
    onAction: () => {
      cart = snapshot;
      saveCart();
      renderCart();
      openCart();
    },
  });
}

// ========= Clicks globales (FIX + Undo) =========
document.addEventListener("click", (e) => {
  // 1) Acciones del carrito: +, -, eliminar
  const actBtn = e.target.closest("[data-act]");
  if (actBtn) {
    const act = actBtn.dataset.act;
    const id = actBtn.dataset.id;

    if (act === "inc") inc(id);
    if (act === "dec") dec(id);

    if (act === "remove") {
      const removed = removeFromCart(id);
      if (!removed) return;

      showToast("Producto eliminado", {
        actionLabel: "Deshacer",
        duration: 5000,
        onAction: () => {
          const exists = cart.find((x) => x.id === removed.id);
          if (exists) exists.qty += removed.qty;
          else cart.push({ id: removed.id, qty: removed.qty });
          saveCart();
          renderCart();
          openCart();
        },
      });

      // Si quedó vacío, podés cerrar el carrito (UX pro)
      if (cart.length === 0) closeCart();
    }

    return; // evita que se dispare agregar
  }

  // 2) Botón "Vaciar carrito" (si existe)
  const clearBtn = e.target.closest("#clearCart");
  if (clearBtn) {
    clearCartFlow();
    return;
  }

  // 3) Agregar desde el catálogo
  const add = e.target.closest(".btn-add[data-id]:not([data-act])");
  if (add && add.dataset.id) {
    addToCart(add.dataset.id, 1);
    return;
  }
});

// ========= Insertar botón Vaciar carrito =========
function ensureClearButton() {
  const actions = $(".cart__actions");
  if (!actions) return;
  if ($("#clearCart")) return;

  const btn = document.createElement("button");
  btn.id = "clearCart";
  btn.type = "button";
  btn.className = "btn btn--ghost";
  btn.innerHTML = `<i class="bi bi-trash3"></i> Vaciar carrito`;
  actions.appendChild(btn);
}

// ========= Bind botones =========
$("#openCartBtn")?.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
});
$("#openCartBtnHero")?.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
});
$("#openCartBtnDrawer")?.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
  closeDrawer();
});
$("#stickyCart")?.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
});
$("#closeCartBtn")?.addEventListener("click", closeCart);
cartOverlay?.addEventListener("click", closeCart);

$("#goCheckout")?.addEventListener("click", () => {
  if (cart.length === 0) return showToast("Agregá productos al carrito.");
  closeCart();
  openCheckout();
});
$("#closeCheckoutBtn")?.addEventListener("click", closeCheckout);
checkoutOverlay?.addEventListener("click", closeCheckout);

// ========= WhatsApp =========
function buildWhatsMessage({ name, phone, orderType, address, payment, notes }) {
  const lines = [];
  lines.push(`🍇 *Pedido — ${BRAND_NAME}*`);
  lines.push("");

  if (name) lines.push(`👤 Cliente: ${name}`);
  if (phone) lines.push(`📞 Tel: ${phone}`);

  if (orderType === "Delivery") {
    lines.push(`🚚 Modalidad: Delivery`);
    if (address) lines.push(`📍 Dirección: ${address}`);
  } else {
    lines.push(`🏪 Modalidad: Retiro en local`);
  }

  lines.push("");
  lines.push("*Items:*");

  cart.forEach((c) => {
    const p = findItem(c.id);
    if (!p) return;
    lines.push(`• ${c.qty}× ${p.name} — ${formatPYG(p.price * c.qty)}`);
  });

  const { subtotal, total } = cartTotals();
  lines.push("");
  lines.push(`Subtotal: ${formatPYG(subtotal)}`);
  lines.push(`Total: ${formatPYG(total)} (delivery a confirmar)`);
  lines.push(`💳 Pago: ${payment}`);
  if (notes) lines.push(`📝 Notas: ${notes}`);

  lines.push("");
  lines.push("Enviado desde el menú web.");

  return lines.join("\n");
}

function openWhatsApp(msg) {
  if (!WA_PHONE || WA_PHONE.includes("X")) {
    alert("Configurá el número de WhatsApp en app.js (WA_PHONE).");
    return;
  }
  window.open(
    `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`,
    "_blank",
    "noopener"
  );
}

// Checkout validate + send
const orderTypeSel = $("#orderType");
const addressField = $("#addressField");

orderTypeSel?.addEventListener("change", () => {
  addressField.hidden = orderTypeSel.value !== "Delivery";
});

function validateCheckout() {
  const errs = {};
  const name = $("#clientName").value.trim();
  const phone = $("#clientPhone").value.trim();
  const orderType = $("#orderType").value;
  const address = $("#clientAddress").value.trim();
  const payment = $("#paymentMethod").value;
  const notes = $("#notes").value.trim();

  if (!name) errs.clientName = "Ingresá tu nombre.";
  if (!orderType) errs.orderType = "Seleccioná la modalidad.";
  if (orderType === "Delivery" && !address) errs.clientAddress = "Ingresá la dirección.";
  if (!payment) errs.paymentMethod = "Seleccioná el método de pago.";

  $$(".error").forEach((el) => (el.textContent = ""));
  Object.entries(errs).forEach(([field, msg]) => {
    const slot = $(`.error[data-for="${field}"]`);
    if (slot) slot.textContent = msg;
  });

  return {
    valid: Object.keys(errs).length === 0,
    data: { name, phone, orderType, address, payment, notes },
  };
}

$("#sendWhatsApp")?.addEventListener("click", () => {
  if (cart.length === 0) return showToast("Tu carrito está vacío.");
  const { valid, data } = validateCheckout();
  if (!valid) return showToast("Completá los datos requeridos.");
  openWhatsApp(buildWhatsMessage(data));
  closeCheckout();
});

// ========= Links directos =========
function openWhatsDirect(e) {
  e.preventDefault();
  if (!WA_PHONE || WA_PHONE.includes("X")) return alert("Configurá WA_PHONE en app.js");
  window.open(`https://wa.me/${WA_PHONE}`, "_blank", "noopener");
}

$("#whatsDirect")?.addEventListener("click", openWhatsDirect);
$("#whatsDirect2")?.addEventListener("click", openWhatsDirect);

$("#igLink")?.setAttribute("href", INSTAGRAM_URL);
$("#igLinkHero")?.setAttribute("href", INSTAGRAM_URL);
$("#igLinkContact")?.setAttribute("href", INSTAGRAM_URL);
$("#mapsLink")?.setAttribute("href", MAPS_URL);

// ========= Reveal =========
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal--visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
$$(".reveal").forEach((el) => observer.observe(el));

// ========= Init =========
$("#year").textContent = new Date().getFullYear();
renderMenu("all", "");
updateCartBadges();
renderCart();
ensureClearButton();
