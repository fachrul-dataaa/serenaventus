/* ==========================================================================
   SERENA VENTUS — Product Catalogue, Cart & WhatsApp Checkout
   Contact: fachrulhidayat75@gmail.com | WhatsApp: 081211225631 (6281211225631)
   ========================================================================== */

const STORE_CONTACT = {
  whatsappIntl: "6281211225631",
  whatsappDisplay: "0812-1122-5631",
  email: "fachrulhidayat75@gmail.com",
  storageKey: "serenaventus_cart_v1"
};

const PRODUCTS = [
  {
    id: "orions-oblige",
    index: "01",
    name: "Orion’s Oblige",
    edition: "Serena Ventus Signature",
    concentration: "Signature Edition",
    volume: "30ml",
    gender: "Male",
    timeOfWear: "All Day",
    occasion: "All Usage",
    accent: "#e04426",
    tagline: "Maskulin, Berani & Berdaya Sebar Maksimal",
    summary:
      "Perpaduan pembuka buah tropis segar dan rempah saffron yang tegas, mengalir ke jantung melati yang elegan, lalu berlabuh pada dasar ambroxan, birch, oakmoss, dan patchouli yang berkarisma.",
    quote: null,
    notesType: "pyramid",
    notes: {
      top: [
        "Mandarin",
        "Fresh Pineapple",
        "Bergamot",
        "Saffron",
        "Black Currant",
        "Apple"
      ],
      middle: ["Jasmine"],
      base: ["Ambroxan", "Musk", "Birch", "Oakmoss", "Patchouli"]
    },
    performance: {
      type: "meters",
      sillage: { score: 95, label: "Sangat Kuat" },
      projection: { score: 95, label: "Sangat Kuat" },
      longevity: { score: 90, label: "Sangat Tahan Lama" }
    },
    gallery: [
      {
        src: "Serenaventus/IMG-20261119-WA0012.jpg",
        caption: "Botol Orion’s Oblige 30ml"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0010.jpg",
        caption: "Kartu Resmi — Top, Middle & Base Notes"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0011.jpg",
        caption: "Kartu Resmi — Usage & Performance"
      }
    ]
  },
  {
    id: "trail-of-celestia",
    index: "02",
    name: "Trail Of Celestia",
    edition: "Eau de Parfume",
    concentration: "Eau de Parfume",
    volume: "30ml",
    gender: "Female",
    timeOfWear: "Evening - Night",
    occasion: "All Usage",
    accent: "#9b6bff",
    tagline: "Floral Aromatik Malam yang Meninggalkan Jejak",
    summary:
      "Wewangian malam yang anggun dan memikat. Dibuka kesegaran lavender, mandarin, black currant, dan petitgrain, diikuti orange blossom dan melati, serta ditutup kehangatan vanilla, musk, cedar, dan ambergris.",
    quote: {
      text: "Keindahan sejati adalah saat kamu melangkah pergi, tapi jejakmu tetap tertinggal di hati mereka.",
      source: "Kutipan Kemasan Resmi Trail Of Celestia"
    },
    notesType: "pyramid",
    notes: {
      top: ["Lavender", "Mandarin", "Black Currant", "Petitgrain"],
      middle: ["Orange Blossom", "Jasmine"],
      base: ["Vanilla", "Musk", "Cedar", "Ambergris"]
    },
    performance: {
      type: "meters",
      sillage: { score: 75, label: "Kuat" },
      projection: { score: 80, label: "Kuat" },
      longevity: { score: 80, label: "Tahan Lama" }
    },
    gallery: [
      {
        src: "Serenaventus/IMG-20261119-WA0026.jpg",
        caption: "Botol Trail Of Celestia 30ml"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0020.jpg",
        caption: "Kemasan Eksklusif Eau de Parfume 30ml"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0009.jpg",
        caption: "Kartu Resmi — Top, Middle & Base Notes"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0008.jpg",
        caption: "Kartu Resmi — Usage & Performance"
      }
    ]
  },
  {
    id: "harmonious-reflection",
    index: "03",
    name: "Harmonious Reflection",
    edition: "SV Monogram Collection",
    concentration: "Unisex Signature",
    volume: "Signature",
    gender: "Unisex",
    timeOfWear: "All Day",
    occasion: "All Usage",
    accent: "#2888d6",
    tagline: "Harmoni Buah Eksotis, Floral Lembut & Kayu Hangat",
    summary:
      "Komposisi unisex serbaguna dengan pembuka passion fruit, peach, pear, raspberry, dan currant leaf. Mengalir lembut melalui heliotrope serta lily of the valley menuju dasar musk, sandalwood, vanilla, dan patchouli.",
    quote: null,
    notesType: "pyramid",
    notes: {
      top: ["Passion Fruit", "Peach", "Pear", "Raspberry", "Currant Leaf"],
      middle: ["Heliotrope", "Lily Of The Valley"],
      base: ["Musk", "Sandalwood", "Vanilla", "Patchouli"]
    },
    performance: {
      type: "meters",
      sillage: { score: 85, label: "Kuat" },
      projection: { score: 85, label: "Kuat" },
      longevity: { score: 85, label: "Tahan Lama" }
    },
    gallery: [
      {
        src: "Serenaventus/IMG-20261119-WA0017.jpg",
        caption: "Botol Harmonious Reflection"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0028.jpg",
        caption: "Detail Studio Botol Monogram SV"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0019.jpg",
        caption: "Visual Lifestyle — Unisex Duo"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0014.jpg",
        caption: "Kartu Resmi — Top, Middle & Base Notes"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0013.jpg",
        caption: "Kartu Resmi — Usage & Performance"
      }
    ]
  },
  {
    id: "elysian",
    index: "04",
    name: "Elysian",
    edition: "semnoth × Serena Ventus · Extrait de Parfum",
    concentration: "Extrait de Parfum",
    volume: "30ml (1 fl/oz)",
    gender: "Female",
    timeOfWear: "All Day",
    occasion: "All Usage",
    accent: "#f07297",
    tagline: "A Touch of Elysian — Playful Yet Poised",
    summary:
      "A scent made to enchant, playful yet poised. With notes of crisp apple, soft whipped cream, and a citrusy spark of bergamot, Elysian is your daily escape to a more vibrant, confident you. Wear it anywhere, feel it everywhere.",
    quote: {
      text: "A Touch of Elysian — Wear it anywhere, feel it everywhere.",
      source: "Kolaborasi Resmi semnoth × Serena Ventus"
    },
    notesType: "single",
    notes: {
      all: ["Bergamot", "Green Apple", "Whipped Cream"]
    },
    performance: {
      type: "meters",
      sillage: { score: 85, label: "Kuat" },
      projection: { score: 85, label: "Kuat" },
      longevity: { score: 85, label: "Tahan Lama" }
    },
    gallery: [
      {
        src: "Serenaventus/IMG-20261119-WA0018.jpg",
        caption: "Elysian — Green Apple, Bergamot & Whipped Cream"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0015.jpg",
        caption: "Botol & Kemasan Extrait de Parfum 30ml"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0025.jpg",
        caption: "Kampanye semnoth × Serena Ventus"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0022.jpg",
        caption: "Kartu Resmi — Fragrance Notes"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0023.jpg",
        caption: "Kartu Resmi — Usage & Performance"
      }
    ]
  },
  {
    id: "soft-spoken",
    index: "05",
    name: "Soft Spoken.",
    edition: "Eau de Toilette",
    concentration: "Eau de Toilette",
    volume: "100ml",
    gender: "Male",
    timeOfWear: "Night",
    occasion: "All Usage",
    accent: "#8c9c84",
    tagline: "Only You can Truly Enjoy — Personal Scent Bubble",
    summary:
      "Subtly transforms from an initial sharp note into a soft, pleasing, and intimate fruity aura on your skin. It creates a personal scent bubble, designed to be beautifully enjoyed by you and those closest, rather than overpowering the room.",
    quote: {
      text: "Only You can Truly Enjoy.",
      source: "Konsep Resmi Soft Spoken. Eau de Toilette"
    },
    notesType: "profile",
    notes: {
      profile: [
        { stage: "Opening", detail: "Initial Sharp Note" },
        { stage: "Skin Aura", detail: "Soft, Pleasing & Intimate Fruity Aura" },
        { stage: "Character", detail: "Personal Scent Bubble (Non-Overpowering)" }
      ],
      tags: ["Initial Sharp Note", "Intimate Fruity Aura", "Personal Scent Bubble"]
    },
    performance: {
      type: "intimate",
      headline: "Intimate Personal Scent Bubble",
      description:
        "Dirancang khusus agar dinikmati secara dekat oleh pemakai dan orang terdekat tanpa memenuhi ruangan secara berlebihan."
    },
    gallery: [
      {
        src: "Serenaventus/IMG-20261119-WA0016.jpg",
        caption: "Botol Soft Spoken. Eau de Toilette 100ml"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0024.jpg",
        caption: "Refleksi Monokrom Soft Spoken. 100ml"
      },
      {
        src: "Serenaventus/IMG-20261119-WA0027.jpg",
        caption: "Poster Resmi — Only You can Truly Enjoy."
      },
      {
        src: "Serenaventus/IMG-20261119-WA0006.jpg",
        caption: "Kartu Resmi — Usage Guide"
      }
    ]
  }
];

