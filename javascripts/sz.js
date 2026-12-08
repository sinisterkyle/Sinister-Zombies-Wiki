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

  function bindAll() { bindFilters(); bindSets(); bindSkins(); openTarget(); }
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(bindAll);
  } else {
    document.addEventListener("DOMContentLoaded", bindAll);
  }
})();
