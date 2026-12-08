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

  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(bindFilters);
  } else {
    document.addEventListener("DOMContentLoaded", bindFilters);
  }
})();