/* ==========================================================================
   SVG Icons
   ========================================================================== */

function getTimeIcon(time) {
  if (time === "All Day") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M12 3v18"></path>
      <path d="M9.5 8.5a3.5 3.5 0 0 0 0 7 4.2 4.2 0 0 1 0-7Z" fill="currentColor"></path>
      <circle cx="16.2" cy="12" r="1.8" fill="currentColor"></circle>
    </svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor" fill-opacity="0.2"></path>
  </svg>`;
}

function getOccasionIcon() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="2.5" y="9" width="11" height="9" rx="1.5"></rect>
    <path d="M6 9V7a2 2 0 0 1 4 0v2"></path>
    <path d="M17.5 4h3l-.4 4.2a2.6 2.6 0 0 1-2.6 2.3 2.6 2.6 0 0 1-2.6-2.3L14.5 4h3Z"></path>
    <path d="M17.5 10.5V18"></path>
    <path d="M15.5 18h4"></path>
  </svg>`;
}

function getGenderIcon(gender) {
  if (gender === "Male") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="10" cy="14" r="5"></circle>
      <path d="M19 5l-5.4 5.4"></path>
      <path d="M14 5h5v5"></path>
    </svg>`;
  }
  if (gender === "Female") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="9" r="5"></circle>
      <path d="M12 14v7"></path>
      <path d="M9 18h6"></path>
    </svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="9.5" cy="11.5" r="4"></circle>
    <path d="M9.5 15.5V21"></path>
    <path d="M7.5 18.5h4"></path>
    <circle cx="14" cy="11" r="4"></circle>
    <path d="M17 8l3.5-3.5"></path>
    <path d="M17 4.5h3.5V8"></path>
  </svg>`;
}

