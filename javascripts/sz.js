/* Sinister Zombies Wiki: JEI-style ingredient cycling + filter boxes.
   Works with Material's instant navigation (document$) and without it. */
(function () {
  "use strict";

  // Cycle tag ingredients (e.g. "any planks") once per second, like JEI.
  var tick = 0;
  setInterval(function () {
    tick++;
    var cycles = document.querySelectorAll(".mc-cycle");
    for (var i = 0; i < cycles.length; i++) {
      var imgs = cycles[i].children;
      if (imgs.length < 2) continue;
      var n = tick % imgs.length;
      for (var j = 0; j < imgs.length; j++) {
        imgs[j].classList.toggle("on", j === n);
        imgs[j].classList.toggle("off", j !== n);
      }
    }
  }, 1100);

  function bindFilters() {
    var inputs = document.querySelectorAll(".mc-filter-input");
    for (var i = 0; i < inputs.length; i++) {
      var input = inputs[i];
      if (input.dataset.bound) continue;
      input.dataset.bound = "1";
      input.addEventListener("input", function (ev) {
        var q = ev.target.value.trim().toLowerCase();
        var wrap = ev.target.closest(".mc-recipes-wrap");
        if (!wrap) return;
        var cards = wrap.querySelectorAll("[data-search]");
        for (var k = 0; k < cards.length; k++) {
          var hit = !q || cards[k].getAttribute("data-search").indexOf(q) !== -1;
          cards[k].classList.toggle("mc-hidden", !hit);
        }
      });
    }
  }

  // Sinister Armory gallery: a card opens its set's stats and recipes in a dialog.
  function bindSets() {
    var cards = document.querySelectorAll(".sa-card");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.dataset.bound) continue;
      card.dataset.bound = "1";
      card.addEventListener("click", function (ev) {
        var sid = ev.currentTarget.getAttribute("data-sa-set");
        var block = document.querySelector('[data-sa-block="' + sid + '"]');
        var dlg = document.querySelector(".sa-dialog");
        if (!block || !dlg || typeof dlg.showModal !== "function") {
          if (block) { block.closest("details").open = true; block.scrollIntoView(); }
          return;
        }
        var body = dlg.querySelector(".sa-dialog-body");
        body.innerHTML = block.innerHTML;
        var withIds = body.querySelectorAll("[id]");
        for (var k = 0; k < withIds.length; k++) withIds[k].removeAttribute("id");
        dlg.showModal();
      });
    }
    var dlg = document.querySelector(".sa-dialog");
    if (dlg && !dlg.dataset.bound) {
      dlg.dataset.bound = "1";
      dlg.querySelector(".sa-close").addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
    }
    // A link to #set-<id> opens that set straight away.
    var m = /^#set-(\w+)$/.exec(location.hash);
    if (m) {
      var target = document.querySelector('.sa-card[data-sa-set="' + m[1] + '"]');
      if (target) { target.scrollIntoView({ block: "center" }); target.click(); }
    }
  }

  // Resource-pack skin gallery: cycles through the renders; buttons and thumbnails pick one.
  function bindSkins() {
    var cs = document.querySelectorAll(".skin-cycler");
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i];
      if (c.dataset.bound) continue;
      c.dataset.bound = "1";
      (function (c) {
        var imgs = c.querySelectorAll(".skin-stage img");
        var thumbs = c.querySelectorAll(".skin-thumbs button");
        var label = c.querySelector(".skin-label");
        var playBtn = c.querySelector('[data-skin="play"]');
        var n = 0, playing = true;
        function show(k) {
          n = (k + imgs.length) % imgs.length;
          for (var j = 0; j < imgs.length; j++) imgs[j].classList.toggle("on", j === n);
          for (var j2 = 0; j2 < thumbs.length; j2++) thumbs[j2].classList.toggle("on", j2 === n);
          label.textContent = imgs[n].getAttribute("data-label");
        }
        var timer = setInterval(function () { if (playing && document.body.contains(c)) show(n + 1); else if (!document.body.contains(c)) clearInterval(timer); }, 2200);
        c.querySelector('[data-skin="prev"]').addEventListener("click", function () { playing = false; playBtn.textContent = "Play"; show(n - 1); });
        c.querySelector('[data-skin="next"]').addEventListener("click", function () { playing = false; playBtn.textContent = "Play"; show(n + 1); });
        playBtn.addEventListener("click", function () { playing = !playing; playBtn.textContent = playing ? "Pause" : "Play"; });
        for (var t = 0; t < thumbs.length; t++) {
          thumbs[t].addEventListener("click", (function (t) { return function () { playing = false; playBtn.textContent = "Play"; show(t); }; })(t));
        }
        show(0);
      })(c);
    }
  }

  // Mob pictures that cycle through resource-pack skins (data-cycle="url,url,..."). Each starts at a random
  // skin so cards side by side don't change in step, and only images on screen advance.
  var cycleTimer = null;
  function bindCycles() {
    var imgs = document.querySelectorAll("img[data-cycle]");
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (im._cyc) continue;
      im._cyc = { list: im.dataset.cycle.split(","), n: 0 };
      im._cyc.n = Math.floor(Math.random() * im._cyc.list.length);
      im.src = im._cyc.list[im._cyc.n];
      new Image().src = im._cyc.list[(im._cyc.n + 1) % im._cyc.list.length];
    }
    if (cycleTimer) return;
    cycleTimer = setInterval(function () {
      var all = document.querySelectorAll("img[data-cycle]");
      for (var j = 0; j < all.length; j++) {
        var im = all[j], c = im._cyc;
        if (!c) continue;
        var r = im.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) continue;
        c.n = (c.n + 1) % c.list.length;
        im.src = c.list[c.n];
        new Image().src = c.list[(c.n + 1) % c.list.length];
      }
    }, 1500);
  }

  // Live server status on the home page. GitHub Pages can't talk to a Minecraft server itself, so this asks a
  // public status API (mcstatus.io, falling back to mcsrvstat.us), both of which cache results for a minute or more.
  var statusTimer = null;
  function bindStatus() {
    var el = document.querySelector(".sz-status[data-host]");
    if (!el) { if (statusTimer) { clearInterval(statusTimer); statusTimer = null; } return; }
    var host = el.dataset.host;
    function set(state, text, players) {
      var cur = document.querySelector(".sz-status[data-host]");
      if (!cur) return;
      cur.classList.remove("is-online", "is-offline", "is-unknown");
      cur.classList.add(state);
      cur.querySelector(".sz-online").textContent = text;
      cur.removeAttribute("title");
      var pop = cur.querySelector(".sz-players");
      if (!players) { if (pop) pop.remove(); cur.removeAttribute("tabindex"); cur.classList.remove("has-players", "show-players"); return; }
      if (!pop) {
        pop = document.createElement("div");
        pop.className = "sz-players";
        pop.setAttribute("role", "tooltip");
        cur.appendChild(pop);
      }
      cur.classList.add("has-players");
      cur.tabIndex = 0;
      if (!cur.dataset.popBound) {
        cur.dataset.popBound = "1";
        // phones have no hover: a tap opens and closes the list
        cur.addEventListener("click", function (e) { e.stopPropagation(); cur.classList.toggle("show-players"); });
        document.addEventListener("click", function () { var c = document.querySelector(".sz-status.show-players"); if (c) c.classList.remove("show-players"); });
      }
      pop.innerHTML = "";
      var h = document.createElement("div");
      h.className = "sz-players-head";
      h.textContent = "Online now";
      pop.appendChild(h);
      players.names.forEach(function (n) {
        var row = document.createElement("div");
        row.className = "sz-player";
        var img = document.createElement("img");
        img.src = "https://mc-heads.net/avatar/" + encodeURIComponent(n) + "/16";
        img.alt = "";
        img.loading = "lazy";
        img.onerror = function () { this.style.visibility = "hidden"; };
        var span = document.createElement("span");
        span.textContent = n;
        row.appendChild(img);
        row.appendChild(span);
        pop.appendChild(row);
      });
      // players who turned off "Allow Server Listings", and anyone past the server's 12-name sample
      var extra = players.total - players.names.length;
      if (extra > 0 || !players.names.length) {
        var more = document.createElement("div");
        more.className = "sz-players-more";
        more.textContent = players.names.length ? "+ " + extra + " more" : extra + (extra === 1 ? " player" : " players") + " (names hidden)";
        pop.appendChild(more);
      }
    }
    function show(online, n, max, names) {
      if (!online) return set("is-offline", "offline");
      var t = n + (max ? " / " + max : "") + (n === 1 ? " player" : " players") + " online";
      var real = (names || []).filter(function (x) { return x && !/^anonymous player$/i.test(x); });
      set("is-online", t, n > 0 ? { names: real, total: Math.max(n, real.length) } : null);
    }
    function getJSON(url) {
      return fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    }
    function check() {
      getJSON("https://api.mcstatus.io/v2/status/java/" + encodeURIComponent(host))
        .then(function (d) {
          var p = d.players || {};
          show(d.online, p.online || 0, p.max, (p.list || []).map(function (x) { return x.name_clean || x.name_raw; }));
        })
        .catch(function () {
          return getJSON("https://api.mcsrvstat.us/3/" + encodeURIComponent(host)).then(function (d) {
            var p = d.players || {};
            show(d.online, p.online || 0, p.max, (p.list || []).map(function (x) { return x.name; }));
          });
        })
        .catch(function () { set("is-unknown", "status unavailable"); });
    }
    check();
    if (!statusTimer) statusTimer = setInterval(check, 60000);
  }

  // Tissou's Zombie Pack browser: one <img> per mob, src swapped on demand, neighbors preloaded.
  function bindZombieSkins() {
    var gs = document.querySelectorAll(".zskins");
    for (var i = 0; i < gs.length; i++) {
      var g = gs[i];
      if (g.dataset.bound) continue;
      g.dataset.bound = "1";
      (function (g) {
        var tabs = g.querySelectorAll(".zs-tabs button");
        var panes = g.querySelectorAll(".zs-pane");
        var timer = null;
        function stop() { if (timer) { clearInterval(timer); timer = null; } var b = g.querySelectorAll('[data-z="play"]'); for (var k = 0; k < b.length; k++) b[k].textContent = "Play"; }
        for (var p = 0; p < panes.length; p++) (function (pane) {
          var keys = pane.dataset.keys.split(","), base = pane.dataset.base, title = pane.dataset.title;
          var img = pane.querySelector(".zs-stage img"), label = pane.querySelector(".zs-label");
          var range = pane.querySelector('input[type="range"]'), playBtn = pane.querySelector('[data-z="play"]');
          var n = 0;
          function src(k) { return base + keys[(k + keys.length) % keys.length] + ".webp"; }
          function show(k) {
            n = (k + keys.length) % keys.length;
            img.src = src(n);
            var key = keys[n];
            img.alt = title + (key === "main" ? " with the pack's main skin" : " with alternate skin " + key);
            label.textContent = (key === "main" ? "Main skin" : title + " " + key) + " \u00b7 " + (n + 1).toLocaleString() + " of " + keys.length.toLocaleString();
            range.value = n;
            new Image().src = src(n + 1);
          }
          pane._show = function () { show(n); };
          pane.querySelector('[data-z="prev"]').addEventListener("click", function () { stop(); show(n - 1); });
          pane.querySelector('[data-z="next"]').addEventListener("click", function () { stop(); show(n + 1); });
          pane.querySelector('[data-z="rand"]').addEventListener("click", function () { stop(); show(Math.floor(Math.random() * keys.length)); });
          range.addEventListener("input", function () { stop(); show(parseInt(range.value, 10)); });
          playBtn.addEventListener("click", function () {
            if (timer) { stop(); return; }
            playBtn.textContent = "Pause";
            timer = setInterval(function () { if (!document.body.contains(g)) return stop(); show(n + 1); }, 1400);
          });
          show(0);
        })(panes[p]);
        for (var t = 0; t < tabs.length; t++) tabs[t].addEventListener("click", function () {
          stop();
          var mob = this.dataset.zmob;
          for (var a = 0; a < tabs.length; a++) tabs[a].classList.toggle("on", tabs[a].dataset.zmob === mob);
          for (var b = 0; b < panes.length; b++) panes[b].classList.toggle("on", panes[b].dataset.zmob === mob);
        });
      })(g);
    }
  }

  // A link to something inside a closed <details> (e.g. a recipe) opens it first.
  function openTarget() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    var d = el.closest("details");
    var changed = false;
    while (d) { if (!d.open) { d.open = true; changed = true; } d = d.parentElement && d.parentElement.closest("details"); }
    if (changed) el.scrollIntoView();
  }
  window.addEventListener("hashchange", openTarget);

  function bindAll() { bindFilters(); bindSets(); bindSkins(); bindZombieSkins(); bindCycles(); bindStatus(); openTarget(); }
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(bindAll);
  } else {
    document.addEventListener("DOMContentLoaded", bindAll);
  }
})();
