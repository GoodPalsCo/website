/* Good Pals & Co. — maker shops and the Shop page.
   Filters the item grid, and on a maker's page opens the order panel for one item.
   All item details come from the cards (data-… attributes), which come from Pages CMS. */
(function () {
  var main = document.querySelector("main.mk");
  if (!main) return;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money2(n) { return "$" + (Math.round(n * 100) % 100 ? (Math.round(n * 100) / 100).toFixed(2) : Math.round(n)); }

  // ?preview shows makers that are still hidden from the Shop
  if (/[?&]preview\b/.test(location.search)) {
    [].forEach.call(document.querySelectorAll(".mk-item[data-unlisted]"), function (c) { c.hidden = false; });
  }

  var cards = [].slice.call(document.querySelectorAll(".mk-grid .mk-item")).filter(function (c) { return !c.hidden; });

  /* ---------- filters ---------- */
  var filterBox = document.querySelector(".mk-filters"), countEl = document.querySelector(".mk-count");
  var emptyEl = document.querySelector(".mk-empty");
  if (!cards.length) {
    if (emptyEl) emptyEl.hidden = false;
    if (filterBox) filterBox.hidden = true;
  }
  var pets = [], kinds = [], order = ["Art", "Handmade", "Services", "Other"];
  cards.forEach(function (c) {
    var p = c.dataset.pet, k = c.dataset.kind;
    if (p && pets.indexOf(p) < 0) pets.push(p);
    if (k && kinds.indexOf(k) < 0) kinds.push(k);
  });
  kinds.sort(function (a, b) { return (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99; });
  var filters = [{ label: "All", test: function () { return true; } }];
  if (pets.length > 1 || (pets.length === 1 && kinds.length > 1)) pets.forEach(function (p) { filters.push({ label: "For " + p, test: function (c) { return c.dataset.pet === p; } }); });
  if (kinds.length > 1) kinds.forEach(function (k) { filters.push({ label: k, test: function (c) { return c.dataset.kind === k; } }); });

  var current = 0;
  function applyFilter() {
    var n = 0;
    cards.forEach(function (c) { var on = filters[current].test(c); c.classList.toggle("is-out", !on); if (on) n++; });
    if (countEl) countEl.textContent = cards.length ? n + (n === 1 ? " item" : " items") : "";
    if (filterBox) [].forEach.call(filterBox.children, function (b, i) { b.setAttribute("aria-pressed", i === current ? "true" : "false"); });
  }
  if (filterBox && cards.length && filters.length > 1) {
    filters.forEach(function (f, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mk-chip";
      b.innerHTML = esc(f.label) + " <span>" + cards.filter(f.test).length + "</span>";
      b.addEventListener("click", function () { current = i; applyFilter(); });
      filterBox.appendChild(b);
    });
  }
  applyFilter();

  /* ---------- order panel (maker pages only) ---------- */
  var dlg = document.getElementById("mkDialog");
  if (!dlg || !dlg.showModal) return;
  var box = dlg.querySelector(".mkd");
  var feePct = +main.dataset.fee || 0;
  var orderLink = (main.dataset.order || "").trim();

  function open(card) {
    var d = card.dataset, start = Math.max(1, +d.start || 20), pet = d.pet;
    var mailCost = +d.mailCost || 0;
    var ways = [];
    if (d.mail) ways.push({ v: "mail", label: "Mail it", em: mailCost ? "+" + money2(mailCost) : "free" });
    if (d.pickup) ways.push({ v: "pickup", label: "Pick it up", em: "free" + (d.pickupArea ? " · " + d.pickupArea : "") });
    if (d.inperson) ways.push({ v: "in_person", label: "In person", em: "details by email" });
    var picks = [start, start + 10, start + 25];

    var h = '<div class="mkd-top">';
    h += '<span class="mkd-pic">' + (d.img ? '<img src="' + esc(d.img) + '" alt="' + esc(d.alt) + '">' : '<span class="mkd-nopic">photo coming soon</span>') + "</span>";
    h += '<div class="mkd-text"><h2 id="mkdTitle">' + esc(d.title) + "</h2>";
    if (pet) h += '<p class="mkd-for">for ' + esc(pet) + "</p>";
    h += '<p class="mkd-by">made by ' + esc(d.maker) + "</p>";
    if (d.desc) h += '<p class="mkd-desc">' + esc(d.desc) + "</p>";
    h += "</div></div>";

    if (d.sold) {
      h += '<p class="mkd-soldnote">This one is sold out for now.' + (d.palUrl && pet ? ' You can still support ' + esc(pet) + ' on <a href="' + esc(d.palUrl) + '">' + esc(pet) + "'s page</a>." : "") + "</p>";
      box.innerHTML = h;
      dlg.showModal();
      return;
    }

    h += '<p class="mkd-words">You choose your contribution, starting at ' + money2(start) + ". Give what you feel comfortable with, and 100% of your contribution goes directly to " + (pet ? esc(pet) + "'s" : "the pet's") + " vet care.</p>";
    h += '<div class="mkd-picks" role="group" aria-label="Your contribution">';
    picks.forEach(function (p, i) { h += '<button type="button" class="mk-chip" data-v="' + p + '" aria-pressed="' + (i === 0) + '">' + money2(p) + "</button>"; });
    h += '<label class="mkd-own"><span>Or type your own</span><span class="mkd-input">$<input type="number" inputmode="numeric" min="' + start + '" max="1000" step="1" placeholder="' + start + '"></span></label></div>';
    h += '<p class="mkd-hint" hidden>Starting at ' + money2(start) + ", up to $1,000.</p>";
    if (ways.length > 1) {
      h += '<fieldset class="mkd-ways"><legend>How do you want it?</legend>';
      ways.forEach(function (w, i) { h += '<label><input type="radio" name="mkdWay" value="' + w.v + '"' + (i === 0 ? " checked" : "") + "><span>" + esc(w.label) + " <em>" + esc(w.em) + "</em></span></label>"; });
      h += "</fieldset>";
    } else if (ways.length === 1) {
      h += '<p class="mkd-way-one">' + esc(ways[0].label) + " <em>" + esc(ways[0].em) + "</em></p>";
    }
    h += '<div class="mkd-sum"></div>';
    h += orderLink ? '<a class="order-btn mkd-btn" href="#">Order now</a>' : '<span class="order-btn soon mkd-btn">Opening soon</span>';
    var onlyInPerson = ways.length === 1 && ways[0].v === "in_person";
    h += '<p class="mkd-after">' + esc(d.maker) + (onlyInPerson ? " gets in touch by email to set it up." : " makes it and sends it your way.") + "</p>";
    box.innerHTML = h;

    var amount = start, typed = box.querySelector(".mkd-input input"), hint = box.querySelector(".mkd-hint");
    var sum = box.querySelector(".mkd-sum"), btn = box.querySelector("a.mkd-btn");
    function update() {
      var picked = box.querySelector('input[name="mkdWay"]:checked');
      var way = picked ? picked.value : (ways[0] ? ways[0].v : "none");
      var ship = way === "mail" ? mailCost : 0;
      var fee = Math.round(amount * feePct) / 100;
      var total = amount + fee + ship;
      var r = '<div class="b-row main"><span>Your contribution' + (pet ? " to " + esc(pet) : "") + "</span><span>" + money2(amount) + "</span></div>";
      if (feePct > 0) r += '<div class="b-row"><span>Good Pals fee (' + feePct + "%) <em>checkout, card fees &amp; this page</em></span><span>" + money2(fee) + "</span></div>";
      if (way === "mail") r += '<div class="b-row"><span>Mailing <em>' + esc(d.maker) + " mails it</em></span><span>" + money2(ship) + "</span></div>";
      if (way === "pickup") r += '<div class="b-row"><span>Pickup' + (d.pickupArea ? " <em>" + esc(d.pickupArea) + "</em>" : "") + "</span><span>free</span></div>";
      r += '<div class="b-row sum"><span>Total</span><span>' + money2(total) + "</span></div>";
      sum.innerHTML = r;
      if (btn) btn.href = orderLink + (orderLink.indexOf("?") > -1 ? "&" : "?") +
        "item=" + encodeURIComponent(d.title) + "&maker=" + encodeURIComponent(d.maker) + "&pal=" + encodeURIComponent(d.pal || "") +
        "&pet=" + encodeURIComponent(pet || "") + "&amount=" + amount + "&delivery=" + way + "&total=" + total.toFixed(2);
    }
    [].forEach.call(box.querySelectorAll(".mkd-picks .mk-chip"), function (b) {
      b.addEventListener("click", function () {
        amount = +b.dataset.v; typed.value = ""; typed.removeAttribute("aria-invalid"); hint.hidden = true;
        [].forEach.call(box.querySelectorAll(".mkd-picks .mk-chip"), function (o) { o.setAttribute("aria-pressed", o === b); });
        update();
      });
    });
    typed.addEventListener("input", function () {
      var v = Math.floor(+typed.value);
      var ok = typed.value !== "" && v >= start && v <= 1000;
      typed.setAttribute("aria-invalid", typed.value !== "" && !ok ? "true" : "false");
      hint.hidden = typed.value === "" || ok;
      [].forEach.call(box.querySelectorAll(".mkd-picks .mk-chip"), function (o) { o.setAttribute("aria-pressed", typed.value === "" && +o.dataset.v === amount); });
      if (ok) { amount = v; update(); }
    });
    [].forEach.call(box.querySelectorAll('input[name="mkdWay"]'), function (r) { r.addEventListener("change", update); });
    update();
    dlg.showModal();
  }

  cards.forEach(function (c) {
    c.addEventListener("click", function (e) {
      e.preventDefault();
      open(c);
      if (history.replaceState) history.replaceState(null, "", "#" + c.id);
    });
  });
  dlg.addEventListener("close", function () { if (history.replaceState) history.replaceState(null, "", location.pathname + location.search); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  // a link like /makers/mira/#item-crochet-cat-toy opens that item straight away
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target && target.classList.contains("mk-item")) open(target);
  }
})();