function renderArcGauge(score, label, detailed = false) {
  const arcLength = 88;
  const offset = arcLength - (arcLength * score) / 100;
  return `
    <div class="${detailed ? "dialog-gauge-card" : "gauge-item"}">
      <svg class="gauge-svg" viewBox="0 0 72 42" role="img" aria-label="${label} ${score}%">
        <path class="gauge-track" d="M 8 36 A 28 28 0 0 1 64 36"></path>
        <path
          class="gauge-fill"
          d="M 8 36 A 28 28 0 0 1 64 36"
          stroke-dasharray="${arcLength}"
          stroke-dashoffset="${offset.toFixed(1)}"
        ></path>
      </svg>
      <span class="gauge-label">${label}</span>
      ${detailed ? `<span class="dialog-gauge-score">${score}%</span>` : ""}
    </div>
  `;
}

function getAllSearchableNotes(product) {
  if (product.notesType === "pyramid") {
    return [...product.notes.top, ...product.notes.middle, ...product.notes.base];
  }
  if (product.notesType === "single") {
    return [...product.notes.all];
  }
  return [...product.notes.tags];
}

function getPreviewNotes(product) {
  const all = getAllSearchableNotes(product);
  const maxVisible = 5;
  const shown = all.slice(0, maxVisible);
  const remaining = all.length - shown.length;
  return { shown, remaining };
}

/* ==========================================================================
   Application & Cart State
   ========================================================================== */

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORE_CONTACT.storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry) =>
        entry &&
        typeof entry.id === "string" &&
        Number.isInteger(entry.qty) &&
        entry.qty > 0 &&
        PRODUCTS.some((p) => p.id === entry.id)
    );
  } catch {
    return [];
  }
}

