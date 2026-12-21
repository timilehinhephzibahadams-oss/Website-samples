/* Showcase hub: gallery, filters, search, curated pair links, assistant, lead capture */
(function () {
  "use strict";
  var CFG = window.SHOWCASE_CONFIG || {};
  var IMG = function (id, w) { return "https://images.unsplash.com/photo-" + id + "?q=80&w=" + (w || 900) + "&auto=format&fit=crop"; };

  var DESIGNS = [
    { slug: "fashion", live: true, type: "ecommerce", sector: "Fashion Clothing", brand: "VELORA",
      blurb: "Premium minimal editorial label with a stylist chatbot, size guidance and a style-finder quiz.",
      tags: ["Editorial", "Minimal", "Premium"], features: ["Shop + Cart", "Style Quiz", "Stylist Chatbot"],
      img: IMG("1539109136881-3be0616acf4b"), href: "fashion/" },
    { slug: "beauty", live: true, type: "ecommerce", sector: "Beauty & Skincare", brand: "LUMIA Skin",
      blurb: "Clean clinical-luxe skincare with a skin quiz that builds a personalised AM/PM ritual.",
      tags: ["Clinical-luxe", "Ingredient-led", "Calm"], features: ["Skin Quiz", "Routine Builder", "Skin Coach Chat"],
      img: IMG("1570172619644-dfd03ed5d881"), href: "beauty/" },
    { slug: "candles", live: true, type: "ecommerce", sector: "Home, Candles & Fragrance", brand: "Ember & Oak",
      blurb: "Warm, giftable home fragrance with a scent finder and a candle-club subscription.",
      tags: ["Warm", "Giftable", "Slow living"], features: ["Scent Finder", "Subscription", "Scent Guide Chat"],
      img: IMG("1602874801007-bd458bb1b8b6"), href: "candles/" },
    { slug: "jewellery", live: true, type: "ecommerce", sector: "Jewellery & Watches", brand: "AURELLE",
      blurb: "Dark luxury fine jewellery with a gift finder and a concierge assistant for sizing and engraving.",
      tags: ["Dark luxury", "Gold", "Atelier"], features: ["Gift Finder", "Concierge Chat", "Insured Checkout"],
      img: IMG("1573408301185-9146fe634ad0"), href: "jewellery/" },
    { slug: "clothing", live: true, type: "ecommerce", sector: "Clothing & Streetwear", brand: "KOVA Studio",
      blurb: "Bold unisex streetwear label built around limited drops, with a fit-finder chatbot and drop quiz.",
      tags: ["Streetwear", "Bold", "Drop culture"], features: ["Shop + Cart", "Drop Finder", "Fit Chatbot"],
      img: IMG("1523398002811-999ca8dec234"), href: "clothing/" },
    { slug: "home-decor", live: true, type: "ecommerce", sector: "Home Decor & Furniture", brand: "Haven & Hue",
      blurb: "Warm, sophisticated interiors store — furniture, lighting and decor with a room-finder quiz and stylist chat.",
      tags: ["Warm", "Editorial", "Room-based"], features: ["Room Finder", "Stylist Chat", "Shop the Look"],
      img: IMG("1618220179428-22790b461013"), href: "home-decor/" },
    { slug: "games", live: true, type: "ecommerce", sector: "Games & Gaming Gear", brand: "PIXELFORGE",
      blurb: "Dark neon gaming store for controllers, battlestation gear and streaming kit, with a setup-finder quiz.",
      tags: ["Dark neon", "Esports", "Battlestation"], features: ["Setup Finder", "Gear Chatbot", "Shop + Cart"],
      img: IMG("1624705002806-5d72df19c3ad"), href: "games/" },

    { slug: "hair", type: "ecommerce", sector: "Hair & Wigs", brand: "Coming soon", hue: "linear-gradient(150deg,#7a2e4d,#3d1526)", mono: "H",
      blurb: "Bold glam store with shade & length selector and video-review social proof.", tags: ["Bold", "Glam"], features: ["Shade Selector", "Video Reviews"] },
    { slug: "supplements", type: "ecommerce", sector: "Supplements & Wellness", brand: "Coming soon", hue: "linear-gradient(150deg,#1e7a5a,#0d3d2c)", mono: "S",
      blurb: "Bright, science-backed wellness brand with a goal quiz and subscribe & save.", tags: ["Science-backed", "Bold"], features: ["Goal Quiz", "Subscribe & Save"] },
    { slug: "activewear", type: "ecommerce", sector: "Activewear & Fitness", brand: "Coming soon", hue: "linear-gradient(150deg,#d9552c,#7a2a12)", mono: "A",
      blurb: "High-energy activewear store with bundle builder and size finder.", tags: ["High-energy", "Athletic"], features: ["Bundle Builder", "Size Finder"] },
    { slug: "pet", type: "ecommerce", sector: "Pet Products", brand: "Coming soon", hue: "linear-gradient(150deg,#c98a2d,#7a5212)", mono: "P",
      blurb: "Friendly, trust-heavy pet store with a pet-profile quiz and subscriptions.", tags: ["Friendly", "Playful"], features: ["Pet Quiz", "Subscription"] },
    { slug: "food", type: "ecommerce", sector: "Food, Drink & Coffee", brand: "Coming soon", hue: "linear-gradient(150deg,#5a3a22,#2c1c10)", mono: "F",
      blurb: "Rich, appetising subscription store with build-a-box and tasting notes.", tags: ["Rich", "Subscription-led"], features: ["Build-a-Box", "Tasting Notes"] },
    { slug: "baby", type: "ecommerce", sector: "Baby & Kids", brand: "Coming soon", hue: "linear-gradient(150deg,#7aa5c4,#3d5a73)", mono: "B",
      blurb: "Soft, reassuring parent-focused store with age-stage shopping and gift registry.", tags: ["Soft", "Reassuring"], features: ["Age-Stage Shop", "Gift Registry"] },
    { slug: "gadgets", type: "ecommerce", sector: "Gadgets & Electronics", brand: "Coming soon", hue: "linear-gradient(150deg,#2c3e6b,#131c33)", mono: "G",
      blurb: "Sleek spec-led tech store with comparison tool and deal countdowns.", tags: ["Sleek", "Spec-led"], features: ["Compare Tool", "Support Agent"] },
    { slug: "furniture", type: "ecommerce", sector: "Furniture & Interiors", brand: "Coming soon", hue: "linear-gradient(150deg,#8a7360,#4d3d2e)", mono: "I",
      blurb: "Spacious design-magazine interiors store with finance calculator.", tags: ["Editorial", "Spacious"], features: ["Finance Calculator", "Room Guides"] },
    { slug: "restaurant", type: "services", sector: "Restaurant", brand: "Coming soon", hue: "linear-gradient(150deg,#8c2f1b,#471708)", mono: "R",
      blurb: "Atmospheric menu-first site with table booking and online ordering.", tags: ["Atmospheric", "Menu-first"], features: ["Table Booking", "Ordering"] },
    { slug: "clinic", type: "services", sector: "Dental & Aesthetics Clinic", brand: "Coming soon", hue: "linear-gradient(150deg,#2e7a8c,#143d47)", mono: "C",
      blurb: "Clean premium clinic site with treatment pages and a lead-qualifying agent.", tags: ["Premium", "Trust-first"], features: ["Booking", "Lead Agent"] },
    { slug: "realestate", type: "services", sector: "Real Estate", brand: "Coming soon", hue: "linear-gradient(150deg,#33475b,#17242f)", mono: "E",
      blurb: "Sharp search-first property site with filters and viewing booking.", tags: ["Search-first", "Sharp"], features: ["Property Search", "Viewing Booking"] },
    { slug: "hotel", type: "services", sector: "Hotel & Short-Let Stays", brand: "Coming soon", hue: "linear-gradient(150deg,#6b5636,#382c18)", mono: "H",
      blurb: "Cinematic booking-led stays site with availability calendar and concierge chat.", tags: ["Cinematic", "Booking-led"], features: ["Availability", "Concierge Chat"] },
    { slug: "coaching", type: "services", sector: "Coaching & Courses", brand: "Coming soon", hue: "linear-gradient(150deg,#7a4d9e,#3f2654)", mono: "C",
      blurb: "Personal-brand coaching site with webinar funnel and application flow.", tags: ["Personal brand", "Story-led"], features: ["Webinar Funnel", "Applications"] },
    { slug: "law", type: "services", sector: "Law & Accounting", brand: "Coming soon", hue: "linear-gradient(150deg,#3d4451,#1d2129)", mono: "L",
      blurb: "Serious, credible professional-services site with consultation booking.", tags: ["Credible", "Minimal"], features: ["Consultation Booking", "Agent"] },
    { slug: "saas", type: "services", sector: "SaaS & AI Tools", brand: "Coming soon", hue: "linear-gradient(150deg,#1f6f8b,#0e3542)", mono: "AI",
      blurb: "Modern product-led SaaS site with pricing toggle, demo booking and live AI agent demo.", tags: ["Product-led", "Dark UI"], features: ["Demo Booking", "AI Agent"] },
    { slug: "salon", type: "services", sector: "Salon & Local Services", brand: "Coming soon", hue: "linear-gradient(150deg,#b45a7a,#5f2c3f)", mono: "S",
      blurb: "Stylish local services site with service menu, stylist booking and reminders.", tags: ["Stylish", "Review-led"], features: ["Stylist Booking", "Reminders"] }
  ];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3000);
  }

  /* ---------- curated pick mode ---------- */
  var params = new URLSearchParams(window.location.search);
  var pick = (params.get("pick") || "").split(",").map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean);
  var picked = DESIGNS.filter(function (d) { return d.live && pick.indexOf(d.slug) >= 0; });
  var pickMode = picked.length > 0;
  if (pickMode) {
    $("#pick-banner").classList.add("show");
    $("#gallery-title").textContent = "Two directions, picked for you";
    $("#gallery-sub").textContent = "Open each design, shop it like a customer, then tell Adams which direction feels like your brand. Want to see everything? The full gallery is one click away.";
    $("#gallery-controls").style.display = "none";
  }

  /* ---------- gallery ---------- */
  var state = { filter: "all", query: "" };
  var FILTERS = [
    { id: "all", label: "All designs" },
    { id: "live", label: "Live now" },
    { id: "ecommerce", label: "Ecommerce" },
    { id: "services", label: "Services" },
    { id: "soon", label: "Coming soon" }
  ];
  function renderChips() {
    $("#filter-chips").innerHTML = FILTERS.map(function (f) {
      return '<button class="chip' + (state.filter === f.id ? " active" : "") + '" data-filter="' + f.id + '">' + f.label + "</button>";
    }).join("");
    $$("#filter-chips .chip").forEach(function (c) {
      c.addEventListener("click", function () { state.filter = c.dataset.filter; renderChips(); renderGallery(); });
    });
  }
  function cardHTML(d) {
    var tags = d.tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") +
      d.features.map(function (t) { return '<span class="tag feature">' + esc(t) + "</span>"; }).join("");
    if (d.live) {
      return '<article class="design-card reveal in"><a class="design-media" href="' + d.href + '">' +
        '<span class="live-pill"><i></i>Live design</span><img src="' + d.img + '" alt="' + esc(d.brand + " — " + d.sector) + '" loading="lazy"></a>' +
        '<div class="design-body"><div class="design-sector">' + esc(d.sector) + "</div><h3>" + esc(d.brand) + "</h3><p>" + esc(d.blurb) + "</p>" +
        '<div class="tags">' + tags + '</div><div class="design-actions">' +
        '<a class="btn" href="' + d.href + '">View live site →</a>' +
        '<button class="btn ghost want-like-this" data-design="' + esc(d.brand + " — " + d.sector + " design") + '">I want this</button>' +
        "</div></div></article>";
    }
    return '<article class="design-card reveal in"><div class="soon-media" style="background:' + d.hue + '">' +
      '<span class="soon-pill">Coming soon</span><span class="mono">' + esc(d.mono) + "</span></div>" +
      '<div class="design-body"><div class="design-sector">' + esc(d.sector) + "</div><h3>" + esc(d.sector.split(" & ")[0]) + " concept</h3><p>" + esc(d.blurb) + "</p>" +
      '<div class="tags">' + tags + '</div><div class="design-actions">' +
      '<button class="btn ghost want-like-this" data-design="a ' + esc(d.sector) + ' design">I want this sector</button>' +
      "</div></div></article>";
  }
  function renderGallery() {
    var list = pickMode ? picked : DESIGNS.filter(function (d) {
      var okF = state.filter === "all" ||
        (state.filter === "live" && d.live) ||
        (state.filter === "soon" && !d.live) ||
        d.type === state.filter;
      var q = state.query.toLowerCase();
      var okQ = !q || (d.sector + " " + d.brand + " " + d.blurb + " " + d.tags.join(" ") + " " + d.features.join(" ")).toLowerCase().indexOf(q) >= 0;
      return okF && okQ;
    });
    $("#gallery-grid").innerHTML = list.length ? list.map(cardHTML).join("")
      : '<p class="empty-note">No design matches that search yet — try “streetwear”, “home decor”, “gaming” or “skincare”.</p>';
    bindWantButtons();
  }

  /* ---------- lead capture / want-like-this ---------- */
  function saveLead(lead) {
    try {
      var leads = JSON.parse(localStorage.getItem("showcase-leads") || "[]");
      lead.at = new Date().toISOString(); leads.push(lead);
      localStorage.setItem("showcase-leads", JSON.stringify(leads));
    } catch (e) {}
  }
  function injectChrome() {
    var el = document.createElement("div");
    el.innerHTML =
      '<div class="scrim" id="scrim"></div>' +
      '<div class="modal" id="lead-modal"><div class="modal-box"><button class="modal-x" data-close aria-label="Close">✕</button><div id="lead-body"></div></div></div>' +
      '<button class="chat-fab" id="chat-fab"><span class="dot"></span>Help me choose</button>' +
      '<section class="chat-panel" id="chat-panel" aria-label="Showcase assistant">' +
      '  <div class="chat-head"><div class="chat-avatar">A</div><div><b>Adams’ Assistant</b><span>Design showcase · online</span></div>' +
      '  <button class="x-btn" id="chat-close" aria-label="Close chat">✕</button></div>' +
      '  <div class="chat-body" id="chat-body"></div>' +
      '  <div class="chat-chips" id="chat-chips"></div>' +
      '  <form class="chat-form" id="chat-form"><input id="chat-input" type="text" placeholder="Tell me what you sell…" autocomplete="off"><button type="submit">Send</button></form>' +
      "</section>";
    document.body.appendChild(el);
    $$("[data-close]").forEach(function (b) { b.addEventListener("click", closeLead); });
    $("#scrim").addEventListener("click", closeLead);
    $("#lead-modal").addEventListener("click", function (e) { if (e.target.id === "lead-modal") closeLead(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeLead(); $("#chat-panel").classList.remove("show"); } });
  }
  function closeLead() {
    $("#scrim").classList.remove("show");
    $("#lead-modal").classList.remove("show");
    document.body.style.overflow = "";
  }
  function wantLikeThis(label) {
    if (CFG.WHATSAPP_NUMBER) {
      var text = "Hi Adams, I saw " + label + " in your design showcase and I want something like this for my business.";
      window.open("https://wa.me/" + CFG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
      return;
    }
    $("#lead-body").innerHTML =
      '<div class="lead-body"><p class="eyebrow">Design showcase</p><h3>I want something like this</h3>' +
      "<p>Tell " + esc(CFG.OWNER_NAME || "Adams") + " about your business and he'll reply with next steps for <b>" + esc(label) + "</b> — built around your products.</p>" +
      '<form id="lead-form"><div class="field"><label>Your name</label><input required name="name" placeholder="Your name"></div>' +
      '<div class="field"><label>Email or WhatsApp</label><input required name="contact" placeholder="you@business.com"></div>' +
      '<div class="field"><label>What do you sell?</label><textarea name="message" rows="3" placeholder="e.g. I sell skincare on TikTok and need a store that converts…"></textarea></div>' +
      '<button class="btn" type="submit">Send my request</button>' +
      '<p class="form-note">No spam, no obligation — just a reply about your project.</p></form></div>';
    $("#scrim").classList.add("show");
    $("#lead-modal").classList.add("show");
    document.body.style.overflow = "hidden";
    $("#lead-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      saveLead({ design: label, name: fd.get("name"), contact: fd.get("contact"), message: fd.get("message"), source: "hub" });
      $("#lead-body").innerHTML = '<div class="lead-body"><div class="success-box"><div class="tick">✓</div>' +
        "<h3>Request received</h3><p>Thanks " + esc(String(fd.get("name")).split(" ")[0]) + " — Adams will be in touch about your project.</p>" +
        '<button class="btn" data-close style="margin-top:1.2rem">Back to the designs</button></div></div>';
      $$("[data-close]", $("#lead-body")).forEach(function (b) { b.addEventListener("click", closeLead); });
    });
  }
  function bindWantButtons() {
    $$(".want-like-this").forEach(function (b) {
      if (b._bound) return; b._bound = true;
      b.addEventListener("click", function () { wantLikeThis(b.dataset.design || "a custom design"); });
    });
  }

  /* ---------- pair builder ---------- */
  function bindPairBuilder() {
    var live = DESIGNS.filter(function (d) { return d.live; });
    var opts = live.map(function (d) { return '<option value="' + d.slug + '">' + esc(d.brand + " — " + d.sector) + "</option>"; }).join("");
    $("#pair-a").innerHTML = opts; $("#pair-b").innerHTML = opts;
    $("#pair-a").value = "beauty"; $("#pair-b").value = "candles";
    $("#pair-copy").addEventListener("click", function () {
      var a = $("#pair-a").value, b = $("#pair-b").value;
      if (a === b) { toast("Pick two different designs"); return; }
      var url = window.location.origin + window.location.pathname + "?pick=" + a + "," + b;
      var box = $("#pair-result");
      box.innerHTML = "<b>Your curated link:</b><br>" + esc(url) + "<br><span style='color:var(--muted)'>DM script: “I picked 2 designs that fit your brand — take a look and tell me which direction you like.”</span>";
      box.classList.add("show");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { toast("Pair link copied — paste it in your DM"); }, function () { toast("Pair link ready below"); });
      } else toast("Pair link ready below");
    });
  }

  /* ---------- assistant ---------- */
  var SECTOR_MATCH = [
    { keys: ["streetwear", "clothing", "hoodie", "sneaker", "urban clothing", "unisex clothing"], slug: "clothing", text: "KOVA Studio is your match — bold unisex streetwear built around limited drops, with a fit-finder chatbot that helps shoppers nail sizing before a drop sells out." },
    { keys: ["home decor", "furniture", "interior", "sofa", "lamp", "rug", "mirror"], slug: "home-decor", text: "Haven & Hue fits perfectly — a warm interiors store where the room-finder quiz and stylist chat help shoppers build a room, not just buy a piece." },
    { keys: ["game", "gaming", "controller", "console", "esports", "streamer", "streaming gear"], slug: "games", text: "PIXELFORGE is the one — a dark neon gaming store with a setup-finder quiz and gear chatbot that recommends by platform and play style." },
    { keys: ["fashion", "cloth", "dress", "boutique", "apparel", "shoes", "bag"], slug: "fashion", text: "For fashion, start with VELORA — editorial, premium, with a stylist chatbot that helps shoppers pick sizes and occasions." },
    { keys: ["skin", "beauty", "cosmetic", "makeup", "serum", "glow"], slug: "beauty", text: "LUMIA Skin is your match — a clinical-luxe skincare store where the skin quiz builds each customer a personalised ritual." },
    { keys: ["candle", "fragrance", "diffuser", "gift"], slug: "candles", text: "Ember & Oak fits perfectly — warm, giftable home fragrance with a scent finder and subscription club." },
    { keys: ["jewel", "ring", "necklace", "gold", "watch", "diamond"], slug: "jewellery", text: "AURELLE is the one — dark luxury jewellery with a gift finder and concierge chat for sizing and engraving." },
    { keys: ["hair", "wig"], soon: "Hair & Wigs", text: "A Hair & Wigs concept is in production (shade/length selector + video reviews). Adams can build yours in that direction now — want me to take your details?" },
    { keys: ["supplement", "vitamin", "wellness", "protein"], soon: "Supplements & Wellness", text: "Supplements & Wellness is coming to the showcase with a goal quiz and subscribe & save. Yours doesn't have to wait for it though." },
    { keys: ["restaurant", "food", "cafe", "coffee", "menu"], soon: "Restaurant / Food & Coffee", text: "Restaurant and Food & Coffee concepts are in production with booking and build-a-box flows. Tell me more about yours and Adams will reply with a direction." },
    { keys: ["hotel", "airbnb", "short let", "stay", "apartment"], soon: "Hotel & Short-Let Stays", text: "A cinematic Hotel & Short-Let concept is coming with availability calendar and concierge chat." },
    { keys: ["real estate", "property", "house", "realtor"], soon: "Real Estate", text: "Real Estate is in production — search-first listings with viewing booking." },
    { keys: ["clinic", "dental", "aesthetic", "salon", "barber", "spa"], soon: "Clinic / Salon", text: "Clinic and Salon concepts are coming with booking and lead-qualifying agents — exactly what local services need to fill calendars." },
    { keys: ["saas", "app", "software", "ai tool", "startup"], soon: "SaaS & AI Tools", text: "A SaaS & AI concept is in production with a live agent demo. Adams builds the real thing too — chatbots and AI agents are core services." },
    { keys: ["price", "cost", "how much", "charge", "budget"], text: "Every project is scoped to your goals — a one-time store build, a monthly growth partnership, or a technical project. Share what you sell and Adams will reply with honest options, no pressure." },
    { keys: ["ads", "advertis", "meta", "google", "tiktok", "traffic", "sales", "sell more"], text: "That's the full system: a store that converts plus Meta/Google ads, AI video creative and tracking. The designs here show the store side — tell me what you sell and Adams will map the growth side." },
    { keys: ["chatbot", "agent", "automation", "whatsapp"], text: "Every design here has a working assistant — try the chat inside VELORA or LUMIA. For your business, Adams can train one on your products to answer, recommend and capture leads 24/7." },
    { keys: ["hello", "hi", "hey"], text: "Hello! Tell me what you sell — fashion, skincare, candles, jewellery, or something else — and I'll point you to the closest design." },
    { keys: ["thank", "thanks"], text: "You're welcome. When you're ready, tap “I want something like this” on any design and Adams will take it from there." }
  ];
  var chatOpened = false;
  function chatScroll() { var b = $("#chat-body"); b.scrollTop = b.scrollHeight; }
  function addMsg(html, who, isHTML) {
    var d = document.createElement("div");
    d.className = "msg " + (who || "bot");
    if (isHTML) d.innerHTML = html; else d.textContent = html;
    $("#chat-body").appendChild(d); chatScroll();
  }
  function botReply(text) {
    var typing = document.createElement("div");
    typing.className = "msg bot typing"; typing.innerHTML = "<i></i><i></i><i></i>";
    $("#chat-body").appendChild(typing); chatScroll();
    setTimeout(function () {
      typing.remove();
      var t = " " + text.toLowerCase() + " ";
      var hit = null, best = 0;
      SECTOR_MATCH.forEach(function (m) {
        var s = 0;
        m.keys.forEach(function (k) { if (t.indexOf(k) >= 0) s += k.length; });
        if (s > best) { best = s; hit = m; }
      });
      if (!hit) {
        addMsg("I can match you to a design direction. What do you sell — or tap a suggestion below. Live now: fashion (VELORA), skincare (LUMIA), candles (Ember & Oak), jewellery (AURELLE), streetwear (KOVA Studio), home decor (Haven & Hue) and gaming (PIXELFORGE).");
        return;
      }
      var html = esc(hit.text);
      if (hit.slug) {
        var d = DESIGNS.filter(function (x) { return x.slug === hit.slug; })[0];
        html += '<br><br><a href="' + d.href + '">Open the ' + esc(d.brand) + " design →</a>";
      }
      if (hit.soon) html += '<br><br><a href="#" id="chat-lead-link">Leave my details for Adams →</a>';
      addMsg(html, "bot", true);
      var link = $("#chat-lead-link");
      if (link) link.addEventListener("click", function (e) { e.preventDefault(); wantLikeThis("a " + hit.soon + " design"); });
    }, 700 + Math.random() * 500);
  }
  function bindChat() {
    var chips = ["I sell clothing", "I sell home decor", "I sell games & gear", "I sell skincare", "How much does it cost?"];
    $("#chat-chips").innerHTML = chips.map(function (c) { return '<button type="button">' + esc(c) + "</button>"; }).join("");
    $$("#chat-chips button").forEach(function (b) {
      b.addEventListener("click", function () { addMsg(b.textContent, "user"); botReply(b.textContent); });
    });
    function toggle() {
      var panel = $("#chat-panel");
      panel.classList.toggle("show");
      if (panel.classList.contains("show") && !chatOpened) {
        chatOpened = true;
        setTimeout(function () {
          addMsg("Hi, I'm Adams' assistant. Tell me what you sell and I'll point you to the design direction that fits your brand — or ask me about ads, chatbots and pricing.");
        }, 250);
      }
    }
    $("#chat-fab").addEventListener("click", toggle);
    $$("[data-open-chat]").forEach(function (b) { b.addEventListener("click", toggle); });
    $("#chat-close").addEventListener("click", function () { $("#chat-panel").classList.remove("show"); });
    $("#chat-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("#chat-input"), text = input.value.trim();
      if (!text) return;
      addMsg(text, "user"); input.value = ""; botReply(text);
    });
  }

  /* ---------- init ---------- */
  injectChrome();
  renderChips();
  renderGallery();
  bindWantButtons();
  bindPairBuilder();
  bindChat();
  $("#gallery-search").addEventListener("input", function (e) { state.query = e.target.value.trim(); renderGallery(); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.1 });
    $$(".reveal").forEach(function (e) { io.observe(e); });
  } else $$(".reveal").forEach(function (e) { e.classList.add("in"); });
})();
