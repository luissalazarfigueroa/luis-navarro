/* ==========================================================================
   LUIS NAVARRO — CATÁLOGO, VISTA DE OBRA, BOLSA Y CHECKOUT
   ========================================================================== */
(() => {
  "use strict";

  const WORKS = [
    {
      id: "LN-01",
      title: "Archivo Vicaría de la Solidaridad",
      year: 1979,
      series: "Memoria",
      orientation: "horizontal",
      ratioLabel: "3:2",
      basePrice: 85000,
      src: "https://www.captionmagazine.org/wp-content/uploads/2021/07/RS2349_NIZ-19-scr.jpg",
      note: "Registro documental realizado durante su labor en la Vicaría de la Solidaridad y la revista Solidaridad, testimonio visual de la resistencia y la defensa de los derechos humanos en Chile."
    },
    {
      id: "LN-02",
      title: "Niños de Puerto Montt",
      year: 1978,
      series: "Memoria",
      orientation: "vertical",
      ratioLabel: "2:3",
      basePrice: 95000,
      src: "https://mac.uchile.cl/wp-content/uploads/2022/08/Navarro.jpg",
      note: "Captada en noviembre de 1978 en Puerto Montt durante una cobertura para la revista Solidaridad. Obra perteneciente a la colección permanente del Museo de Arte Contemporáneo (MAC), Universidad de Chile."
    },
    {
      id: "LN-03",
      title: "Las Tres Gitanas",
      year: 1981,
      series: "Foturí",
      orientation: "vertical",
      ratioLabel: "3:4",
      basePrice: 80000,
      src: "https://baxtalo.wordpress.com/wp-content/uploads/2015/03/las-tres-gitanas.jpg",
      note: "Paseo Ahumada, Santiago. Primera fotografía de su ensayo de más de tres décadas junto a familias gitanas Kalderash en Chile."
    },
    {
      id: "LN-04",
      title: "El Cristo de los Pobres",
      year: 1980,
      series: "Memoria",
      orientation: "horizontal",
      ratioLabel: "3:2",
      basePrice: 90000,
      src: "https://www.captionmagazine.org/wp-content/uploads/2021/07/RS2333_NIZ-3-scr.jpg",
      note: "Basural en población La Legua, Santiago. Parte del archivo exhibido en la muestra Fotografías de la Memoria en Centex, Valparaíso."
    },
    {
      id: "LN-05",
      title: "El Té",
      year: 1992,
      series: "Foturí",
      orientation: "vertical",
      ratioLabel: "2:3",
      basePrice: 75000,
      src: "https://baxtalo.wordpress.com/wp-content/uploads/2015/03/dsc_05891.jpg",
      note: "Escena cotidiana de la comunidad Kalderash; composición de luz natural heredera de la pintura flamenca que marcó la formación inicial del autor."
    },
    {
      id: "LN-06",
      title: "Testimonio de la Resistencia",
      year: 1981,
      series: "Memoria",
      orientation: "horizontal",
      ratioLabel: "3:2",
      basePrice: 85000,
      src: "https://www.captionmagazine.org/wp-content/uploads/2021/07/RS2350_NIZ-20-scr.jpg",
      note: "Cobertura callejera y prensa independiente en Santiago durante el periodo de fundación de la Asociación de Fotógrafos Independientes (AFI)."
    },
    {
      id: "LN-07",
      title: "Campamento Kalderash",
      year: 1996,
      series: "Foturí",
      orientation: "horizontal",
      ratioLabel: "3:2",
      basePrice: 75000,
      src: "https://baxtalo.wordpress.com/wp-content/uploads/2015/03/dsc_06101.jpg",
      note: "Ensayo fotográfico junto al pueblo Rrom en Chile, compilado en la exposición del Centro Cultural Estación Mapocho y el libro Foturí (Ocho Libros)."
    },
    {
      id: "LN-08",
      title: "Foturí — Horizonte",
      year: 2004,
      series: "Foturí",
      orientation: "horizontal",
      ratioLabel: "2:1",
      basePrice: 90000,
      src: "https://baxtalo.wordpress.com/wp-content/uploads/2015/03/foturi.jpg",
      note: "Composición panorámica de la serie Foturí. Impresa respetando íntegramente el encuadre apaisado original del autor."
    }
  ];

  const SIZES = [
    {
      id: "small",
      name: "Pequeño",
      delta: 0,
      cm: { horizontal: "20 × 30 cm", vertical: "30 × 20 cm", panoramic: "20 × 40 cm" }
    },
    {
      id: "medium",
      name: "Mediano",
      delta: 35000,
      cm: { horizontal: "30 × 45 cm", vertical: "45 × 30 cm", panoramic: "30 × 60 cm" }
    },
    {
      id: "exhibition",
      name: "Exhibición",
      delta: 90000,
      cm: { horizontal: "40 × 60 cm", vertical: "60 × 40 cm", panoramic: "40 × 80 cm" }
    }
  ];

  const FRAMES = [
    { id: "none", name: "Sin marco", delta: 0, cls: "frame--none" },
    { id: "black", name: "Marco negro galería", delta: 45000, cls: "frame--black" },
    { id: "rauli", name: "Marco raulí natural", delta: 55000, cls: "frame--rauli" }
  ];

  const SHIPPING_FEE = 8500;
  const FREE_SHIPPING_THRESHOLD = 150000;
  const STORAGE_KEY = "ln_cart_v2";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const formatCLP = (amount) => {
    const n = Math.round(Number(amount) || 0);
    return "$ " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const getSizeDimensions = (work, sizeObj) => {
    if (work.ratioLabel === "2:1") return sizeObj.cm.panoramic;
    return sizeObj.cm[work.orientation] || sizeObj.cm.horizontal;
  };

  const getWorkById = (id) => WORKS.find((w) => w.id === id) || WORKS[0];

  /* ========================================================================
     HOVER DE TEXTO VERTICAL (ROLL)
     ======================================================================== */
  function applyRoll(el) {
    if (!el || el.dataset.rollInit === "1") return;
    const text = el.textContent.trim();
    if (!text) return;
    el.textContent = "";
    const wrap = document.createElement("span");
    wrap.className = "roll";
    const main = document.createElement("span");
    main.className = "roll__text";
    main.textContent = text;
    const clone = document.createElement("span");
    clone.className = "roll__clone";
    clone.setAttribute("aria-hidden", "true");
    clone.textContent = text;
    wrap.append(main, clone);
    el.appendChild(wrap);
    el.classList.add("has-roll");
    el.dataset.rollInit = "1";
  }

  function setRollText(el, text) {
    if (!el) return;
    if (el.dataset.rollInit !== "1") {
      el.textContent = text;
      applyRoll(el);
      return;
    }
    const main = $(".roll__text", el);
    const clone = $(".roll__clone", el);
    if (main) main.textContent = text;
    if (clone) clone.textContent = text;
  }

  [
    ".top__name",
    ".top__nav a",
    ".hero__cta",
    ".foot__links a",
    ".view__pager button",
    ".btn"
  ].forEach((sel) => $$(sel).forEach(applyRoll));

  const hasGSAP = typeof window.gsap !== "undefined";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let smoother = null;

  if (hasGSAP) {
    const plugins = [];
    if (typeof window.ScrollTrigger !== "undefined") plugins.push(window.ScrollTrigger);
    if (typeof window.SplitText !== "undefined") plugins.push(window.SplitText);
    if (typeof window.ScrollSmoother !== "undefined") plugins.push(window.ScrollSmoother);
    if (plugins.length) window.gsap.registerPlugin(...plugins);

    if (!prefersReducedMotion && typeof window.ScrollSmoother !== "undefined") {
      smoother = window.ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.15,
        effects: true,
        smoothTouch: false
      });
    }
  }

  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    const target = href === "#" || href === "#inicio" ? 0 : document.querySelector(href);
    if (target === null) return;
    e.preventDefault();
    if (smoother) {
      smoother.scrollTo(target, true, "top top");
    } else if (target === 0) {
      window.scrollTo(0, 0);
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  });

  /* ========================================================================
     MARCA DEL NAV: GRANDE AL TOPE, REDUCCIÓN ORGÁNICA CON SCROLLTRIGGER SCRUB
     ======================================================================== */
  const topBar = $(".top");
  const topName = $(".top__name");
  if (topBar && topName && !prefersReducedMotion) {
    const getBrandEndScale = () => {
      const navSize = parseFloat(getComputedStyle(topBar).fontSize) || 13.5;
      const brandSize = parseFloat(getComputedStyle(topName).fontSize) || 52;
      return Math.min(1, navSize / brandSize);
    };

    if (hasGSAP && typeof window.ScrollTrigger !== "undefined") {
      window.gsap.fromTo(
        topName,
        { scale: 1 },
        {
          scale: getBrandEndScale,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: () => Math.max(240, Math.round(window.innerHeight * 0.45)),
            scrub: smoother ? 0.25 : 0.45,
            invalidateOnRefresh: true
          }
        }
      );
    } else {
      const syncBrandScale = () => {
        const dist = Math.max(240, Math.round(window.innerHeight * 0.45));
        const p = Math.min(1, Math.max(0, window.scrollY / dist));
        const s = 1 - (1 - getBrandEndScale()) * p;
        topName.style.transform = `scale(${s.toFixed(4)})`;
      };
      syncBrandScale();
      window.addEventListener("scroll", syncBrandScale, { passive: true });
      window.addEventListener("resize", syncBrandScale);
    }
  }

  const state = {
    modalWorkIndex: 0,
    selectedSizeId: "small",
    selectedFrameId: "none",
    cart: loadCart()
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      /* ignore storage errors */
    }
  }

  /* ========================================================================
     CATÁLOGO
     ======================================================================== */
  const catalogGrid = $("#catalog-grid");

  function renderCatalog() {
    catalogGrid.innerHTML = WORKS
      .map(
        (w) => `
        <li class="work">
          <button
            type="button"
            class="work__plate"
            data-open-work="${w.id}"
            aria-label="Ver ${w.title}"
          >
            <img
              class="work__img"
              src="${w.src}"
              alt="${w.title}, ${w.year}"
              loading="lazy"
              referrerpolicy="no-referrer"
            />
          </button>

          <div class="cap">
            <button type="button" class="cap__title" data-open-work="${w.id}">
              ${w.title}
            </button>
            <span class="cap__price">${formatCLP(w.basePrice)}</span>
            <span class="cap__meta">${w.year} · ${w.series}</span>
            <button type="button" class="cap__add" data-quick-add="${w.id}">
              Adquirir
            </button>
          </div>
        </li>
      `
      )
      .join("");

    $$(".cap__title, .cap__add", catalogGrid).forEach(applyRoll);
  }

  renderCatalog();

  /* ========================================================================
     VISTA DE OBRA
     ======================================================================== */
  const workModal = $("#work-modal");
  const workModalStage = $("#work-modal-stage");
  const framePreview = $("#frame-preview");
  const modalImg = $("#modal-work-img");
  const modalSizes = $("#modal-sizes");
  const modalFrames = $("#modal-frames");
  const modalTotal = $("#modal-total");

  function computeWorkPrice(work, sizeId, frameId) {
    const s = SIZES.find((item) => item.id === sizeId) || SIZES[0];
    const f = FRAMES.find((item) => item.id === frameId) || FRAMES[0];
    return work.basePrice + s.delta + f.delta;
  }

  function updateModalTotalAndFrame() {
    const work = WORKS[state.modalWorkIndex];
    const f = FRAMES.find((item) => item.id === state.selectedFrameId) || FRAMES[0];
    framePreview.className = `frame-preview ${f.cls}`;
    modalTotal.textContent = formatCLP(
      computeWorkPrice(work, state.selectedSizeId, state.selectedFrameId)
    );
  }

  function populateWorkModal(workIndex) {
    state.modalWorkIndex = (workIndex + WORKS.length) % WORKS.length;
    const work = WORKS[state.modalWorkIndex];

    $("#modal-work-title").textContent = work.title;
    $("#modal-work-meta").textContent = `${work.year} · ${work.series}`;
    $("#modal-work-note").textContent = work.note;

    modalImg.src = work.src;
    modalImg.alt = `${work.title}, ${work.year}`;

    modalSizes.innerHTML = SIZES.map((s) => {
      const dims = getSizeDimensions(work, s);
      const price = work.basePrice + s.delta;
      return `
        <label>
          <input type="radio" name="size" value="${s.id}" ${s.id === state.selectedSizeId ? "checked" : ""} />
          <span>${s.name} · ${dims}</span>
          <span>${formatCLP(price)}</span>
        </label>
      `;
    }).join("");

    modalFrames.innerHTML = FRAMES.map((f) => `
      <label>
        <input type="radio" name="frame" value="${f.id}" ${f.id === state.selectedFrameId ? "checked" : ""} />
        <span>${f.name}</span>
        <span>${f.delta === 0 ? "Incluido" : "+ " + formatCLP(f.delta)}</span>
      </label>
    `).join("");

    updateModalTotalAndFrame();
  }

  function openWorkModal(workId) {
    const idx = Math.max(0, WORKS.findIndex((w) => w.id === workId));
    state.selectedSizeId = "small";
    state.selectedFrameId = "none";
    populateWorkModal(idx);
    workModal.hidden = false;
    document.documentElement.classList.add("is-locked");
    if (smoother) smoother.paused(true);

    if (hasGSAP && !prefersReducedMotion) {
      window.gsap.fromTo(
        framePreview,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.42, ease: "power3.out", clearProps: "clipPath" }
      );
    }
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    const anyOpen = !workModal.hidden || !checkoutModal.hidden || !cartDrawer.hidden;
    if (!anyOpen) {
      document.documentElement.classList.remove("is-locked");
      if (smoother) smoother.paused(false);
    }
  }

  modalSizes.addEventListener("change", (e) => {
    if (e.target.name === "size") {
      state.selectedSizeId = e.target.value;
      updateModalTotalAndFrame();
    }
  });

  modalFrames.addEventListener("change", (e) => {
    if (e.target.name === "frame") {
      state.selectedFrameId = e.target.value;
      updateModalTotalAndFrame();
    }
  });

  const wallToggle = $("#wall-toggle");
  if (wallToggle) {
    wallToggle.addEventListener("click", () => {
      const isLight = wallToggle.getAttribute("aria-checked") !== "true";
      wallToggle.setAttribute("aria-checked", String(isLight));
      workModalStage.classList.toggle("is-dark", !isLight);
      workModalStage.classList.toggle("is-light", isLight);
    });
  }

  $("#modal-prev").addEventListener("click", () => populateWorkModal(state.modalWorkIndex - 1));
  $("#modal-next").addEventListener("click", () => populateWorkModal(state.modalWorkIndex + 1));

  $("#work-modal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const work = WORKS[state.modalWorkIndex];
    addToCart(work.id, state.selectedSizeId, state.selectedFrameId);
    closeModal(workModal);
    openCartDrawer();
  });

  /* ========================================================================
     CARRITO LATERAL
     ======================================================================== */
  const cartDrawer = $("#cart-drawer");
  const cartOpenBtn = $("#cart-open-btn");
  const cartCountEl = $("#cart-count");
  const footerCartCountEl = $("#footer-cart-count");
  const cartItemsWrap = $("#cart-items-wrap");
  const cartFooter = $("#cart-footer");

  function getCartTotals(deliveryMethod = "shipping") {
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const isFreeShipping =
      subtotal >= FREE_SHIPPING_THRESHOLD || deliveryMethod === "pickup" || subtotal === 0;
    const shipping = isFreeShipping ? 0 : SHIPPING_FEE;
    return { subtotal, totalCount, shipping, total: subtotal + shipping };
  }

  function addToCart(workId, sizeId = "small", frameId = "none") {
    const work = getWorkById(workId);
    const sizeObj = SIZES.find((s) => s.id === sizeId) || SIZES[0];
    const frameObj = FRAMES.find((f) => f.id === frameId) || FRAMES[0];
    const unitPrice = computeWorkPrice(work, sizeObj.id, frameObj.id);
    const dims = getSizeDimensions(work, sizeObj);
    const key = `${work.id}__${sizeObj.id}__${frameObj.id}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        workId: work.id,
        title: work.title,
        src: work.src,
        sizeId: sizeObj.id,
        sizeLabel: `${sizeObj.name} (${dims})`,
        frameId: frameObj.id,
        frameLabel: frameObj.name,
        unitPrice,
        qty: 1
      });
    }

    saveCart();
    renderCart();
  }

  function updateItemQty(key, delta) {
    const idx = state.cart.findIndex((item) => item.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveCart();
    renderCart();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((item) => item.key !== key);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const { subtotal, totalCount, shipping, total } = getCartTotals("shipping");
    const countStr = String(totalCount);
    if (cartCountEl) cartCountEl.textContent = countStr;
    if (footerCartCountEl) footerCartCountEl.textContent = countStr;
    cartOpenBtn.setAttribute("aria-label", `Abrir bolsa (${totalCount})`);

    if (state.cart.length === 0) {
      cartFooter.hidden = true;
      cartItemsWrap.innerHTML = `
        <div class="cart-empty">
          <p>Tu bolsa está vacía.</p>
          <button type="button" class="btn" data-close-drawer>Explorar catálogo</button>
        </div>
      `;
      $$(".btn", cartItemsWrap).forEach(applyRoll);
      return;
    }

    cartFooter.hidden = false;
    cartItemsWrap.innerHTML = state.cart
      .map(
        (item) => `
        <article class="cart-item">
          <div class="cart-item__thumb">
            <img src="${item.src}" alt="${item.title}" referrerpolicy="no-referrer" />
          </div>
          <div>
            <div class="cart-item__top">
              <h3 class="cart-item__title">${item.title}</h3>
              <button type="button" class="cart-item__remove" data-cart-remove="${item.key}">
                Quitar
              </button>
            </div>
            <p class="cart-item__specs">${item.sizeLabel} · ${item.frameLabel}</p>
            <div class="cart-item__bottom">
              <div class="qty-stepper" aria-label="Cantidad">
                <button type="button" data-qty-step="-1" data-qty-key="${item.key}" aria-label="Disminuir">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-step="1" data-qty-key="${item.key}" aria-label="Aumentar">+</button>
              </div>
              <span class="cart-item__price">${formatCLP(item.unitPrice * item.qty)}</span>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    $$(".cart-item__remove", cartItemsWrap).forEach(applyRoll);
    $("#cart-subtotal").textContent = formatCLP(subtotal);
    $("#cart-shipping").textContent = shipping === 0 ? "Gratis" : formatCLP(shipping);
    $("#cart-total").textContent = formatCLP(total);
  }

  function openCartDrawer() {
    renderCart();
    cartDrawer.hidden = false;
    cartOpenBtn.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("is-locked");
    if (smoother) smoother.paused(true);

    if (hasGSAP && !prefersReducedMotion) {
      window.gsap.fromTo(
        $(".drawer__panel", cartDrawer),
        { clipPath: "inset(0% 0% 0% 100%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, ease: "power3.out", clearProps: "clipPath" }
      );
    }
  }

  function closeCartDrawer() {
    cartDrawer.hidden = true;
    cartOpenBtn.setAttribute("aria-expanded", "false");
    const anyOpen = !workModal.hidden || !checkoutModal.hidden;
    if (!anyOpen) {
      document.documentElement.classList.remove("is-locked");
      if (smoother) smoother.paused(false);
    }
  }

  renderCart();

  cartOpenBtn.addEventListener("click", openCartDrawer);
  $("#footer-cart-btn").addEventListener("click", openCartDrawer);

  cartDrawer.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-drawer]")) {
      closeCartDrawer();
      return;
    }
    const removeBtn = e.target.closest("[data-cart-remove]");
    if (removeBtn) {
      removeCartItem(removeBtn.dataset.cartRemove);
      return;
    }
    const stepBtn = e.target.closest("[data-qty-step]");
    if (stepBtn) {
      updateItemQty(stepBtn.dataset.qtyKey, Number(stepBtn.dataset.qtyStep));
    }
  });

  /* ========================================================================
     CHECKOUT SIMPLE
     ======================================================================== */
  const checkoutModal = $("#checkout-modal");
  const checkoutFormView = $("#checkout-form-view");
  const checkoutSuccessView = $("#checkout-success-view");
  const checkoutForm = $("#checkout-form");
  const addressFields = $("#co-address-fields");
  const checkoutError = $("#checkout-error");

  function getSelectedDelivery() {
    const checked = $('input[name="delivery"]:checked', checkoutForm);
    return checked ? checked.value : "shipping";
  }

  function syncCheckoutSummary() {
    const delivery = getSelectedDelivery();
    const { subtotal, shipping, total } = getCartTotals(delivery);
    const isPickup = delivery === "pickup";

    addressFields.hidden = isPickup;
    $$("input", addressFields).forEach((inp) => {
      inp.required = !isPickup;
    });

    $("#co-shipping-hint").textContent =
      subtotal >= FREE_SHIPPING_THRESHOLD
        ? "Envío gratis en todo Chile"
        : "$ 8.500 (Gratis desde $ 150.000)";

    $("#checkout-items").innerHTML = state.cart
      .map(
        (item) => `
        <li class="co-item">
          <div class="co-item__thumb">
            <img src="${item.src}" alt="${item.title}" referrerpolicy="no-referrer" />
          </div>
          <div>
            <p class="co-item__name">${item.title} × ${item.qty}</p>
            <p class="co-item__sub">${item.sizeLabel} · ${item.frameLabel}</p>
          </div>
          <span>${formatCLP(item.unitPrice * item.qty)}</span>
        </li>
      `
      )
      .join("");

    $("#co-subtotal").textContent = formatCLP(subtotal);
    $("#co-shipping").textContent = shipping === 0 ? "Gratis" : formatCLP(shipping);
    $("#co-total").textContent = formatCLP(total);
    setRollText($("#checkout-submit-btn"), `Confirmar pedido — ${formatCLP(total)}`);
  }

  function openCheckout() {
    if (state.cart.length === 0) return;
    closeCartDrawer();
    checkoutFormView.hidden = false;
    checkoutSuccessView.hidden = true;
    checkoutError.hidden = true;
    syncCheckoutSummary();
    checkoutModal.hidden = false;
    document.documentElement.classList.add("is-locked");
    if (smoother) smoother.paused(true);
  }

  $("#go-checkout-btn").addEventListener("click", openCheckout);

  checkoutForm.addEventListener("change", (e) => {
    if (e.target.name === "delivery") syncCheckoutSummary();
  });

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    checkoutError.hidden = true;

    const name = $("#co-name").value.trim();
    const email = $("#co-email").value.trim();
    const phone = $("#co-phone").value.trim();
    const delivery = getSelectedDelivery();
    const address = $("#co-address").value.trim();
    const commune = $("#co-commune").value.trim();
    const region = $("#co-region").value.trim();
    const payment = $('input[name="payment"]:checked', checkoutForm).value;

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailValid || !phone) {
      checkoutError.textContent = "Completa nombre, correo válido y teléfono.";
      checkoutError.hidden = false;
      return;
    }

    if (delivery === "shipping" && (!address || !commune || !region)) {
      checkoutError.textContent = "Ingresa dirección, comuna y región.";
      checkoutError.hidden = false;
      return;
    }

    const { total, totalCount } = getCartTotals(delivery);
    const orderCode = `LN-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    $("#co-order-code").textContent = `Referencia ${orderCode}`;
    $("#co-order-desc").textContent = `Recibimos tu solicitud por ${totalCount} ${
      totalCount === 1 ? "copia" : "copias"
    } (${formatCLP(total)}). Enviaremos las indicaciones a ${email}.`;
    $("#co-order-details").innerHTML = `
      <div>Titular: ${name} (${phone})</div>
      <div>Entrega: ${
        delivery === "pickup"
          ? "Retiro en taller, Santiago"
          : `${address}, ${commune}, ${region}`
      }</div>
      <div>Pago: ${payment === "webpay" ? "Webpay" : "Transferencia bancaria"}</div>
    `;

    state.cart = [];
    saveCart();
    renderCart();
    checkoutFormView.hidden = true;
    checkoutSuccessView.hidden = false;
  });

  $("#co-done-btn").addEventListener("click", () => closeModal(checkoutModal));

  /* ========================================================================
     DELEGACIÓN GLOBAL
     ======================================================================== */
  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-work]");
    if (openBtn) {
      openWorkModal(openBtn.dataset.openWork);
      return;
    }

    const addBtn = e.target.closest("[data-quick-add]");
    if (addBtn) {
      const work = getWorkById(addBtn.dataset.quickAdd);
      addToCart(work.id, "small", "none");
      openCartDrawer();
      return;
    }

    const closeTarget = e.target.closest("[data-close-modal]");
    if (closeTarget) {
      const el = document.getElementById(closeTarget.dataset.closeModal);
      if (el) closeModal(el);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!checkoutModal.hidden) closeModal(checkoutModal);
      else if (!workModal.hidden) closeModal(workModal);
      else if (!cartDrawer.hidden) closeCartDrawer();
      return;
    }
    if (!workModal.hidden) {
      if (e.key === "ArrowLeft") populateWorkModal(state.modalWorkIndex - 1);
      if (e.key === "ArrowRight") populateWorkModal(state.modalWorkIndex + 1);
    }
  });

  /* ========================================================================
     MOVIMIENTO EDITORIAL SOLO POR MÁSCARA (SIN OPACIDAD)
     ======================================================================== */
  if (hasGSAP) {
    const { gsap } = window;

    document.fonts.ready.then(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ease = "expo.out";

        const titleMaskFrom = { clipPath: "inset(-15% -4% 115% -4%)", yPercent: 12 };
        const titleMaskTo = {
          clipPath: "inset(-15% -4% -15% -4%)",
          yPercent: 0,
          duration: 1.35,
          ease: "power4.inOut",
          clearProps: "clipPath,transform"
        };

        const upMaskFrom = { clipPath: "inset(100% 0% 0% 0%)", y: 8 };
        const upMaskTo = {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          duration: 0.85,
          ease,
          clearProps: "clipPath,transform"
        };

        /* Hero compacto: únicamente máscaras (SplitText + clip-path) */
        const titleSplit =
          typeof window.SplitText !== "undefined"
            ? window.SplitText.create(".hero__title", { type: "lines", mask: "lines" })
            : null;
        const claimSplit =
          typeof window.SplitText !== "undefined"
            ? window.SplitText.create(".hero__claim", { type: "lines", mask: "lines" })
            : null;

        const heroTl = gsap.timeline();
        if (titleSplit && titleSplit.lines && titleSplit.lines.length) {
          heroTl.from(
            titleSplit.lines,
            {
              yPercent: 108,
              duration: 1.05,
              stagger: 0.08,
              ease,
              clearProps: "transform"
            },
            0
          );
        } else {
          heroTl.fromTo(".hero__title", titleMaskFrom, titleMaskTo, 0);
        }

        if (claimSplit && claimSplit.lines && claimSplit.lines.length) {
          heroTl.from(
            claimSplit.lines,
            {
              yPercent: 108,
              duration: 0.9,
              stagger: 0.06,
              ease,
              clearProps: "transform"
            },
            0.16
          );
        } else {
          heroTl.fromTo(".hero__claim", upMaskFrom, upMaskTo, 0.16);
        }

        heroTl.fromTo(".hero__cta", upMaskFrom, upMaskTo, 0.24);

        if (typeof window.ScrollTrigger !== "undefined") {
          /* Títulos de sección y pie */
          $$(".catalog__head h2, .edition h2, .bio h2, .foot__big").forEach((el) => {
            gsap.fromTo(el, titleMaskFrom, {
              ...titleMaskTo,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 95%", once: true }
            });
          });

          /* Obras del catálogo: cortina vertical + ajuste de escala */
          $$(".catalog-grid .work").forEach((li) => {
            const plate = $(".work__plate", li);
            const img = $(".work__img", li);
            const cap = $(".cap", li);

            const tl = gsap.timeline({
              scrollTrigger: { trigger: li, start: "top 95%", once: true }
            });

            tl.fromTo(
              plate,
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.05,
                ease: "expo.inOut",
                clearProps: "clipPath"
              },
              0
            )
              .fromTo(
                img,
                { scale: 1.08 },
                {
                  scale: 1,
                  duration: 1.05,
                  ease: "expo.inOut",
                  clearProps: "transform"
                },
                0
              )
              .fromTo(
                cap,
                { clipPath: "inset(100% 0% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 0.75,
                  ease,
                  clearProps: "clipPath"
                },
                0.35
              );
          });

          /* Copias, papel y despacho (solo máscara) */
          const editionEl = $(".edition");
          if (editionEl) {
            const editionLead = $(".edition__lead", editionEl);
            if (editionLead) {
              gsap.fromTo(editionLead, upMaskFrom, {
                ...upMaskTo,
                scrollTrigger: { trigger: editionLead, start: "top 90%", once: true }
              });
            }

            const editionItems = $$(".edition__item", editionEl);
            if (editionItems.length) {
              gsap.fromTo(
                editionItems,
                { clipPath: "inset(100% 0% 0% 0%)", y: 12 },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  y: 0,
                  duration: 0.85,
                  stagger: 0.08,
                  ease,
                  clearProps: "clipPath,transform",
                  scrollTrigger: { trigger: ".edition__grid", start: "top 88%", once: true }
                }
              );
            }
          }

          /* Trayectoria */
          gsap.fromTo(
            ".bio__portrait-box",
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.15,
              ease: "expo.inOut",
              clearProps: "clipPath",
              scrollTrigger: { trigger: ".bio__portrait-box", start: "top 88%", once: true }
            }
          );

          if (typeof window.SplitText !== "undefined") {
            const leadSplit = window.SplitText.create(".bio__lead", {
              type: "lines",
              mask: "lines"
            });
            if (leadSplit && leadSplit.lines && leadSplit.lines.length) {
              gsap.from(leadSplit.lines, {
                yPercent: 105,
                duration: 0.95,
                stagger: 0.07,
                ease,
                clearProps: "transform",
                scrollTrigger: { trigger: ".bio__lead", start: "top 86%", once: true }
              });
            }
          }

          gsap.fromTo(
            ".tl li",
            { clipPath: "inset(0% 0% 100% 0%)", y: 10 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              duration: 0.75,
              stagger: 0.05,
              ease,
              clearProps: "clipPath,transform",
              scrollTrigger: { trigger: ".tl", start: "top 86%", once: true }
            }
          );
        }
      });
    });
  }
})();

/* ==========================================================================
   HERO GRANULAR SHADER (THREE.JS / HÍBRIDO)
   ========================================================================== */
(() => {
  "use strict";

  const HERO_URLS = [
    "https://www.captionmagazine.org/wp-content/uploads/2021/07/RS2333_NIZ-3-scr.jpg",
    "https://www.captionmagazine.org/wp-content/uploads/2021/07/RS2349_NIZ-19-scr.jpg",
    "https://www.captionmagazine.org/wp-content/uploads/2021/07/RS2350_NIZ-20-scr.jpg"
  ];

  const DWELL_MS = 6200;
  const TRANSITION_SEC = 1.85;

  const heroBg = document.getElementById("hero-bg");
  const slidesWrap = document.getElementById("hero-bg-slides");
  const slideImgs = [...document.querySelectorAll(".hero-bg__img")];
  const canvas = document.getElementById("hero-shader-canvas");
  const turbEl = document.getElementById("hero-turb");
  const dispEl = document.getElementById("hero-disp");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";

  let currentIdx = 0;
  let nextIdx = 0;
  let isTransitioning = false;
  let cycleTimer = null;
  let rafId = null;
  let revealed = false;

  function isOverlayOpen() {
    const wm = document.getElementById("work-modal");
    const cd = document.getElementById("cart-drawer");
    const cm = document.getElementById("checkout-modal");
    return (wm && !wm.hidden) || (cd && !cd.hidden) || (cm && !cm.hidden);
  }

  /* ==================================================================
     THREE.JS GLSL GRANULAR SHADER (MODO A FULL-WEBGL / MODO B HÍBRIDO)
     ================================================================== */
  let mode = "fallback";
  let renderer = null;
  let scene = null;
  let camera = null;
  let material = null;
  const textures = new Array(HERO_URLS.length).fill(null);
  const texAspects = [1.47, 1.395, 1.506];
  const scrollState = { y: 0 };

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `;

  const dualFragmentShader = `
    precision highp float;
    uniform sampler2D uTexA;
    uniform sampler2D uTexB;
    uniform vec2 uResolution;
    uniform float uTexAR_A;
    uniform float uTexAR_B;
    uniform float uProgress;
    uniform float uTime;
    uniform float uScrollY;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    vec2 coverUv(vec2 uv, float texAR) {
      float screenAR = uResolution.x / max(1.0, uResolution.y);
      vec2 st = uv;
      if (screenAR > texAR) {
        float scaleY = texAR / screenAR;
        st.y = uv.y * scaleY + 0.65 * (1.0 - scaleY);
      } else {
        float scaleX = screenAR / texAR;
        st.x = uv.x * scaleX + 0.5 * (1.0 - scaleX);
      }
      return clamp(st, 0.001, 0.999);
    }

    float toSilver(vec3 rgb) {
      float lum = dot(rgb, vec3(0.299, 0.587, 0.114));
      lum = (lum - 0.5) * 1.06 + 0.5;
      return clamp(lum * 0.62, 0.0, 1.0);
    }

    void main() {
      float t = clamp(uProgress, 0.0, 1.0);
      float burst = sin(t * 3.14159265);

      float fineGrain = hash(vUv * uResolution * 0.65 + fract(uTime * 11.7) * 97.0);
      float coarseGrain = vnoise(vUv * vec2(84.0, 56.0) + vec2(uTime * 0.7, -uTime * 0.5));
      float cluster = mix(fineGrain, coarseGrain, 0.58);

      vec2 jitter = (vec2(
        hash(vUv * 240.0 + uTime * 3.1),
        hash(vUv * 240.0 + 19.4 - uTime * 2.7)
      ) - 0.5) * (0.045 * burst);

      vec2 uvA = coverUv(vUv + jitter * (1.0 - t * 0.25), uTexAR_A);
      vec2 uvB = coverUv(vUv - jitter * (0.25 + 0.75 * (1.0 - t)), uTexAR_B);

      float lumA = toSilver(texture2D(uTexA, uvA).rgb);
      float lumB = toSilver(texture2D(uTexB, uvB).rgb);

      float field = cluster * 0.76 + vUv.y * 0.24;
      float edge = t * 1.38;
      float mask = 1.0 - smoothstep(edge - 0.38, edge, field);
      float silver = mix(lumA, lumB, mask);

      float maxSymAmp = 2.0 * min(silver, 1.0 - silver);
      float grainAmp = min(0.04 + 0.11 * burst, maxSymAmp);
      float analogGrain = (fineGrain - 0.5) * grainAmp;
      silver = silver + analogGrain;

      gl_FragColor = vec4(vec3(silver), 1.0);
    }
  `;

  const hybridGrainFragmentShader = `
    precision highp float;
    uniform vec2 uResolution;
    uniform float uTime;
    uniform float uBurst;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(127.1, 311.7));
      p += dot(p, p + 34.23);
      return fract(p.x * p.y);
    }

    void main() {
      float g1 = hash(vUv * uResolution * 0.75 + fract(uTime * 19.3) * 113.0);
      float g2 = hash(floor(vUv * uResolution * 0.35) + fract(uTime * 9.7) * 57.0);
      float grain = mix(g1, g2, 0.45);
      float amp = 0.10 + 0.74 * uBurst;
      float lum = clamp(0.5 + (grain - 0.5) * amp, 0.0, 1.0);
      gl_FragColor = vec4(vec3(lum), 1.0);
    }
  `;

  function resizeRenderer() {
    if (!renderer || !material || !heroBg || !scene || !camera) return;
    const w = Math.max(1, heroBg.clientWidth);
    const h = Math.max(1, heroBg.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    material.uniforms.uResolution.value.set(w, h);
    renderer.render(scene, camera);
  }

  function initWebGL(useDualTextures) {
    if (typeof window.THREE === "undefined" || !canvas || !heroBg) return false;
    if (useDualTextures && !textures[0]) return false;
    const { THREE } = window;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: false,
        powerPreference: "high-performance"
      });
    } catch {
      return false;
    }

    scene = new THREE.Scene();
    camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    if (useDualTextures) {
      material = new THREE.ShaderMaterial({
        uniforms: {
          uTexA: { value: textures[0] },
          uTexB: { value: textures[0] },
          uResolution: { value: new THREE.Vector2(heroBg.clientWidth || 1440, heroBg.clientHeight || 680) },
          uTexAR_A: { value: texAspects[0] },
          uTexAR_B: { value: texAspects[0] },
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uScrollY: { value: 0 }
        },
        vertexShader,
        fragmentShader: dualFragmentShader
      });
      mode = "dual";
      slidesWrap.classList.add("is-webgl-only");
      canvas.classList.remove("is-hybrid");
    } else {
      material = new THREE.ShaderMaterial({
        uniforms: {
          uResolution: { value: new THREE.Vector2(heroBg.clientWidth || 1440, heroBg.clientHeight || 680) },
          uTime: { value: 0 },
          uBurst: { value: 0 }
        },
        vertexShader,
        fragmentShader: hybridGrainFragmentShader
      });
      mode = "hybrid";
      slidesWrap.classList.remove("is-webgl-only");
      canvas.classList.add("is-hybrid");
    }

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);
    resizeRenderer();
    window.addEventListener("resize", resizeRenderer);

    if (!reducedMotion) {
      const renderLoop = (now) => {
        rafId = requestAnimationFrame(renderLoop);
        if (document.hidden || !renderer || !material) return;
        material.uniforms.uTime.value = now * 0.001;
        if (mode === "dual") {
          material.uniforms.uScrollY.value = scrollState.y;
        }
        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(renderLoop);
    }
    return true;
  }

  function loadCorsTexture(url, idx, timeoutMs = 2200) {
    if (typeof window.THREE === "undefined") return Promise.resolve(null);
    const { THREE } = window;
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.referrerPolicy = "no-referrer";
      let settled = false;
      const finish = (val) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(val);
      };
      const timer = setTimeout(() => finish(null), timeoutMs);
      img.onload = () => {
        try {
          const tex = new THREE.Texture(img);
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.wrapS = THREE.ClampToEdgeWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          tex.needsUpdate = true;
          texAspects[idx] = img.naturalWidth / Math.max(1, img.naturalHeight);
          textures[idx] = tex;
          finish(tex);
        } catch {
          finish(null);
        }
      };
      img.onerror = () => finish(null);
      img.src = url;
    });
  }

  function waitForSlideDecode(imgEl, timeoutMs = 2200) {
    if (!imgEl) return Promise.resolve();
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        imgEl.removeEventListener("load", finish);
        imgEl.removeEventListener("error", finish);
        if (typeof imgEl.decode === "function" && imgEl.naturalWidth > 0) {
          imgEl.decode().catch(() => {}).finally(resolve);
        } else {
          resolve();
        }
      };
      const timer = setTimeout(finish, timeoutMs);
      if (imgEl.complete) {
        finish();
      } else {
        imgEl.addEventListener("load", finish, { once: true });
        imgEl.addEventListener("error", finish, { once: true });
      }
    });
  }

  /* Cortina inicial única y parallax (sin opacidad, una vez lista la foto 1) */
  function revealHeroBg() {
    if (revealed || !heroBg) return;
    revealed = true;

    if (!hasGSAP || reducedMotion) {
      heroBg.classList.add("is-revealed");
      return;
    }

    const { gsap } = window;
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          heroBg,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "expo.inOut",
            onComplete() {
              heroBg.classList.add("is-revealed");
              heroBg.style.clipPath = "";
            }
          }
        );
        gsap.fromTo(
          ".hero-bg__slides, .hero-bg__canvas",
          { scale: 1.07 },
          { scale: 1, duration: 1.2, ease: "expo.inOut", clearProps: "scale" }
        );

        const parallaxTarget = mode === "dual" ? canvas : slidesWrap;
        if (parallaxTarget && typeof window.ScrollTrigger !== "undefined") {
          gsap.to(parallaxTarget, {
            yPercent: window.matchMedia("(min-width: 901px)").matches ? 26 : 16,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true
            }
          });
        }
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        heroBg.classList.add("is-revealed");
        heroBg.style.clipPath = "";
      });
    });
  }

  function transitionTo(targetIdx) {
    if (isTransitioning || targetIdx === currentIdx) return;

    if (mode === "dual" && material && hasGSAP) {
      let resolvedIdx = targetIdx;
      if (!textures[resolvedIdx]) {
        const altIdx = HERO_URLS.findIndex((_, i) => i !== currentIdx && textures[i]);
        if (altIdx === -1) return;
        resolvedIdx = altIdx;
      }
      nextIdx = resolvedIdx;
      isTransitioning = true;
      material.uniforms.uTexA.value = textures[currentIdx];
      material.uniforms.uTexB.value = textures[nextIdx];
      material.uniforms.uTexAR_A.value = texAspects[currentIdx];
      material.uniforms.uTexAR_B.value = texAspects[nextIdx];
      material.uniforms.uProgress.value = 0;

      window.gsap.to(material.uniforms.uProgress, {
        value: 1,
        duration: TRANSITION_SEC,
        ease: "power2.inOut",
        onComplete() {
          currentIdx = nextIdx;
          material.uniforms.uTexA.value = textures[currentIdx];
          material.uniforms.uTexB.value = textures[currentIdx];
          material.uniforms.uTexAR_A.value = texAspects[currentIdx];
          material.uniforms.uTexAR_B.value = texAspects[currentIdx];
          material.uniforms.uProgress.value = 0;
          isTransitioning = false;
        }
      });
      return;
    }

    /* Modo Híbrido WebGL + cortina granulada SVG (sin opacidad) */
    nextIdx = targetIdx;
    const prevEl = slideImgs[currentIdx];
    const nextEl = slideImgs[nextIdx];
    if (!prevEl || !nextEl || !nextEl.complete || nextEl.naturalWidth === 0) return;

    if (!hasGSAP || reducedMotion) {
      prevEl.classList.remove("is-active");
      nextEl.classList.add("is-active");
      currentIdx = nextIdx;
      return;
    }

    isTransitioning = true;
    const { gsap } = window;

    gsap.set(prevEl, { visibility: "visible", zIndex: 1 });
    gsap.set(nextEl, { visibility: "visible", zIndex: 2 });
    prevEl.classList.remove("is-active");
    nextEl.classList.add("is-active");
    nextEl.style.filter = "url(#hero-grain-filter)";

    gsap.fromTo(
      nextEl,
      { clipPath: "inset(100% 0% 0% 0%)", scale: 1.07 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: TRANSITION_SEC,
        ease: "power2.inOut",
        clearProps: "clipPath,transform",
        onUpdate() {
          const p = this.progress();
          const burst = Math.sin(p * Math.PI);
          if (dispEl) dispEl.setAttribute("scale", (burst * 26).toFixed(1));
          if (turbEl) turbEl.setAttribute("seed", String(1 + Math.floor(p * 24)));
          if (material && material.uniforms.uBurst) material.uniforms.uBurst.value = burst;
        },
        onComplete() {
          gsap.set(prevEl, { visibility: "hidden", zIndex: 1 });
          nextEl.style.filter = "";
          if (dispEl) dispEl.setAttribute("scale", "0");
          if (material && material.uniforms.uBurst) material.uniforms.uBurst.value = 0;
          currentIdx = nextIdx;
          isTransitioning = false;
        }
      }
    );
  }

  function startCycle() {
    clearInterval(cycleTimer);
    if (reducedMotion) return;
    cycleTimer = setInterval(() => {
      if (!document.hidden && !isOverlayOpen() && !isTransitioning) {
        transitionTo((currentIdx + 1) % HERO_URLS.length);
      }
    }, DWELL_MS);
  }

  /* Carga la primera foto antes de iniciar WebGL una única vez y revelar cortina */
  async function boot() {
    const tex0 = await loadCorsTexture(HERO_URLS[0], 0, 2200);
    let webglReady = false;

    if (tex0) {
      webglReady = initWebGL(true);
    }

    if (!webglReady) {
      await waitForSlideDecode(slideImgs[0], 2200);
      initWebGL(false);
    } else {
      HERO_URLS.slice(1).forEach((url, offset) => {
        loadCorsTexture(url, offset + 1, 5000);
      });
    }

    revealHeroBg();
    startCycle();
  }

  boot();
})();
