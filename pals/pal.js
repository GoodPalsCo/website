/* =========================================================
   Good Pals & Co. — pal profile pages
   Builds a profile page from window.PAL, which the site fills
   in from each profile in Pages CMS (_pals/<name>.md).
   You never need to edit this file to add or change a person.
   Page order: intro + order card (side by side on desktop)
   → their work → the story (tabs).
   ========================================================= */
(function () {
  var P = window.PAL;
  var root = document.getElementById("pal");
  if (!P || !root) return;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // Text starting with ✏️ is a note to Ellen: highlighted so it's easy to spot before launch
  function txt(s) {
    s = String(s == null ? "" : s);
    if (s.trim().indexOf("✏️") === 0) return '<mark class="todo">' + esc(s) + "</mark>";
    return esc(s);
  }
  function paras(list) {
    if (!list) return "";
    if (typeof list === "string") list = list.split(/\n\s*\n/);
    return list.filter(function (p) { return String(p || "").trim(); })
      .map(function (p) { return "<p>" + txt(p) + "</p>"; }).join("");
  }
  function filled(s) { return s && String(s.text || "").trim(); }
  function money(n) { return "$" + Math.round(n); }
  function money2(n) { return "$" + (Math.round(n * 100) % 100 ? (Math.round(n * 100) / 100).toFixed(2) : Math.round(n)); }
  var FRAME =
    '<svg class="frame" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M4 6 C30 3 70 5 96 4 C97 40 95 85 96 121 C70 123 30 120 5 122 C3 85 5 40 4 6 Z"/>' +
    '<path d="M7 3 C35 6 65 2 94 7 C93 45 98 80 93 118 C65 121 35 124 3 119 C6 80 2 45 7 3"/></svg>';
  // Ellen's crayon frames (images/pals/frame-*.png). Her rule:
  //   arch = featured pets (main photo) · rect = wonky rectangle, artist galleries · oval = loose oval, smaller pet photos
  // Each photo is clipped to the frame's opening (traced along the crayon line) and the frame drawn on top.
  var FRAMES = {"arch": {"src": "/images/pals/frame-arch.png", "w": 1024, "h": 1536, "path": "M134 1327 L134 584 A384 384 0 0 1 902 584 L902 1327 Q902 1367 862 1367 L174 1367 Q134 1367 134 1327 Z", "box": [134, 200, 902, 1367]}, "rect": {"src": "/images/pals/frame-rect.png", "w": 454, "h": 436, "path": "M393.0 218.0 L400.8 230.2 L404.5 242.9 L404.3 255.7 L403.2 268.5 L402.5 281.9 L402.6 296.2 L402.7 311.4 L402.1 327.4 L406.4 348.3 L405.9 368.1 L387.8 373.3 L367.9 374.4 L355.7 382.7 L343.7 391.1 L328.5 393.8 L312.7 393.7 L298.3 394.4 L284.5 394.9 L271.0 394.4 L257.9 393.0 L245.3 392.0 L233.1 391.6 L220.9 391.9 L208.7 392.3 L196.2 392.8 L183.3 393.4 L170.1 393.0 L156.6 392.3 L141.7 392.8 L125.0 394.7 L105.7 397.9 L90.6 392.5 L84.6 376.1 L79.7 360.2 L75.3 345.3 L67.6 333.8 L58.7 323.2 L60.6 306.5 L65.1 290.1 L65.6 276.7 L65.3 264.4 L64.4 252.6 L63.6 241.0 L63.4 229.4 L63.5 218.0 L63.4 206.6 L63.4 195.0 L63.2 183.2 L62.4 170.8 L62.1 158.0 L63.0 145.0 L64.5 131.6 L66.1 117.4 L66.0 101.0 L71.7 87.7 L85.8 81.7 L95.7 72.2 L103.1 59.4 L115.4 52.6 L129.4 48.9 L142.6 45.0 L155.6 41.4 L168.8 39.0 L182.1 37.8 L195.2 37.5 L208.1 37.7 L220.7 37.6 L233.3 36.9 L246.2 35.8 L259.3 34.6 L272.8 34.4 L286.2 35.9 L299.6 38.4 L313.1 41.4 L326.8 45.2 L339.4 51.4 L349.8 60.8 L358.1 72.3 L366.2 83.6 L376.8 92.3 L391.0 98.8 L403.6 107.6 L408.2 121.6 L407.9 137.5 L400.8 154.7 L386.8 172.2 L379.1 185.7 L380.5 196.4 L385.4 206.9 Z", "box": [58.7, 34.4, 408.2, 397.9]}, "oval": {"src": "/images/pals/frame-oval.png", "w": 403, "h": 472, "path": "M362.8 236.0 L363.1 247.3 L363.2 258.7 L371.0 272.0 L376.9 286.3 L365.9 295.9 L351.1 302.6 L338.4 308.8 L335.7 319.9 L343.9 339.5 L343.8 355.4 L335.1 365.0 L326.6 375.0 L318.5 385.7 L309.1 395.6 L298.9 404.7 L287.9 413.1 L275.9 420.0 L263.1 425.7 L249.9 430.1 L236.3 433.2 L222.5 435.7 L208.5 437.1 L194.5 437.9 L180.3 437.9 L166.0 437.1 L151.8 435.2 L138.0 431.4 L122.8 430.7 L108.1 427.4 L100.0 411.8 L94.8 394.1 L84.5 385.7 L70.9 381.1 L61.0 371.6 L54.8 359.1 L49.2 346.7 L44.4 334.2 L39.7 322.0 L35.7 309.8 L32.8 297.4 L30.4 285.1 L28.1 272.9 L26.7 260.6 L26.2 248.3 L25.8 236.0 L25.7 223.7 L26.2 211.4 L27.4 199.0 L29.7 186.7 L32.8 174.6 L36.6 162.6 L40.8 150.6 L45.2 138.4 L46.2 123.1 L48.7 107.8 L60.5 99.8 L73.2 93.5 L85.6 87.7 L100.1 85.7 L109.7 77.1 L115.9 60.5 L125.7 48.5 L138.7 42.7 L152.1 38.1 L165.9 33.9 L179.9 30.6 L194.3 29.4 L208.7 30.1 L222.8 33.1 L236.4 38.3 L249.3 44.4 L261.5 51.3 L273.1 58.7 L284.2 66.4 L294.6 74.7 L304.3 83.7 L312.9 93.4 L320.4 103.9 L324.0 117.7 L322.9 134.1 L323.7 147.2 L328.7 156.5 L336.1 164.4 L345.2 172.0 L353.3 180.8 L357.9 191.1 L360.0 202.3 L361.2 213.6 L362.1 224.8 Z", "box": [25.7, 29.4, 376.9, 437.9]}};
  var frameN = 0;
  function framed(kind, src, alt, cls) {
    var f = FRAMES[kind];
    if (!src || !f) return "";
    var id = "fr" + (++frameN), b = f.box;
    return '<figure class="pet-photo f-' + kind + " " + (cls || "") + '"><svg class="pp-frame" viewBox="0 0 ' + f.w + " " + f.h + '" role="img" aria-label="' + esc(alt || "") + '">' +
      '<clipPath id="' + id + '"><path d="' + f.path + '"/></clipPath>' +
      '<path d="' + f.path + '" fill="#fff"/>' +
      '<image href="' + esc(src) + '" x="' + b[0] + '" y="' + b[1] + '" width="' + (b[2] - b[0]) + '" height="' + (b[3] - b[1]) +
      '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>' +
      '<image href="' + f.src + '" x="0" y="0" width="' + f.w + '" height="' + f.h + '"/>' +
      "</svg></figure>";
  }
  var SPARKS = '<svg class="sparks" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 16 L13 3"/><path d="M17 23 L30 11"/><path d="M21 34 L36 31"/></svg>';
  function photo(src, alt, cls) {
    if (!src) return "";
    return '<figure class="slide-photo ' + (cls || "") + '"><img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy">' + FRAME + "</figure>";
  }

  /* ---------- data ---------- */
  var pet = P.pet || "";
  var S = P.slider || {};
  var start = +S.start || 0;
  var max = Math.max(+S.max || start * 2, start + 1);
  var step = +S.step || 5;
  var miles = (S.milestones || []).filter(function (m) { return m && +m.amount > start; })
    .map(function (m) { return { at: +m.amount, covers: m.covers }; })
    .sort(function (a, b) { return a.at - b.at; });
  var levels = [{ at: start, covers: S.start_covers }].concat(miles);
  var tiers = [
    { name: "Pal", from: start },
    { name: "Top pal", from: +S.top_pal_from || 0 },
    { name: "VIP", from: +S.vip_from || 0, full: "Very Important Pal" }
  ].filter(function (t) { return t.from > 0; });
  // Good Pals fee: a % added on top of the slider amount (covers payments, card fees, marketing, the page).
  // Site-wide default comes from _config.yml (pal_platform_fee); a profile can override it (Nala's pilot = 0).
  var feePct = (S.platform_fee === 0 || +S.platform_fee > 0) ? +S.platform_fee : (+P.defaultFee || 0);
  // Delivery: mailing cost (on top) and/or free local pickup
  var mailCost = +S.fee || 0;
  var canMail = mailCost > 0;
  var canPickup = !!S.pickup;
  var pickupArea = String(S.pickup_area || "").trim();
  var steps = (P.steps || []).filter(function (s) { return String(s || "").trim(); });
  var gallery = (P.gallery || []).map(function (g) {
    if (typeof g === "string") g = { image: g };
    return g && g.image ? { src: g.image, caption: g.caption || "" } : null;
  }).filter(Boolean);

  var html = "";

  /* ---------- top bar ---------- */
  html += '<a href="/" class="logo-link"><img class="logo" src="/logo.png" alt="Good Pals &amp; Co."></a>';

  html += '<div class="pal-top">';

  /* ---------- intro (no card, keeps it light) ---------- */
  html += '<section class="pal-intro">';
  html += framed("arch", P.photo, P.photoAlt || pet || P.name, "main");
  html += '<div class="intro-text">';
  if (P.note) html += '<p class="note">' + esc(P.note) + "</p>";
  var big = pet || P.name;
  html += '<h1><span class="nowrap"><span class="swash">' + esc(big) + "</span>" + SPARKS + "</span>" +
    (pet ? ' <span class="amp-human">&amp; ' + esc(P.name) + "</span>" : "") + "</h1>";
  if (P.offer) html += '<p class="offer">' + txt(P.offer) + (P.where ? ' <span class="where">' + esc(P.where) + "</span>" : "") + "</p>";
  html += '</div><div class="intro-more">' + paras(P.intro);
  var ig = String(P.instagram || "").replace(/^@/, "").trim();
  var web = String(P.website || "").trim();
  if (ig || web) {
    html += '<p class="intro-links">';
    if (ig) html += '<a href="https://www.instagram.com/' + esc(ig) + '/" target="_blank" rel="noopener">@' + esc(ig) + "</a>";
    if (web) html += '<a href="' + esc(/^https?:\/\//.test(web) ? web : "https://" + web) + '" target="_blank" rel="noopener">Website</a>';
    html += "</p>";
  }
  html += "</div></section>";

  /* ---------- order card ---------- */
  if (start) {
    // money-raised box (progress.raised + progress.bills in the CMS): a green sticker on top of the order card.
    // Hidden until "raised" has a number above 0.
    var PR = P.progress || {};
    var raised = parseFloat(PR.raised), bills = parseFloat(PR.bills);
    html += '<div class="order-col">';
    if (raised > 0) {
      var fmtMoney = function (n) { return "$" + Math.round(n).toLocaleString("en-CA"); };
      html += '<div class="raised-box"><p class="raised-amt"><b>' + fmtMoney(raised) + "</b> raised for " + esc(pet || P.name) + " so far</p>" +
        (bills > 0 ? '<p class="raised-of">of ' + fmtMoney(bills) + " in vet bills" + (String(PR.updated || "").trim() ? " \u00b7 updated " + esc(PR.updated) : "") + "</p>" : "") +
        "</div>";
    }
    html += '<section class="card order" id="order">';
    html += "<h2>" + esc(S.title || (pet ? "Order for " + pet : "Order")) + "</h2>";
    // what the buyer gets, as a small line under the heading (the slider already shows the starting price)
    if (String(S.you_get || "").trim()) html += '<p class="starts">' + txt(S.you_get) + "</p>";
    html += '<div class="amount-row"><span class="amount" id="amt">' + money(start) + '</span><span class="tier" id="tier"></span></div>';
    html += '<input type="range" id="slider" min="' + start + '" max="' + max + '" step="' + step + '" value="' + start + '" aria-label="Your amount in dollars">';
    html += '<div class="ends" aria-hidden="true"><span>' + money(start) + "</span><span>" + money(max) + "</span></div>";
    html += '<div class="covers" id="covers" aria-live="polite"></div>';
    if (canMail && canPickup) {
      html += '<fieldset class="delivery"><legend>How do you want it?</legend>' +
        '<label><input type="radio" name="delivery" value="mail" checked><span>Mail it <em>+' + money2(mailCost) + "</em></span></label>" +
        '<label><input type="radio" name="delivery" value="pickup"><span>Pick it up <em>free' + (pickupArea ? " · " + esc(pickupArea) : "") + "</em></span></label>" +
        "</fieldset>";
    }
    // optional gift switch (slider.gift: true). Adds &gift=yes to the order link and shows a short note.
    if (S.gift) {
      html += '<label class="gift"><input type="checkbox" id="giftBox"><span>\uD83C\uDF81 It\u2019s a gift</span></label>';
      html += '<p class="gift-note" id="giftNote" hidden>' + txt(S.gift_note || "We\u2019ll email you a printable gift note to give on the day.") + "</p>";
    }
    html += '<div class="breakdown" id="total" aria-live="polite"></div>';
    if (S.order_link) html += '<a class="order-btn" id="orderBtn" href="#">' + esc(S.button || "Order now") + "</a>";
    else html += '<span class="order-btn soon" aria-disabled="true">Orders open soon</span><p class="soon-note"><a href="/">Get updates</a> to hear the moment they open.</p>';
    if (steps.length) {
      html += '<ol class="steps">' + steps.map(function (s) { return "<li>" + txt(s) + "</li>"; }).join("") + "</ol>";
    }
    html += "</section>";
    html += "</div>"; // .order-col
  }
  html += "</div>"; // .pal-top

  /* ---------- their work (hidden when empty) ---------- */
  if (gallery.length) {
    html += '<section class="pal-work"><h2>' + esc(P.galleryTitle || "Past work") + "</h2>";
    html += '<div class="work-strip" tabindex="0" aria-label="Past work, scroll sideways">';
    gallery.forEach(function (g, i) {
      html += '<button type="button" class="w-item" data-i="' + i + '" aria-label="View larger: ' + esc(g.caption || "work by " + P.name) + '">' +
        framed("rect", g.src, g.caption ? g.caption + ", by " + P.name : "Work by " + P.name) +
        (g.caption ? '<span class="w-cap">' + esc(g.caption) + "</span>" : "") + "</button>";
    });
    html += "</div></section>";
  }

  /* ---------- the story, in tabs ---------- */
  var about = P.about || {}, ps = P.petStory || {}, cause = P.cause || {}, why = P.why || {};
  var tabs = [];
  if (filled(ps)) {
    var pp = (ps.photos || []).slice(0, 3).map(function (s) { return framed("oval", s, pet ? "Photo of " + pet : "", "small"); }).join("");
    tabs.push({ id: "pet", label: ps.title || (pet ? "Meet " + pet : "Their pet"), body: paras(ps.text) + (pp ? '<div class="pet-row">' + pp + "</div>" : "") });
  }
  if (filled(about)) tabs.push({ id: "about", label: about.title || "About " + P.name, body: paras(about.text) });
  if (filled(cause)) tabs.push({ id: "cause", label: cause.title || "What it's for", body: paras(cause.text) });
  if (filled(why)) tabs.push({ id: "why", label: why.title || "Why I do this",
    body: '<blockquote>' + paras(why.text) + "</blockquote>" + (why.signoff ? '<p class="signoff"><span>' + esc(why.signoff) + "</span></p>" : "") });
  if (tabs.length) {
    html += '<section class="card story"><div class="tabs" role="tablist">';
    tabs.forEach(function (t, i) {
      html += '<button type="button" role="tab" id="tab-' + t.id + '" aria-controls="panel-' + t.id + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ">" + esc(t.label) + "</button>";
    });
    html += "</div>";
    tabs.forEach(function (t, i) {
      html += '<div class="panel" role="tabpanel" id="panel-' + t.id + '" aria-labelledby="tab-' + t.id + '"' + (i ? " hidden" : "") + ">" + t.body + "</div>";
    });
    html += "</section>";
  }

  html += '<p class="page-links"><a href="/pals/">Meet the pals</a> · <a href="/about.html">About us</a> · <a href="/faq.html">FAQ</a> · <a href="https://www.instagram.com/goodpals.ca/" target="_blank" rel="noopener">@goodpals.ca</a></p>';
  html += '<p class="small-print">Good Pals isn\'t a registered charity, so we can\'t issue tax receipts.</p>';

  root.innerHTML = html;

  /* ---------- slider ---------- */
  var slider = document.getElementById("slider");
  if (slider) {
    var amtEl = document.getElementById("amt"), tierEl = document.getElementById("tier");
    var coversEl = document.getElementById("covers"), totalEl = document.getElementById("total");
    var btn = document.getElementById("orderBtn");
    var update = function () {
      var v = +slider.value;
      slider.style.setProperty("--pct", ((v - start) / (max - start) * 100) + "%");
      amtEl.textContent = money(v);
      slider.setAttribute("aria-valuetext", money(v));

      var t = null;
      tiers.forEach(function (x) { if (v >= x.from) t = x; });
      tierEl.innerHTML = t ? esc(t.name) + (t.full ? "<small>" + esc(t.full) + "</small>" : "") : "";
      tierEl.className = "tier" + (t ? " t" + tiers.indexOf(t) : "");

      // What the WHOLE amount covers for the pet (what the buyer gets sits under the heading).
      var reached = levels.filter(function (l) { return v >= l.at && String(l.covers || "").trim(); });
      var next = null;
      for (var i = 0; i < levels.length; i++) if (levels[i].at > v) { next = levels[i]; break; }
      var lower = function (x) { x = String(x); return x.trim().indexOf("\u270F\uFE0F") === 0 ? x : x.charAt(0).toLowerCase() + x.slice(1); };
      var who = pet ? " to " + pet : "";
      var c = "";
      if (reached.length) {
        var cur = reached[reached.length - 1];
        c += '<p class="c-now"><span class="chk">\u2713</span><span>Your ' + money(v) + esc(who) + " covers " + txt(lower(cur.covers)) + "</span></p>";
      }
      if (next && String(next.covers || "").trim()) c += '<p class="c-next"><b>At ' + money(next.at) + "</b>, it would cover " + txt(lower(next.covers)) + "</p>";
      if (String(S.covers_note || "").trim()) c += '<p class="c-plus">' + txt(S.covers_note) + "</p>";
      coversEl.innerHTML = c;

      var giftBox = document.getElementById("giftBox"), isGift = !!(giftBox && giftBox.checked);
      var giftNote = document.getElementById("giftNote");
      if (giftNote) giftNote.hidden = !isGift;
      var picked = document.querySelector('input[name="delivery"]:checked');
      var delivery = canMail && canPickup ? (picked ? picked.value : "mail") : (canMail ? "mail" : (canPickup ? "pickup" : "none"));
      var gpFee = Math.round(v * feePct) / 100;
      var ship = delivery === "mail" ? mailCost : 0;
      var total = v + gpFee + ship;
      var rows = '<div class="b-row main"><span>' + (S.goes_to ? txt(S.goes_to) : "Your amount") + "</span><span>" + money2(v) + "</span></div>";
      if (feePct > 0) rows += '<div class="b-row"><span>Good Pals fee (' + feePct + '%) <em>payments, card fees &amp; this page</em></span><span>' + money2(gpFee) + "</span></div>";
      if (delivery === "mail") rows += '<div class="b-row"><span>Mailing' + (S.fee_note ? " <em>" + esc(S.fee_note) + "</em>" : "") + "</span><span>" + money2(ship) + "</span></div>";
      if (delivery === "pickup") rows += '<div class="b-row"><span>Pickup' + (pickupArea ? " <em>" + esc(pickupArea) + "</em>" : "") + "</span><span>free</span></div>";
      if (total !== v || canMail || canPickup) rows += '<div class="b-row sum"><span>Total</span><span>' + money2(total) + "</span></div>";
      totalEl.innerHTML = rows;

      if (btn) btn.href = S.order_link + (S.order_link.indexOf("?") > -1 ? "&" : "?") + "amount=" + v + "&delivery=" + delivery +
        "&total=" + total.toFixed(2) + "&pal=" + encodeURIComponent(P.slug || P.name) + (isGift ? "&gift=yes" : "");
    };
    slider.addEventListener("input", update);
    [].forEach.call(document.querySelectorAll('input[name="delivery"]'), function (r) { r.addEventListener("change", update); });
    if (document.getElementById("giftBox")) document.getElementById("giftBox").addEventListener("change", update);
    update();
  }

  /* ---------- tabs ---------- */
  var tabBtns = [].slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  function pick(b, focus) {
    tabBtns.forEach(function (x) {
      var on = x === b;
      x.setAttribute("aria-selected", on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) b.focus();
  }
  tabBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { pick(b); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") pick(tabBtns[(i + 1) % tabBtns.length], true);
      if (e.key === "ArrowLeft") pick(tabBtns[(i - 1 + tabBtns.length) % tabBtns.length], true);
    });
  });

  /* ---------- gallery lightbox ---------- */
  if (gallery.length) {
    var box = document.createElement("dialog");
    box.className = "lightbox";
    box.innerHTML = '<button type="button" class="lb-close" aria-label="Close">×</button>' +
      '<button type="button" class="lb-nav prev" aria-label="Previous">‹</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lb-nav next" aria-label="Next">›</button>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector("figcaption"), idx = 0;
    var show = function (i) {
      idx = (i + gallery.length) % gallery.length;
      img.src = gallery[idx].src;
      img.alt = gallery[idx].caption || "Work by " + P.name;
      cap.textContent = gallery[idx].caption || "";
    };
    [].forEach.call(document.querySelectorAll(".w-item"), function (b) {
      b.addEventListener("click", function () { show(+b.getAttribute("data-i")); box.showModal(); });
    });
    box.querySelector(".lb-close").onclick = function () { box.close(); };
    box.querySelector(".prev").onclick = function () { show(idx - 1); };
    box.querySelector(".next").onclick = function () { show(idx + 1); };
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    if (gallery.length < 2) [].forEach.call(box.querySelectorAll(".lb-nav"), function (n) { n.hidden = true; });
  }
})();
