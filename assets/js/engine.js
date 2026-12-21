/* ============================================================
   Shared store engine: products, filters, search, quick-view,
   cart drawer, wishlist, quiz, chatbot, lead capture, checkout.
   Each demo supplies a BRAND object in its own data.js and calls
   StoreEngine.init(BRAND). See README for the data contract.
   ============================================================ */
(function () {
  "use strict";
  var CFG = window.SHOWCASE_CONFIG || {};
  var B = null;
  var state = { cat: "All", query: "", sort: "featured", cart: [], wish: [] };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return B.currency + n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function product(id) { return B.products.filter(function (p) { return p.id === id; })[0]; }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null");
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2800);
  }
  function stars(r, n) {
    var full = Math.round(r || 5), s = "";
    for (var i = 0; i < 5; i++) s += i < full ? "★" : "☆";
    return '<span class="stars">' + s + (n ? " <span>(" + n + ")</span>" : "") + "</span>";
  }

  /* ---------- injected chrome ---------- */
  function injectChrome() {
    var el = document.createElement("div");
    el.innerHTML =
      '<div class="scrim" id="scrim"></div>' +
      '<aside class="drawer" id="cart-drawer" aria-label="Shopping bag">' +
      '  <div class="drawer-head"><h3>Your bag <span id="cart-head-count"></span></h3><button class="x-btn" data-close aria-label="Close bag">✕</button></div>' +
      '  <div class="ship-progress" id="ship-progress"></div>' +
      '  <div class="cart-items" id="cart-items"></div>' +
      '  <div class="drawer-foot"><div class="subtotal"><span>Subtotal</span><span id="cart-subtotal"></span></div>' +
      '  <div class="drawer-note" style="text-align:left;margin:0">Shipping &amp; taxes calculated at checkout. ' + esc(B.shippingNote || "") + '</div>' +
      '  <button class="btn" id="checkout-btn">Checkout securely</button>' +
      '  <button class="btn ghost" data-close>Continue shopping</button></div>' +
      '</aside>' +
      '<div class="modal" id="qv-modal"><div class="modal-box"><button class="modal-x" data-close aria-label="Close">✕</button><div id="qv-body"></div></div></div>' +
      '<div class="modal" id="quiz-modal"><div class="modal-box"><button class="modal-x" data-close aria-label="Close">✕</button><div id="quiz-body"></div></div></div>' +
      '<div class="modal" id="lead-modal"><div class="modal-box narrow"><button class="modal-x" data-close aria-label="Close">✕</button><div id="lead-body"></div></div></div>' +
      '<button class="want-fab" id="want-fab">✦ I want something like this</button>' +
      '<button class="chat-fab" id="chat-fab"><span class="dot"></span><span id="chat-fab-label">Chat with us</span></button>' +
      '<section class="chat-panel" id="chat-panel" aria-label="Chat assistant">' +
      '  <div class="chat-head"><div class="chat-avatar" id="chat-avatar">A</div><div><b id="chat-name"></b><span id="chat-role"></span></div>' +
      '  <button class="x-btn" id="chat-close" aria-label="Close chat">✕</button></div>' +
      '  <div class="chat-body" id="chat-body"></div>' +
      '  <div class="chat-chips" id="chat-chips"></div>' +
      '  <form class="chat-form" id="chat-form"><input id="chat-input" type="text" placeholder="Ask about products, sizing, delivery…" autocomplete="off"><button type="submit">Send</button></form>' +
      '</section>';
    document.body.appendChild(el);
    $("#chat-avatar").textContent = (B.assistant.name || "A").charAt(0);
    $("#chat-name").textContent = B.assistant.name;
    $("#chat-role").textContent = B.assistant.role + " · online";
    $("#chat-fab-label").textContent = "Ask " + B.assistant.name.split(" ")[0];
    $("#want-fab").addEventListener("click", function () { wantLikeThis(B.designLabel); });
    $$("[data-close]").forEach(function (b) { b.addEventListener("click", closeAll); });
    $("#scrim").addEventListener("click", closeAll);
    $$(".modal").forEach(function (m) { m.addEventListener("click", function (e) { if (e.target === m) closeAll(); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
    $("#checkout-btn").addEventListener("click", openCheckout);
  }
  function closeAll() {
    $("#scrim").classList.remove("show");
    $("#cart-drawer").classList.remove("show");
    $$(".modal").forEach(function (m) { m.classList.remove("show"); });
    document.body.style.overflow = "";
  }
  function openLayer(sel) {
    closeAll();
    $("#scrim").classList.add("show");
    $(sel).classList.add("show");
    document.body.style.overflow = "hidden";
  }

  /* ---------- products ---------- */
  function categories() {
    var seen = ["All"];
    B.products.forEach(function (p) { if (seen.indexOf(p.cat) < 0) seen.push(p.cat); });
    return seen;
  }
  function renderFilters() {
    var bar = $("#filter-bar"); if (!bar) return;
    bar.innerHTML = categories().map(function (c) {
      return '<button class="chip' + (c === state.cat ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
    $$(".chip", bar).forEach(function (chip) {
      chip.addEventListener("click", function () { state.cat = chip.dataset.cat; renderFilters(); renderProducts(); });
    });
  }
  function visibleProducts() {
    var list = B.products.filter(function (p) {
      var okCat = state.cat === "All" || p.cat === state.cat;
      var q = state.query.toLowerCase();
      var okQ = !q || (p.name + " " + p.cat + " " + p.desc + " " + (p.tags || []).join(" ")).toLowerCase().indexOf(q) >= 0;
      return okCat && okQ;
    });
    if (state.sort === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    if (state.sort === "rating") list.sort(function (a, b) { return (b.rating || 0) - (a.rating || 0); });
    if (state.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }
  function renderProducts() {
    var grid = $("#product-grid"); if (!grid) return;
    var list = visibleProducts();
    if (!list.length) { grid.innerHTML = '<p class="empty-note">Nothing matches that search yet — try “' + esc(B.products[0].cat.toLowerCase()) + '” or clear the filter.</p>'; return; }
    grid.innerHTML = list.map(function (p) {
      var wished = state.wish.indexOf(p.id) >= 0;
      return '<article class="card reveal in">' +
        '<div class="card-media">' + (p.badge ? '<span class="badge">' + esc(p.badge) + "</span>" : "") +
        '<button class="wish' + (wished ? " on" : "") + '" data-wish="' + p.id + '" aria-label="Save to wishlist">' + (wished ? "♥" : "♡") + "</button>" +
        '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<button class="quick" data-quick="' + p.id + '">Quick view</button></div>' +
        '<div class="card-body"><div class="card-cat">' + esc(p.cat) + '</div>' +
        '<div class="card-name">' + esc(p.name) + "</div>" + stars(p.rating, p.reviews) +
        '<div class="price">' + money(p.price) + (p.was ? "<s>" + money(p.was) + "</s>" : "") + "</div>" +
        '<button class="card-add" data-add="' + p.id + '">Add to bag</button></div></article>';
    }).join("");
    $$("[data-add]", grid).forEach(function (b) { b.addEventListener("click", function () { addToCart(b.dataset.add); }); });
    $$("[data-quick]", grid).forEach(function (b) { b.addEventListener("click", function () { openQuick(b.dataset.quick); }); });
    $$("[data-wish]", grid).forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.dataset.wish, i = state.wish.indexOf(id);
        if (i >= 0) { state.wish.splice(i, 1); toast("Removed from wishlist"); }
        else { state.wish.push(id); toast("Saved to your wishlist ♥"); }
        store("showcase-wish-" + B.slug, state.wish); renderProducts();
      });
    });
  }
  function bindShopTools() {
    var search = $("#search-input"), sort = $("#sort-select");
    if (search) search.addEventListener("input", function () { state.query = search.value.trim(); renderProducts(); });
    if (sort) sort.addEventListener("change", function () { state.sort = sort.value; renderProducts(); });
    $$("[data-shop-cat]").forEach(function (a) {
      a.addEventListener("click", function () {
        state.cat = a.dataset.shopCat; renderFilters(); renderProducts();
      });
    });
  }

  /* ---------- quick view ---------- */
  function openQuick(id) {
    var p = product(id); if (!p) return;
    var variant = p.variants && p.variants.options ? p.variants.options[0] : "";
    var qty = 1;
    function draw() {
      $("#qv-body").innerHTML =
        '<div class="qv"><img src="' + p.img + '" alt="' + esc(p.name) + '">' +
        '<div class="qv-body"><div class="card-cat">' + esc(p.cat) + "</div><h3>" + esc(p.name) + "</h3>" +
        stars(p.rating, p.reviews) +
        '<div class="price" style="font-size:1.35rem;margin-top:.5rem">' + money(p.price) + (p.was ? "<s>" + money(p.was) + "</s>" : "") + "</div>" +
        '<p class="qv-desc">' + esc(p.desc) + "</p>" +
        (p.variants ? '<div class="variant-label">' + esc(p.variants.label) + (variant ? ": " + esc(variant) : "") + '</div><div class="variant-opts">' +
          p.variants.options.map(function (o) { return '<button data-var="' + esc(o) + '" class="' + (o === variant ? "sel" : "") + '">' + esc(o) + "</button>"; }).join("") + "</div>" : "") +
        '<div class="variant-label">Quantity</div><span class="qty"><button data-q="-1">−</button><b>' + qty + '</b><button data-q="1">+</button></span>' +
        '<div class="qv-actions"><button class="btn" id="qv-add">Add to bag — ' + money(p.price * qty) + '</button>' +
        '<button class="btn ghost" id="qv-buy">Buy now</button></div>' +
        '<div class="qv-meta"><span>✓ ' + esc(B.shippingNote || "Fast, tracked delivery") + "</span>" +
        "<span>✓ " + esc(B.returnsNote || "Easy returns") + "</span>" +
        (p.details ? "<span>✓ " + esc(p.details) + "</span>" : "") + "</div></div></div>";
      $$("[data-var]", $("#qv-body")).forEach(function (b) { b.addEventListener("click", function () { variant = b.dataset.var; draw(); }); });
      $$("[data-q]", $("#qv-body")).forEach(function (b) { b.addEventListener("click", function () { qty = Math.max(1, Math.min(9, qty + Number(b.dataset.q))); draw(); }); });
      $("#qv-add").addEventListener("click", function () { addToCart(p.id, variant, qty); });
      $("#qv-buy").addEventListener("click", function () { addToCart(p.id, variant, qty, true); openCheckout(); });
    }
    draw(); openLayer("#qv-modal");
  }

  /* ---------- cart ---------- */
  function cartCount() { return state.cart.reduce(function (n, i) { return n + i.qty; }, 0); }
  function cartTotal() { return state.cart.reduce(function (n, i) { var p = product(i.id); return n + (p ? (i.price || p.price) * i.qty : 0); }, 0); }
  function saveCart() { store("showcase-cart-" + B.slug, state.cart); }
  function addToCart(id, variant, qty, silent, priceOverride) {
    var p = product(id); if (!p) return;
    variant = variant || (p.variants && p.variants.options ? p.variants.options[0] : "");
    qty = qty || 1;
    var line = state.cart.filter(function (i) { return i.id === id && i.variant === variant; })[0];
    if (line) { line.qty += qty; if (priceOverride) line.price = priceOverride; }
    else state.cart.push({ id: id, variant: variant, qty: qty, price: priceOverride || null });
    saveCart(); renderCart();
    if (!silent) { closeAll(); openCart(); toast(p.name + " added to your bag"); }
  }
  function renderCart() {
    $$(".cart-count").forEach(function (c) { c.textContent = cartCount(); c.style.display = cartCount() ? "grid" : "none"; });
    var head = $("#cart-head-count"); if (head) head.textContent = cartCount() ? "(" + cartCount() + ")" : "";
    var total = cartTotal(), goal = B.freeShipping || 75;
    var prog = $("#ship-progress");
    if (prog) {
      prog.innerHTML = total >= goal
        ? "🎉 You’ve unlocked <b>free delivery</b>."
        : "Add <b>" + money(goal - total) + "</b> more for free delivery." +
          '<div class="ship-bar"><i style="width:' + Math.min(100, total / goal * 100) + '%"></i></div>';
      if (total >= goal) prog.innerHTML += '<div class="ship-bar"><i style="width:100%"></i></div>';
    }
    var box = $("#cart-items"); if (!box) return;
    if (!state.cart.length) {
      box.innerHTML = '<div style="text-align:center;padding:3rem 0;color:var(--muted)"><p style="font-size:2.2rem;margin-bottom:.6rem">🛍</p><p>Your bag is empty.</p><p style="font-size:.9rem;margin-top:.4rem">Our bestseller right now is <b>' + esc(B.products[0].name) + "</b>.</p></div>";
    } else {
      box.innerHTML = state.cart.map(function (i, idx) {
        var p = product(i.id); if (!p) return "";
        return '<div class="cart-item"><img src="' + p.img + '" alt="' + esc(p.name) + '"><div><h4>' + esc(p.name) + "</h4>" +
          (i.variant ? '<div class="variant">' + esc(i.variant) + "</div>" : "") +
          '<span class="qty"><button data-dec="' + idx + '">−</button><b>' + i.qty + '</b><button data-inc="' + idx + '">+</button></span>' +
          '<button class="remove" data-rem="' + idx + '">Remove</button></div>' +
          '<b>' + money((i.price || p.price) * i.qty) + "</b></div>";
      }).join("");
      $$("[data-inc]", box).forEach(function (b) { b.addEventListener("click", function () { state.cart[Number(b.dataset.inc)].qty++; saveCart(); renderCart(); }); });
      $$("[data-dec]", box).forEach(function (b) { b.addEventListener("click", function () { var i = Number(b.dataset.dec); state.cart[i].qty--; if (state.cart[i].qty < 1) state.cart.splice(i, 1); saveCart(); renderCart(); }); });
      $$("[data-rem]", box).forEach(function (b) { b.addEventListener("click", function () { state.cart.splice(Number(b.dataset.rem), 1); saveCart(); renderCart(); }); });
    }
    var sub = $("#cart-subtotal"); if (sub) sub.textContent = money(total);
    var co = $("#checkout-btn"); if (co) co.disabled = !state.cart.length;
  }
  function openCart() { renderCart(); openLayer("#cart-drawer"); }

  /* ---------- checkout (demo) ---------- */
  function openCheckout() {
    if (!state.cart.length) { toast("Your bag is empty — add something you love first"); return; }
    var total = cartTotal(), ship = total >= (B.freeShipping || 75) ? 0 : 4.95;
    $("#lead-body").innerHTML =
      '<div class="lead-body"><p class="eyebrow">' + esc(B.name) + ' · Secure checkout</p><h3>Almost yours</h3>' +
      "<p>" + cartCount() + " item(s) · Subtotal " + money(total) + " · Delivery " + (ship ? money(ship) : "FREE") + " · <b>Total " + money(total + ship) + "</b></p>" +
      '<form id="checkout-form"><div class="field"><label>Full name</label><input required name="name" placeholder="Alex Morgan"></div>' +
      '<div class="field"><label>Email</label><input required type="email" name="email" placeholder="alex@example.com"></div>' +
      '<div class="field"><label>Delivery address</label><input required name="address" placeholder="12 Rosewood Lane, London"></div>' +
      '<div class="field"><label>Card number</label><input required name="card" inputmode="numeric" placeholder="4242 4242 4242 4242" maxlength="19"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:.8rem"><div class="field"><label>Expiry</label><input required placeholder="12/28" maxlength="5"></div>' +
      '<div class="field"><label>CVC</label><input required placeholder="123" maxlength="4" inputmode="numeric"></div></div>' +
      '<button class="btn" type="submit">Pay ' + money(total + ship) + "</button>" +
      '<p class="form-note">Demo checkout — no real payment is taken on this concept design.</p></form></div>';
    openLayer("#lead-modal");
    $("#checkout-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var order = B.slug.toUpperCase().slice(0, 3) + "-" + Math.floor(10000 + Math.random() * 90000);
      var email = new FormData(e.target).get("email");
      state.cart = []; saveCart(); renderCart();
      $("#lead-body").innerHTML = '<div class="lead-body"><div class="success-box"><div class="tick">✓</div>' +
        "<h3>Order confirmed</h3><p>Thank you — order <b>" + order + "</b> is being prepared.<br>A confirmation is on its way to <b>" + esc(email) + "</b>.</p>" +
        '<button class="btn" data-close style="margin-top:1.2rem">Keep browsing</button></div></div>';
      $$("[data-close]", $("#lead-body")).forEach(function (b) { b.addEventListener("click", closeAll); });
    });
  }

  /* ---------- lead capture / want-like-this ---------- */
  function saveLead(lead) {
    var leads = store("showcase-leads") || [];
    lead.at = new Date().toISOString(); leads.push(lead);
    store("showcase-leads", leads);
  }
  function wantLikeThis(designLabel) {
    var label = designLabel || B.designLabel;
    if (CFG.WHATSAPP_NUMBER) {
      var text = "Hi Adams, I saw the " + label + " design in your showcase and I want something like this for my business.";
      window.open("https://wa.me/" + CFG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
      return;
    }
    $("#lead-body").innerHTML =
      '<div class="lead-body"><p class="eyebrow">Design showcase</p><h3>I want something like this</h3>' +
      "<p>Tell " + esc(CFG.OWNER_NAME || "Adams") + " a little about your business and he’ll reply with next steps for a store like <b>" + esc(label) + "</b> — built around your products.</p>" +
      '<form id="lead-form"><div class="field"><label>Your name</label><input required name="name" placeholder="Your name"></div>' +
      '<div class="field"><label>Email or WhatsApp</label><input required name="contact" placeholder="you@business.com"></div>' +
      '<div class="field"><label>What do you sell?</label><textarea name="message" rows="3" placeholder="e.g. I sell skincare on TikTok and need a store that converts…"></textarea></div>' +
      '<button class="btn" type="submit">Send my request</button>' +
      '<p class="form-note">No spam, no obligation — just a reply about your project.</p></form></div>';
    openLayer("#lead-modal");
    $("#lead-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      saveLead({ design: label, name: fd.get("name"), contact: fd.get("contact"), message: fd.get("message"), source: "want-like-this" });
      $("#lead-body").innerHTML = '<div class="lead-body"><div class="success-box"><div class="tick">✓</div>' +
        "<h3>Request received</h3><p>Thanks " + esc(String(fd.get("name")).split(" ")[0]) + " — Adams will be in touch about your <b>" + esc(label) + "</b> style store.</p>" +
        '<button class="btn" data-close style="margin-top:1.2rem">Back to the design</button></div></div>';
      $$("[data-close]", $("#lead-body")).forEach(function (b) { b.addEventListener("click", closeAll); });
    });
  }
  function bindLeadButtons() {
    $$(".want-like-this").forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); wantLikeThis(b.dataset.design || B.designLabel); });
    });
    $$(".newsletter-form").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var email = f.querySelector("input[type=email],input").value.trim();
        if (!email || email.indexOf("@") < 0) { toast("Please enter a valid email"); return; }
        saveLead({ design: B.designLabel, contact: email, source: "newsletter-" + B.slug });
        var note = f.parentElement.querySelector(".form-note");
        if (note) note.textContent = "Welcome in — your code is " + (B.discountCode || "WELCOME10") + ". Check your inbox.";
        toast("You’re on the list — code " + (B.discountCode || "WELCOME10"));
        f.reset();
      });
    });
  }

  /* ---------- reviews + FAQ ---------- */
  function renderReviewsFaq() {
    var r = $("#reviews-grid");
    if (r && B.reviews) r.innerHTML = B.reviews.map(function (x) {
      return '<article class="review">' + stars(x.stars || 5) + "<p>“" + esc(x.text) + "”</p><b>" + esc(x.name) + "</b><span>" + esc(x.meta || "Verified buyer") + "</span></article>";
    }).join("");
    var f = $("#faq-list");
    if (f && B.faqs) {
      f.innerHTML = B.faqs.map(function (x) {
        return '<div class="faq-item"><button class="faq-q">' + esc(x.q) + '<span>+</span></button><div class="faq-a"><p>' + esc(x.a) + "</p></div></div>";
      }).join("");
      $$(".faq-q", f).forEach(function (btn) {
        btn.addEventListener("click", function () {
          var item = btn.parentElement, open = item.classList.contains("open");
          $$(".faq-item", f).forEach(function (i) { i.classList.remove("open"); i.querySelector(".faq-q span").textContent = "+"; });
          if (!open) { item.classList.add("open"); btn.querySelector("span").textContent = "−"; }
        });
      });
    }
  }

  /* ---------- quiz / finder ---------- */
  function openQuiz() {
    if (!B.quiz) return;
    var step = 0, scores = {};
    function draw() {
      var q = B.quiz.questions[step];
      $("#quiz-body").innerHTML = '<div class="quiz-box"><p class="eyebrow">' + esc(B.quiz.title) + " · " + (step + 1) + " of " + B.quiz.questions.length + "</p>" +
        '<div class="quiz-progress" style="margin-top:.8rem"><i style="width:' + (step / B.quiz.questions.length * 100) + '%"></i></div>' +
        "<h3>" + esc(q.q) + '</h3><div class="quiz-opts">' +
        q.options.map(function (o, i) { return '<button data-opt="' + i + '">' + esc(o.label) + "</button>"; }).join("") + "</div></div>";
      $$("[data-opt]", $("#quiz-body")).forEach(function (b) {
        b.addEventListener("click", function () {
          (q.options[Number(b.dataset.opt)].tags || []).forEach(function (t) { scores[t] = (scores[t] || 0) + 1; });
          step++; if (step < B.quiz.questions.length) draw(); else results();
        });
      });
    }
    function results() {
      var ranked = B.products.map(function (p) {
        var s = (p.tags || []).reduce(function (n, t) { return n + (scores[t] || 0); }, 0);
        return { p: p, s: s };
      }).sort(function (a, b) { return b.s - a.s || (b.p.rating || 0) - (a.p.rating || 0); }).slice(0, 3);
      $("#quiz-body").innerHTML = '<div class="quiz-box"><p class="eyebrow">' + esc(B.quiz.title) + "</p>" +
        "<h3>" + esc(B.quiz.resultTitle || "Your personalised picks") + "</h3><p style='color:var(--muted)'>" + esc(B.quiz.resultText || "Based on your answers, start with these three.") + "</p>" +
        '<div class="quiz-results">' + ranked.map(function (r) {
          return '<article class="quiz-result"><img src="' + r.p.img + '" alt="' + esc(r.p.name) + '"><div><h4>' + esc(r.p.name) + '</h4><p class="why">' + esc(r.p.desc) + '</p><div class="price">' + money(r.p.price) + '</div><button class="card-add" data-quiz-add="' + r.p.id + '">Add to bag</button></div></article>';
        }).join("") + "</div>" +
        '<div style="display:flex;gap:.7rem;flex-wrap:wrap"><button class="btn" id="quiz-add-all">Add all 3 to bag</button>' +
        '<button class="btn ghost" id="quiz-restart">Retake</button></div></div>';
      $$("[data-quiz-add]", $("#quiz-body")).forEach(function (b) { b.addEventListener("click", function () { addToCart(b.dataset.quizAdd); }); });
      $("#quiz-add-all").addEventListener("click", function () {
        ranked.forEach(function (r) { addToCart(r.p.id, "", 1, true); });
        closeAll(); openCart(); toast("Your 3 picks are in the bag");
      });
      $("#quiz-restart").addEventListener("click", function () { step = 0; scores = {}; draw(); });
    }
    draw(); openLayer("#quiz-modal");
  }
  function bindQuiz() { $$("[data-open-quiz]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openQuiz(); }); }); }

  /* ---------- chatbot ---------- */
  var chatOpened = false;
  function genericIntents() {
    var best = B.products.slice().sort(function (a, b) { return (b.reviews || 0) - (a.reviews || 0); }).slice(0, 3).map(function (p) { return p.id; });
    return [
      { keys: ["shipping", "delivery", "deliver", "arrive", "postage", "dispatch"], reply: B.shippingNote + " Orders placed before 2pm leave our studio the same working day, and every parcel is tracked." },
      { keys: ["return", "refund", "exchange", "send back"], reply: B.returnsNote + " Just keep the item unused with its tags/packaging and we’ll sort the rest — no quibbles." },
      { keys: ["discount", "code", "offer", "promo", "sale", "cheaper", "coupon"], reply: "Good timing — use code " + (B.discountCode || "WELCOME10") + " for 10% off your first order. It also stacks with free delivery over " + money(B.freeShipping || 75) + ".", products: best.slice(0, 2) },
      { keys: ["human", "person", "agent", "speak to", "real person", "whatsapp", "call"], reply: "Of course — a real person from the " + B.name + " team replies within a few hours, 7 days a week. Leave your name and email here and we’ll come straight back to you.", lead: true },
      { keys: ["payment", "pay", "card", "paypal", "apple pay", "klarna", "installment", "instalment"], reply: "We accept Visa, Mastercard, Amex, Apple Pay, Google Pay and PayPal. Orders over " + money(80) + " can also be split into 3 interest-free payments at checkout." },
      { keys: ["gift", "present", "birthday", "anniversary", "for my", "for her", "for him", "mum", "mom", "wife", "husband", "girlfriend", "boyfriend"], reply: B.giftReply || "Lovely — these are our most-gifted pieces, and every order can include a handwritten note and gift wrap at checkout.", products: best },
      { keys: ["bestseller", "best seller", "popular", "recommend", "suggestion", "what should", "help me choose", "not sure"], reply: "Start with what our customers reorder most:", products: best },
      { keys: ["new", "latest", "collection", "just landed"], reply: "Fresh in this season — these are getting the most love right now:", products: B.products.slice(0, 3).map(function (p) { return p.id; }) },
      { keys: ["track", "where is my order", "order status"], reply: "You’ll get a tracking link by email the moment your order leaves us. If it’s been more than 3 working days, drop your email here and the team will chase it for you.", lead: true },
      { keys: ["email", "newsletter", "subscribe", "join", "list"], reply: "Join the list for early access and 10% off your first order — pop your details here:", lead: true },
      { keys: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"], reply: "Hello! Great to see you at " + B.name + ". Tell me who you’re shopping for, or tap a suggestion below and I’ll point you to the right pieces." },
      { keys: ["thank", "thanks", "great", "perfect", "lovely"], reply: "You’re so welcome. Anything else — sizing, delivery, or help choosing between two pieces?" },
      { keys: ["price", "cost", "how much", "budget", "under"], reply: "Our range runs from " + money(Math.min.apply(null, B.products.map(function (p) { return p.price; }))) + " to " + money(Math.max.apply(null, B.products.map(function (p) { return p.price; }))) + ". These are the best value right now:", products: B.products.slice().sort(function (a, b) { return a.price - b.price; }).slice(0, 3).map(function (p) { return p.id; }) },
      { keys: ["quiz", "finder", "find my", "which one", "match me"], reply: B.quiz ? "Let’s find your match — tap below and answer " + B.quiz.questions.length + " quick questions." : "Tell me a bit more about what you need and I’ll narrow it down.", quiz: !!B.quiz },
      { keys: ["where are you", "location", "store", "shop near", "address"], reply: B.locationReply || ("We’re an online-first studio shipping across the UK, Ireland, the Netherlands and the US. " + B.shippingNote) }
    ];
  }
  function matchIntent(text) {
    var t = " " + text.toLowerCase() + " ";
    var all = (B.assistant.intents || []).concat(genericIntents());
    var best = null, bestScore = 0;
    all.forEach(function (intent) {
      var score = 0;
      intent.keys.forEach(function (k) { if (t.indexOf(k.toLowerCase()) >= 0) score += k.length; });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    if (best) return best;
    /* product-name match */
    var hit = B.products.filter(function (p) {
      return p.name.toLowerCase().split(" ").some(function (w) { return w.length > 3 && t.indexOf(w) >= 0; });
    })[0];
    if (hit) return { reply: "Great eye — " + hit.name + " is " + money(hit.price) + ". " + hit.desc, products: [hit.id] };
    return { reply: "I can help with product picks, " + (B.assistant.helpTopics || "delivery, returns and discounts") + ". Try one of the suggestions below, or tell me who you’re shopping for." };
  }
  function chatScroll() { var b = $("#chat-body"); b.scrollTop = b.scrollHeight; }
  function addMsg(text, who) {
    var d = document.createElement("div");
    d.className = "msg " + (who || "bot"); d.textContent = text;
    $("#chat-body").appendChild(d); chatScroll(); return d;
  }
  function addChatProduct(id) {
    var p = product(id); if (!p) return;
    var d = document.createElement("div");
    d.className = "chat-product";
    d.innerHTML = '<img src="' + p.img + '" alt=""><div><h5>' + esc(p.name) + '</h5><div class="price">' + money(p.price) + '</div><button>Add to bag</button></div>';
    d.querySelector("button").addEventListener("click", function () { addToCart(p.id, "", 1, true); renderCart(); toast(p.name + " added to your bag"); addMsg("Added " + p.name + " to your bag. Tap the bag icon up top whenever you’re ready to check out.", "bot"); });
    $("#chat-body").appendChild(d); chatScroll();
  }
  function addChatLead() {
    var d = document.createElement("form");
    d.className = "chat-lead";
    d.innerHTML = '<input name="name" placeholder="Your name" required><input name="contact" placeholder="Email or WhatsApp" required><button type="submit">Send — reply to me here</button>';
    d.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(d);
      saveLead({ design: B.designLabel, name: fd.get("name"), contact: fd.get("contact"), source: "chat-" + B.slug });
      d.remove();
      addMsg("Thanks " + String(fd.get("name")).split(" ")[0] + " — we’ve got your details and a real person will reply shortly. Anything I can help with meanwhile?", "bot");
    });
    $("#chat-body").appendChild(d); chatScroll();
  }
  function botReply(text) {
    var typing = document.createElement("div");
    typing.className = "msg bot typing"; typing.innerHTML = "<i></i><i></i><i></i>";
    $("#chat-body").appendChild(typing); chatScroll();
    setTimeout(function () {
      typing.remove();
      var intent = matchIntent(text);
      addMsg(intent.reply, "bot");
      (intent.products || []).forEach(addChatProduct);
      if (intent.quiz) {
        var d = document.createElement("div"); d.className = "chat-chips"; d.style.padding = "0"; d.style.background = "transparent";
        d.innerHTML = '<button type="button">Start the ' + esc(B.quiz.title) + "</button>";
        d.querySelector("button").addEventListener("click", function () { $("#chat-panel").classList.remove("show"); openQuiz(); });
        $("#chat-body").appendChild(d); chatScroll();
      }
      if (intent.lead) addChatLead();
    }, 750 + Math.random() * 550);
  }
  function renderChips() {
    var box = $("#chat-chips");
    box.innerHTML = (B.assistant.chips || []).map(function (c) { return '<button type="button">' + esc(c) + "</button>"; }).join("");
    $$("button", box).forEach(function (b) {
      b.addEventListener("click", function () { addMsg(b.textContent, "user"); botReply(b.textContent); });
    });
  }
  function bindChat() {
    $("#chat-fab").addEventListener("click", function () {
      var panel = $("#chat-panel");
      panel.classList.toggle("show");
      if (panel.classList.contains("show") && !chatOpened) {
        chatOpened = true;
        setTimeout(function () { addMsg(B.assistant.greeting, "bot"); }, 250);
      }
      if (panel.classList.contains("show")) setTimeout(function () { $("#chat-input").focus(); }, 300);
    });
    $("#chat-close").addEventListener("click", function () { $("#chat-panel").classList.remove("show"); });
    $("#chat-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("#chat-input"), text = input.value.trim();
      if (!text) return;
      addMsg(text, "user"); input.value = ""; botReply(text);
    });
    renderChips();
  }

  /* ---------- welcome popup + reveal ---------- */
  function welcomePopup() {
    try { if (sessionStorage.getItem("welcomed-" + B.slug)) return; } catch (e) {}
    setTimeout(function () {
      if ($("#chat-panel").classList.contains("show")) return;
      try { sessionStorage.setItem("welcomed-" + B.slug, "1"); } catch (e) {}
      $("#lead-body").innerHTML = '<div class="welcome-box"><p class="eyebrow">Welcome to ' + esc(B.name) + "</p>" +
        "<h3>10% off your first order</h3><p>" + esc(B.welcomeText || "Join thousands of happy customers. Use this code at checkout — and remember, delivery is free over " + money(B.freeShipping || 75) + ".") + "</p>" +
        '<div class="code-pill">' + esc(B.discountCode || "WELCOME10") + "</div><br>" +
        '<button class="btn" data-close>Start shopping</button></div>';
      openLayer("#lead-modal");
      $$("[data-close]", $("#lead-body")).forEach(function (b) { b.addEventListener("click", closeAll); });
    }, 14000);
  }
  function reveal() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (e) { io.observe(e); });
  }

  /* ---------- init ---------- */
  window.StoreEngine = {
    init: function (brand) {
      B = brand;
      state.cart = store("showcase-cart-" + B.slug) || [];
      state.wish = store("showcase-wish-" + B.slug) || [];
      injectChrome();
      renderFilters(); renderProducts(); bindShopTools();
      renderReviewsFaq(); bindLeadButtons(); bindQuiz(); bindChat();
      renderCart(); reveal(); welcomePopup();
      $$("[data-cart-open]").forEach(function (b) { b.addEventListener("click", openCart); });
      $$("[data-open-chat]").forEach(function (b) { b.addEventListener("click", function () { $("#chat-fab").click(); }); });
    },
    addToCart: addToCart,
    openQuiz: openQuiz,
    wantLikeThis: function () { wantLikeThis(B && B.designLabel); }
  };
})();