function saveCartToStorage(cart) {
  try {
    localStorage.setItem(STORE_CONTACT.storageKey, JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

const state = {
  activeProductIndex: 0,
  cart: loadCartFromStorage()
};

const dom = {
  heroStrip: document.getElementById("heroStrip"),
  catalogGrid: document.getElementById("catalogGrid"),
  comparisonBody: document.getElementById("comparisonBody"),

  // Product Detail Modal
  dialog: document.getElementById("productDialog"),
  dialogShell: document.getElementById("dialogShell"),
  dialogCounter: document.getElementById("dialogCounter"),
  dialogBody: document.getElementById("dialogBody"),
  prevProductBtn: document.getElementById("prevProductBtn"),
  nextProductBtn: document.getElementById("nextProductBtn"),
  closeDialogBtn: document.getElementById("closeDialogBtn"),

  // Cart & Checkout Drawer
  openCartBtn: document.getElementById("openCartBtn"),
  cartBadge: document.getElementById("cartBadge"),
  floatingCartBar: document.getElementById("floatingCartBar"),
  floatingCartBtn: document.getElementById("floatingCartBtn"),
  floatingCartText: document.getElementById("floatingCartText"),
  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  browseFromCartBtn: document.getElementById("browseFromCartBtn"),
  cartEmptyState: document.getElementById("cartEmptyState"),
  cartFilledState: document.getElementById("cartFilledState"),
  cartTotalQty: document.getElementById("cartTotalQty"),
  cartItemsList: document.getElementById("cartItemsList"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  checkoutForm: document.getElementById("checkoutForm"),
  buyerName: document.getElementById("buyerName"),
  buyerPhone: document.getElementById("buyerPhone"),
  buyerAddress: document.getElementById("buyerAddress"),
  buyerNotes: document.getElementById("buyerNotes"),
  checkoutError: document.getElementById("checkoutError"),
  copyOrderBtn: document.getElementById("copyOrderBtn"),
  toastRegion: document.getElementById("toastRegion")
};

/* ==========================================================================
   Cart Helpers
   ========================================================================== */

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getCartQty(productId) {
  const item = state.cart.find((i) => i.id === productId);
  return item ? item.qty : 0;
}

function getTotalCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function showToast(message) {
  const el = document.createElement("div");
  el.className = "toast-item";
  el.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${message}</span>`;
  dom.toastRegion.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

function addToCart(productId, qty = 1, { silent = false } = {}) {
  const product = getProductById(productId);
  if (!product) return;

  const existing = state.cart.find((i) => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }

  saveCartToStorage(state.cart);
  renderCartUI();
  renderCatalog();

  dom.cartBadge.classList.remove("is-bump");
  void dom.cartBadge.offsetWidth;
  dom.cartBadge.classList.add("is-bump");
  setTimeout(() => dom.cartBadge.classList.remove("is-bump"), 280);

  if (!silent) {
    showToast(`${product.name} (${qty}×) ditambahkan ke keranjang`);
  }
}

function updateCartItemQty(productId, delta) {
  const idx = state.cart.findIndex((i) => i.id === productId);
  if (idx === -1) return;

  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }

  saveCartToStorage(state.cart);
  renderCartUI();
  renderCatalog();
}

function removeCartItem(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveCartToStorage(state.cart);
  renderCartUI();
  renderCatalog();
}

function clearCart() {
  state.cart = [];
  saveCartToStorage(state.cart);
  renderCartUI();
  renderCatalog();
  showToast("Keranjang dikosongkan");
}

function openCartDrawer() {
  if (dom.dialog.open) {
    dom.dialog.close();
  }
  renderCartUI();
  if (!dom.cartDrawer.open) {
    dom.cartDrawer.showModal();
  }
}

function buildWhatsAppOrderText({ requireCustomerInfo = true } = {}) {
  const name = dom.buyerName.value.trim();
  const phone = dom.buyerPhone.value.trim();
  const address = dom.buyerAddress.value.trim();
  const notes = dom.buyerNotes.value.trim();

  if (state.cart.length === 0) {
    return { error: "Keranjang masih kosong. Tambahkan produk terlebih dahulu." };
  }

  if (requireCustomerInfo && (!name || !address)) {
    return {
      error: "Mohon lengkapi Nama Lengkap dan Alamat Pengiriman terlebih dahulu sebelum checkout."
    };
  }

  const totalQty = getTotalCartCount();
  const itemLines = state.cart.map((entry, idx) => {
    const p = getProductById(entry.id);
    const spec = p.volume !== "Signature" ? `${p.concentration} · ${p.volume}` : p.concentration;
    return `${idx + 1}. ${p.name} (${spec}) — ${entry.qty} botol`;
  });

  const lines = [
    "Halo *Serena Ventus*, saya ingin memesan produk berikut:",
    "",
    "*Daftar Pesanan:*",
    ...itemLines,
    "",
    `*Total Item:* ${totalQty} botol`
  ];

  if (name || phone || address || notes) {
    lines.push("", "*Data Pemesan:*");
    if (name) lines.push(`Nama: ${name}`);
    if (phone) lines.push(`No. HP/WA: ${phone}`);
    if (address) lines.push(`Alamat: ${address}`);
    if (notes) lines.push(`Catatan: ${notes}`);
  }

  lines.push("", "Mohon konfirmasi total harga dan ongkos kirim. Terima kasih!");
  return { text: lines.join("\n") };
}

/* ==========================================================================
   Rendering Functions
   ========================================================================== */

function renderCartUI() {
  const totalCount = getTotalCartCount();
  dom.cartBadge.textContent = String(totalCount);
  dom.cartTotalQty.textContent = String(totalCount);

  // Floating quick cart bar
  if (totalCount > 0) {
    dom.floatingCartBar.hidden = false;
    const variantCount = state.cart.length;
    dom.floatingCartText.textContent = `${totalCount} botol (${variantCount} varian) di keranjang`;
  } else {
    dom.floatingCartBar.hidden = true;
  }

  if (state.cart.length === 0) {
    dom.cartEmptyState.hidden = false;
    dom.cartFilledState.hidden = true;
    dom.cartItemsList.innerHTML = "";
    return;
  }

  dom.cartEmptyState.hidden = true;
  dom.cartFilledState.hidden = false;
  dom.checkoutError.hidden = true;

  dom.cartItemsList.innerHTML = state.cart
    .map((entry) => {
      const p = getProductById(entry.id);
      if (!p) return "";
      return `
        <li class="cart-item">
          <img src="${p.gallery[0].src}" alt="${p.name}" class="cart-item-img" width="62" height="62">
          <div class="cart-item-content">
            <div class="cart-item-top">
              <div>
                <h4 class="cart-item-name">${p.name}</h4>
                <p class="cart-item-meta">${p.concentration} · ${p.volume} · ${p.gender}</p>
              </div>
              <button
                type="button"
                class="cart-remove-btn"
                data-cart-remove="${p.id}"
                aria-label="Hapus ${p.name} dari keranjang"
                title="Hapus"
              >&times;</button>
            </div>
            <div class="cart-item-controls">
              <div class="qty-stepper" aria-label="Jumlah ${p.name}">
                <button type="button" class="qty-btn" data-cart-dec="${p.id}" aria-label="Kurangi jumlah">−</button>
                <span class="qty-value">${entry.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="${p.id}" aria-label="Tambah jumlah">+</button>
              </div>
              <span class="cart-item-tag">${entry.qty} botol</span>
            </div>
          </div>
        </li>
      `;
    })
    .join("");
}

function renderHeroStrip() {
  dom.heroStrip.innerHTML = PRODUCTS.map(
    (p) => `
      <button
        type="button"
        class="strip-item"
        style="--accent: ${p.accent};"
        data-open-product="${p.id}"
        aria-label="Lihat detail ${p.name}"
      >
        <img src="${p.gallery[0].src}" alt="${p.name}" class="strip-thumb" width="52" height="52" loading="eager">
        <span class="strip-info">
          <span class="strip-name">${p.name}</span>
          <span class="strip-sub">${p.gender} · ${p.timeOfWear}</span>
        </span>
      </button>
    `
  ).join("");
}

function renderCatalog() {
  dom.catalogGrid.className = "catalog-grid is-five";

  dom.catalogGrid.innerHTML = PRODUCTS
    .map((p, idx) => {
      const { shown, remaining } = getPreviewNotes(p);
      const secondaryImg = p.gallery[1] ? p.gallery[1].src : null;
      const isLcpCandidate = idx < 2;
      const inCartQty = getCartQty(p.id);

      const performanceMarkup =
        p.performance.type === "meters"
          ? `<div class="gauge-strip" aria-label="Performa aroma">
              ${renderArcGauge(p.performance.sillage.score, "Sillage")}
              ${renderArcGauge(p.performance.projection.score, "Projection")}
              ${renderArcGauge(p.performance.longevity.score, "Longevity")}
            </div>`
          : `<div class="intimate-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="4"></circle>
                <circle cx="12" cy="12" r="8.5" stroke-dasharray="3 3"></circle>
              </svg>
              <span><strong>${p.performance.headline}</strong> · Aura intim dekat di kulit</span>
            </div>`;

      return `
        <article class="product-card" style="--accent: ${p.accent};" role="listitem">
          <div class="card-media" data-open-product="${p.id}" tabindex="0" role="button" aria-label="Buka detail ${p.name}">
            <img
              src="${p.gallery[0].src}"
              alt="${p.name} — Serena Ventus"
              class="card-img card-img-primary"
              loading="${isLcpCandidate ? "eager" : "lazy"}"
              decoding="async"
              ${isLcpCandidate ? 'fetchpriority="high"' : ""}
            >
            ${
              secondaryImg
                ? `<img
                    src="${secondaryImg}"
                    alt=""
                    aria-hidden="true"
                    class="card-img card-img-secondary"
                    loading="lazy"
                    decoding="async"
                  >`
                : ""
            }
            <div class="card-media-overlay"></div>
            <div class="card-badges-top">
              <span class="badge-glass">
                <span class="badge-accent-dot" aria-hidden="true"></span>
                ${p.index} · ${p.gender}
              </span>
              <span class="badge-count">${p.gallery.length} Foto</span>
            </div>
          </div>

          <div class="card-body">
            <div class="card-head">
              <div>
                <p class="card-edition">${p.edition}</p>
                <h3 class="card-title">${p.name}</h3>
              </div>
              <span class="card-volume">${p.volume}</span>
            </div>

            <div class="usage-row">
              <span class="usage-pill">${getTimeIcon(p.timeOfWear)} ${p.timeOfWear}</span>
              <span class="usage-pill">${getOccasionIcon()} ${p.occasion}</span>
              <span class="usage-pill">${getGenderIcon(p.gender)} ${p.gender}</span>
            </div>

            <p class="card-summary">${p.summary}</p>

            <div class="card-notes-box">
              <span class="card-notes-label">
                ${p.notesType === "profile" ? "Karakter Aroma" : "Highlight Notes"}
              </span>
              <div class="notes-tags">
                ${shown.map((n) => `<span class="note-tag">${n}</span>`).join("")}
                ${remaining > 0 ? `<span class="note-tag note-tag-more">+${remaining} lainnya</span>` : ""}
              </div>
            </div>

            ${performanceMarkup}

            <div class="card-footer">
              <button type="button" class="btn-card-detail" data-open-product="${p.id}">
                Detail
              </button>
              <button type="button" class="btn-card-add" data-add-cart="${p.id}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                <span>+ Keranjang</span>
                ${inCartQty > 0 ? `<span class="qty-pill">${inCartQty}</span>` : ""}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderComparisonTable() {
  dom.comparisonBody.innerHTML = PRODUCTS.map((p) => {
    const notesSummary =
      p.notesType === "pyramid"
        ? `<strong>Top:</strong> ${p.notes.top.slice(0, 3).join(", ")}${p.notes.top.length > 3 ? "…" : ""}<br><strong>Base:</strong> ${p.notes.base.slice(0, 3).join(", ")}${p.notes.base.length > 3 ? "…" : ""}`
        : p.notesType === "single"
        ? `<strong>Notes:</strong> ${p.notes.all.join(", ")}`
        : `<strong>Profil:</strong> Initial Sharp Note → Soft Intimate Fruity Aura`;

    const perfMarkup =
      p.performance.type === "meters"
        ? `<div class="mini-bars" style="--accent: ${p.accent};">
            <div class="mini-bar-row"><span>SIL</span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:${p.performance.sillage.score}%"></div></div></div>
            <div class="mini-bar-row"><span>PRJ</span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:${p.performance.projection.score}%"></div></div></div>
            <div class="mini-bar-row"><span>LNG</span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:${p.performance.longevity.score}%"></div></div></div>
          </div>`
        : `<span style="color: var(--text-primary); font-weight: 500;">Intimate Scent Bubble</span><br><span style="font-size: 0.72rem; color: var(--text-muted);">Personal close-skin trail</span>`;

    return `
      <tr>
        <td>
          <div class="table-product-cell">
            <img src="${p.gallery[0].src}" alt="${p.name}" class="table-thumb" width="46" height="46" loading="lazy">
            <div>
              <span class="table-product-name">${p.name}</span>
              <span class="table-product-sub">${p.index} · ${p.edition}</span>
            </div>
          </div>
        </td>
        <td>${p.concentration}<br><span style="color: var(--gold); font-size: 0.76rem;">${p.volume}</span></td>
        <td>${p.gender}</td>
        <td>${p.timeOfWear}<br><span style="font-size: 0.75rem; color: var(--text-muted);">${p.occasion}</span></td>
        <td>${notesSummary}</td>
        <td>${perfMarkup}</td>
        <td class="col-action">
          <div class="table-actions">
            <button type="button" class="btn-table-open" data-open-product="${p.id}">Detail</button>
            <button type="button" class="btn-table-add" data-add-cart="${p.id}">+ Keranjang</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

/* ==========================================================================
   Product Detail Modal (<dialog>)
   ========================================================================== */

function renderDialogContent(product) {
  dom.dialogShell.style.setProperty("--accent", product.accent);
  dom.dialogCounter.textContent = `${product.index} / 0${PRODUCTS.length}`;

  let notesBlockHtml = "";
  if (product.notesType === "pyramid") {
    notesBlockHtml = `
      <div class="dialog-block">
        <h3 class="dialog-block-title">Olfactory Pyramid</h3>
        <div class="pyramid-list">
          <div class="pyramid-tier">
            <span class="pyramid-label">Top Notes</span>
            <div class="pyramid-notes">
              ${product.notes.top.map((n) => `<span class="note-tag">${n}</span>`).join("")}
            </div>
          </div>
          <div class="pyramid-tier">
            <span class="pyramid-label">Middle Notes</span>
            <div class="pyramid-notes">
              ${product.notes.middle.map((n) => `<span class="note-tag">${n}</span>`).join("")}
            </div>
          </div>
          <div class="pyramid-tier">
            <span class="pyramid-label">Base Notes</span>
            <div class="pyramid-notes">
              ${product.notes.base.map((n) => `<span class="note-tag">${n}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (product.notesType === "single") {
    notesBlockHtml = `
      <div class="dialog-block">
        <h3 class="dialog-block-title">Fragrance Notes</h3>
        <div class="pyramid-notes">
          ${product.notes.all.map((n) => `<span class="note-tag">${n}</span>`).join("")}
        </div>
      </div>
    `;
  } else {
    notesBlockHtml = `
      <div class="dialog-block">
        <h3 class="dialog-block-title">Evolusi &amp; Karakter Aroma</h3>
        <div class="pyramid-list">
          ${product.notes.profile
            .map(
              (tier) => `
                <div class="pyramid-tier">
                  <span class="pyramid-label">${tier.stage}</span>
                  <div class="pyramid-notes">
                    <span class="note-tag">${tier.detail}</span>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  const perfBlockHtml =
    product.performance.type === "meters"
      ? `
        <div class="dialog-block">
          <h3 class="dialog-block-title">Performa Wewangian</h3>
          <div class="dialog-gauges">
            ${renderArcGauge(product.performance.sillage.score, "Sillage", true)}
            ${renderArcGauge(product.performance.projection.score, "Projection", true)}
            ${renderArcGauge(product.performance.longevity.score, "Longevity", true)}
          </div>
        </div>
      `
      : `
        <div class="dialog-block">
          <h3 class="dialog-block-title">Karakter Performa</h3>
          <div class="intimate-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <circle cx="12" cy="12" r="4"></circle>
              <circle cx="12" cy="12" r="8.5" stroke-dasharray="3 3"></circle>
            </svg>
            <div>
              <strong>${product.performance.headline}</strong>
              <div style="margin-top: 2px;">${product.performance.description}</div>
            </div>
          </div>
        </div>
      `;

  const quoteHtml = product.quote
    ? `
      <blockquote class="dialog-quote">
        “${product.quote.text}”
        <span class="dialog-quote-caption">${product.quote.source}</span>
      </blockquote>
    `
    : "";

  dom.dialogBody.innerHTML = `
    <div class="dialog-gallery">
      <div class="dialog-main-stage" id="dialogMainStage">
        <img
          src="${product.gallery[0].src}"
          alt="${product.gallery[0].caption}"
          class="dialog-main-img"
          id="dialogMainImg"
        >
        <span class="dialog-caption" id="dialogCaption">${product.gallery[0].caption}</span>
      </div>
      <div class="dialog-thumbs" role="list" aria-label="Galeri foto ${product.name}">
        ${product.gallery
          .map(
            (img, i) => `
              <button
                type="button"
                class="dialog-thumb-btn ${i === 0 ? "is-active" : ""}"
                data-gallery-index="${i}"
                aria-label="Tampilkan ${img.caption}"
              >
                <img src="${img.src}" alt="${img.caption}" loading="lazy">
              </button>
            `
          )
          .join("")}
      </div>
    </div>

    <div class="dialog-details">
      <div>
        <p class="dialog-kicker">${product.edition}</p>
        <h2 class="dialog-title" id="dialogTitle">${product.name}</h2>
        <div class="dialog-meta-line">
          <span class="card-volume">${product.volume}</span>
          <span class="usage-pill">${product.concentration}</span>
        </div>
      </div>

      <div class="dialog-order-bar">
        <div class="qty-stepper" aria-label="Pilih jumlah botol">
          <button type="button" class="qty-btn" id="dialogQtyDec" aria-label="Kurangi jumlah">−</button>
          <span class="qty-value" id="dialogQtyVal">1</span>
          <button type="button" class="qty-btn" id="dialogQtyInc" aria-label="Tambah jumlah">+</button>
        </div>
        <button type="button" class="btn-primary" id="dialogAddCartBtn">
          + Tambah ke Keranjang
        </button>
        <button type="button" class="btn-buy-now" id="dialogCheckoutNowBtn">
          Checkout Sekarang
        </button>
      </div>

      ${quoteHtml}

      <p class="dialog-description">${product.summary}</p>

      ${notesBlockHtml}

      <div class="dialog-block">
        <h3 class="dialog-block-title">Panduan Pemakaian (Usage)</h3>
        <div class="usage-specs-grid">
          <div class="usage-spec-box">
            ${getTimeIcon(product.timeOfWear)}
            <span class="usage-spec-value">${product.timeOfWear}</span>
            <span class="usage-spec-label">Waktu</span>
          </div>
          <div class="usage-spec-box">
            ${getOccasionIcon()}
            <span class="usage-spec-value">${product.occasion}</span>
            <span class="usage-spec-label">Acara</span>
          </div>
          <div class="usage-spec-box">
            ${getGenderIcon(product.gender)}
            <span class="usage-spec-value">${product.gender}</span>
            <span class="usage-spec-label">Gender</span>
          </div>
        </div>
      </div>

      ${perfBlockHtml}
    </div>
  `;

  // Wire gallery thumbnail switcher
  const mainImg = dom.dialogBody.querySelector("#dialogMainImg");
  const mainCaption = dom.dialogBody.querySelector("#dialogCaption");
  const thumbs = dom.dialogBody.querySelectorAll(".dialog-thumb-btn");

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.galleryIndex);
      const item = product.gallery[idx];
      if (!item) return;

      mainImg.src = item.src;
      mainImg.alt = item.caption;
      mainCaption.textContent = item.caption;

      thumbs.forEach((t) => t.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });

  // Wire quantity & order controls in modal
  let selectedQty = 1;
  const qtyVal = dom.dialogBody.querySelector("#dialogQtyVal");
  dom.dialogBody.querySelector("#dialogQtyDec").addEventListener("click", () => {
    if (selectedQty > 1) {
      selectedQty -= 1;
      qtyVal.textContent = String(selectedQty);
    }
  });
  dom.dialogBody.querySelector("#dialogQtyInc").addEventListener("click", () => {
    selectedQty += 1;
    qtyVal.textContent = String(selectedQty);
  });
  dom.dialogBody.querySelector("#dialogAddCartBtn").addEventListener("click", () => {
    addToCart(product.id, selectedQty);
  });
  dom.dialogBody.querySelector("#dialogCheckoutNowBtn").addEventListener("click", () => {
    addToCart(product.id, selectedQty, { silent: true });
    openCartDrawer();
  });

  dom.dialogBody.scrollTop = 0;
}

function openProductById(productId) {
  const index = PRODUCTS.findIndex((p) => p.id === productId);
  if (index === -1) return;

  state.activeProductIndex = index;
  renderDialogContent(PRODUCTS[index]);

  if (!dom.dialog.open) {
    dom.dialog.showModal();
  }
}

function stepProduct(delta) {
  state.activeProductIndex =
    (state.activeProductIndex + delta + PRODUCTS.length) % PRODUCTS.length;
  renderDialogContent(PRODUCTS[state.activeProductIndex]);
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */

function bindEvents() {
  // Delegated click handlers
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(addBtn.dataset.addCart, 1);
      return;
    }

    const openTrigger = e.target.closest("[data-open-product]");
    if (openTrigger) {
      openProductById(openTrigger.dataset.openProduct);
      return;
    }

    const decBtn = e.target.closest("[data-cart-dec]");
    if (decBtn) {
      updateCartItemQty(decBtn.dataset.cartDec, -1);
      return;
    }

    const incBtn = e.target.closest("[data-cart-inc]");
    if (incBtn) {
      updateCartItemQty(incBtn.dataset.cartInc, 1);
      return;
    }

    const remBtn = e.target.closest("[data-cart-remove]");
    if (remBtn) {
      removeCartItem(remBtn.dataset.cartRemove);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const cardMedia = e.target.closest(".card-media[data-open-product]");
      if (cardMedia) {
        e.preventDefault();
        openProductById(cardMedia.dataset.openProduct);
      }
    }

    if (dom.dialog.open) {
      if (e.key === "ArrowLeft") stepProduct(-1);
      if (e.key === "ArrowRight") stepProduct(1);
    }
  });

  // Product detail dialog controls
  dom.closeDialogBtn.addEventListener("click", () => dom.dialog.close());
  dom.prevProductBtn.addEventListener("click", () => stepProduct(-1));
  dom.nextProductBtn.addEventListener("click", () => stepProduct(1));
  dom.dialog.addEventListener("click", (e) => {
    if (e.target === dom.dialog) dom.dialog.close();
  });

  // Cart drawer controls
  dom.openCartBtn.addEventListener("click", openCartDrawer);
  dom.floatingCartBtn.addEventListener("click", openCartDrawer);
  dom.closeCartBtn.addEventListener("click", () => dom.cartDrawer.close());
  dom.browseFromCartBtn.addEventListener("click", () => {
    dom.cartDrawer.close();
    document.getElementById("koleksi").scrollIntoView({ behavior: "smooth" });
  });
  dom.clearCartBtn.addEventListener("click", clearCart);
  dom.cartDrawer.addEventListener("click", (e) => {
    if (e.target === dom.cartDrawer) dom.cartDrawer.close();
  });

  // Checkout submit -> Direct WhatsApp order
  dom.checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const result = buildWhatsAppOrderText({ requireCustomerInfo: true });

    if (result.error) {
      dom.checkoutError.textContent = result.error;
      dom.checkoutError.hidden = false;
      if (!dom.buyerName.value.trim()) {
        dom.buyerName.focus();
      } else if (!dom.buyerAddress.value.trim()) {
        dom.buyerAddress.focus();
      }
      return;
    }

    dom.checkoutError.hidden = true;
    const waUrl = `https://wa.me/${STORE_CONTACT.whatsappIntl}?text=${encodeURIComponent(result.text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    showToast("Membuka WhatsApp untuk mengirim pesanan...");
  });

  // Copy order text fallback
  dom.copyOrderBtn.addEventListener("click", async () => {
    const result = buildWhatsAppOrderText({ requireCustomerInfo: false });
    if (result.error) {
      dom.checkoutError.textContent = result.error;
      dom.checkoutError.hidden = false;
      return;
    }
    dom.checkoutError.hidden = true;
    try {
      await navigator.clipboard.writeText(result.text);
      showToast("Format pesanan disalin ke clipboard");
    } catch {
      showToast("Gagal menyalin otomatis, silakan gunakan tombol WhatsApp");
    }
  });
}

/* ==========================================================================
   Init
   ========================================================================== */

renderHeroStrip();
renderCatalog();
renderComparisonTable();
renderCartUI();
bindEvents();
