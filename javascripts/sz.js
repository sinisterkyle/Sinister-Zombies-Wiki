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
        // Briar Rose retains the original chaos_jester registry ID.
        if (["sakura_sentinel", "spring_wisp", "chaos_jester", "cotton_candy", "prismatic", "stormcaller"].includes(sid)) {
          var credit = document.createElement("small");
          credit.className = "sa-design-credit";
          credit.textContent = "Design inspiration by Cassandra.";
          body.appendChild(credit);
        }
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

  var cycleTimer;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  async function rotateCard(img, cycle) {
    cycle.n = (cycle.n + 1) % cycle.list.length;
    var next = new Image();
    next.src = cycle.list[cycle.n];
    try { await next.decode(); } catch { return; }
    if (!img.isConnected || document.hidden || reducedMotion.matches ||
        document.documentElement.classList.contains("breach-effects-off")) return;
    var old = img.cloneNode(false);
    old.removeAttribute("data-cycle");
    old.classList.add("outgoing");
    img.after(old);
    img.src = next.src;
    img.animate([{opacity:0},{opacity:1}], 500);
    old.animate([{opacity:1},{opacity:0}], 500).onfinish = function () { old.remove(); };
  }

  function bindCycles() {
    clearInterval(cycleTimer);
    var now = performance.now();
    var cards = Array.from(document.querySelectorAll("img[data-cycle]"));
    var featured = 0;
    cards.forEach(function (img) {
      var list = img.dataset.cycle.split(",");
      var home = !!img.closest(".sz-home");
      var mod = !!img.closest(".sz-featured");
      var period = mod ? 16000 : img.closest('[href="world-loot/"]') ? 4100 :
        img.closest('[href="marbleds-arsenal/sinister-armory/"]') ? 6200 : 1500;
      var delay = mod ? 3400 + featured++ * 1900 : period;
      var n = home ? Math.max(0,list.indexOf(img.getAttribute("src"))) : Math.floor(Math.random()*list.length);
      if (img.hasAttribute("data-loot")) {
        n = Math.floor(Math.random() * list.length);
        img.src = list[n];
      }
      img._cyc = {list,n,home,period,due:now+delay};
      if (!home) img.src = list[n];
    });
    if (!cards.length) return;
    var last = 0;
    cycleTimer = setInterval(function () {
      if (document.hidden) return;
      var time = performance.now();
      var candidate;
      cards.forEach(function (img) {
        var c = img._cyc;
        if (time < c.due || !img.isConnected) return;
        var rect = img.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > innerHeight) {
          c.due = time + c.period * (.25 + Math.random() * .7);
          return;
        }
        if (!c.home) {
          img.src = c.list[++c.n % c.list.length];
          c.due = time + c.period;
        } else if (!candidate || c.due < candidate._cyc.due) candidate = img;
      });
      if (!candidate || time-last < 550 || reducedMotion.matches ||
          document.documentElement.classList.contains("breach-effects-off")) return;
      last = time;
      var cycle = candidate._cyc;
      cycle.due = time + cycle.period + Math.random()*350;
      rotateCard(candidate,cycle);
    }, 150);
  }

  // Live server status on the home page. GitHub Pages can't talk to a Minecraft server itself, so this asks a
  // public status API (mcstatus.io, falling back to mcsrvstat.us), both of which cache results for a minute or more.
  var statusTimer = null;
  function bindStatus() {
    var el = document.querySelector(".sz-status[data-host]");
    if (!el) { if (statusTimer) { clearInterval(statusTimer); statusTimer = null; } return; }
    var host = el.dataset.host;
    if (el.dataset.rosterBound) return;
    el.dataset.rosterBound = '1';
    var showHats = true;
    try { showHats = localStorage.getItem('sz.showHelmets') !== 'off'; } catch (_) {}
    var feed = el.dataset.helmetUrl;
    var demo = ['localhost','127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).has('helmet-demo');
    var overlays = new Map(), helmets = {}, pending = false;
    function paint(row) {
      var face = row.querySelector('.sz-face');
      if (!face) return;
      var ctx = face.getContext('2d');
      var id = helmets[row.dataset.profile];
      ctx.clearRect(0,0,32,32);
      ctx.drawImage(row.plain,0,0);
      row.removeAttribute('title');
      if (!showHats) return;
      if (typeof id !== 'string' || !/^(minecraft|sinisterarmory|marbledsarsenal|bankaimc):[a-z0-9_]+$/.test(id)) return;
      if (!overlays.has(id)) {
        var img = new Image();
        overlays.set(id,img);
        img.onload = repaint;
        img.src = new URL('helmets/'+id.replace(':','--')+'.png',document.querySelector('.sz-logo').src);
      }
      var layer = overlays.get(id);
      if (!layer.naturalWidth) return;
      ctx.clearRect(0,0,32,32);
      if (id === 'bankaimc:urahara_hat') ctx.drawImage(row.plain,6,8,20,20);
      else ctx.drawImage(row.plain,3,3,26,26);
      ctx.drawImage(layer,0,0);
      row.title = id.split(':')[1].replace(/_/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase();});
    }
    function repaint() { el.querySelectorAll('.sz-player').forEach(paint); }
    async function pollHelmets() {
      if (!el.isConnected) {
        clearInterval(poll);
        document.removeEventListener('visibilitychange',pollHelmets);
        return;
      }
      if (demo || !feed || pending || document.hidden || !el.querySelector('.sz-player')) return;
      pending=true;
      try {
        var response = await fetch(feed,{cache:'no-store',signal:AbortSignal.timeout(5000)});
        if (!response.ok) throw new Error();
        var data=await response.json();
        helmets= Math.abs(Date.now()-data.updated)<30000 && data.players || {};
      } catch (_) { helmets={}; }
      finally { pending=false; repaint(); }
    }
    var poll=setInterval(pollHelmets,10000);
    document.addEventListener('visibilitychange',pollHelmets);
    var profiles = new Map();
    function validUUID(id) {
      return /^[a-f0-9]{32}$/i.test(id) && !/^0+$/.test(id);
    }
    // Forge may supply visible names with blank UUIDs.
    function resolveProfile(name) {
      if (!validUUID(name) && !/^[a-z0-9_]{1,16}$/i.test(name)) return Promise.reject();
      if (!profiles.has(name)) {
        var request = getJSON("https://playerdb.co/api/player/minecraft/" + name)
          .then(function (result) {
            var id = result.data.player.id.replace(/-/g, "");
            if (!validUUID(id)) throw new Error("Missing UUID");
            var player = result.data.player;
            var property = (player.properties || []).find(function (p) { return p.name === "textures"; });
            var url = property ? JSON.parse(atob(property.value)).textures.SKIN.url : player.skin_texture;
            var hash = /\/texture\/([a-f0-9]{32,64})$/i.exec(url);
            if (!hash) throw new Error("Missing skin");
            return {id: id, skin: "https://textures.minecraft.net/texture/" + hash[1]};
          }).catch(function (error) {
            profiles.delete(name);
            throw error;
          });
        profiles.set(name, request);
      }
      return profiles.get(name);
    }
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
        pop.setAttribute("role", "group"); pop.setAttribute("aria-label","Online players");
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
      h.textContent = demo ? "Sample helmets" : "Online now";
      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'sz-hat-toggle';
      toggle.setAttribute('aria-label','Show equipped helmets');
      var hat = document.createElement('img');
      hat.src = new URL('icons/bankaimc/urahara_hat.png', document.querySelector('.sz-logo').src);
      hat.alt = '';
      toggle.appendChild(hat);
      function updateToggle() {
        toggle.setAttribute('aria-pressed',String(showHats));
        toggle.title = showHats ? 'Hide equipped helmets' : 'Show equipped helmets';
      }
      updateToggle();
      toggle.onclick = function (event) {
        event.stopPropagation();
        showHats = !showHats;
        try { localStorage.setItem('sz.showHelmets',showHats ? 'on' : 'off'); } catch (_) {}
        updateToggle();
        repaint();
      };
      h.appendChild(toggle);
      pop.appendChild(h);
      players.entries.forEach(function (player) {
        var row = document.createElement("div");
        row.className = "sz-player";
        var img = document.createElement("img");
        img.width = img.height = 32;
        img.alt = "";

        var uuid = (player.uuid || "").replace(/-/g, "");
        // Composite the face and hat directly from the Minecraft skin atlas.
        var key = validUUID(uuid) ? uuid : player.name;
        function fallback() {
          img.onerror = function () { img.remove(); };
          img.src = "https://minotar.net/helm/" + encodeURIComponent(key) + "/32";
        }
        resolveProfile(key).then(function (profile) {
          key = profile.id;
          var skin = new Image();
          skin.onerror = fallback;
          skin.onload = function () {
            if (skin.naturalWidth !== 64) return fallback();
            var face = document.createElement("canvas");
            face.width = face.height = 32;
            face.className = "sz-face";
            face.setAttribute("aria-hidden", "true");
            var ctx = face.getContext("2d");
            if (!ctx) return fallback();
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(skin, 8, 8, 8, 8, 0, 0, 32, 32);
            ctx.drawImage(skin, 40, 8, 8, 8, 0, 0, 32, 32);
            img.replaceWith(face);
            row.plain = document.createElement('canvas');
            row.plain.width = row.plain.height = 32;
            row.plain.getContext('2d').drawImage(face,0,0);
            row.dataset.profile = profile.id;
            paint(row);
          };
          skin.src = profile.skin;
        }).catch(fallback);
        var span = document.createElement("span");
        span.textContent = player.name;
        row.appendChild(img);
        row.appendChild(span);
        pop.appendChild(row);
      });
      if (!demo) pollHelmets();
      // players who turned off "Allow Server Listings", and anyone past the server's 12-name sample
      var extra = players.total - players.entries.length;
      if (extra > 0 || !players.entries.length) {
        var more = document.createElement("div");
        more.className = "sz-players-more";
        more.textContent = players.entries.length ? "+ " + extra + " more" : extra + (extra === 1 ? " player" : " players") + " (names hidden)";
        pop.appendChild(more);
      }
    }
    function show(online, n, max, list) {
      if (!online) return set("is-offline", "offline");
      var t = n + (max ? " / " + max : "") + (n === 1 ? " player" : " players") + " online";
      var real = (list || []).map(function (x) {
        return { name: x.name_clean || x.name_raw || x.name, uuid: x.uuid || x.id };
      }).filter(function (x) { return x.name && !/^anonymous player$/i.test(x.name); });
      set("is-online", t, n > 0 ? { entries: real, total: Math.max(n, real.length) } : null);
    }
    function getJSON(url) {
      return fetch(url, { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    }
    function check() {
      if (demo) {
        helmets = {sample1:'sinisterarmory:blood_hunter_helmet',sample2:'minecraft:diamond_helmet',sample3:'marbledsarsenal:combat_helmet',sample4:'bankaimc:urahara_hat'};
        set('is-online','Helmet preview',{names:[],entries:[],total:0});
        var pop=el.querySelector('.sz-players');
        pop.querySelector('.sz-players-more')?.remove();

        ['Blood Hunter','Diamond','Combat','Urahara Hat','No helmet'].forEach(function(name,i){
          var row=document.createElement('div');
          row.className='sz-player'; row.dataset.profile='sample'+(i+1);
          var face=document.createElement('canvas');
          face.className='sz-face'; face.width=face.height=32;
          var label=document.createElement('span'); label.textContent=name;
          row.append(face,label); pop.appendChild(row);
          row.plain=document.createElement('canvas');
          row.plain.width=row.plain.height=32;
          var c=row.plain.getContext('2d');
          c.fillStyle='#30333c';c.fillRect(0,0,32,32);
          c.fillStyle='#962233';c.fillRect(0,4,32,4);
          c.fillStyle='#fff';c.fillRect(4,12,8,4);c.fillRect(20,12,8,4);
          c.fillStyle='#16171a';c.fillRect(8,24,16,4);
          paint(row);
        });
        return;
      }
      getJSON("https://api.mcstatus.io/v2/status/java/" + encodeURIComponent(host))
        .then(function (d) {
          var p = d.players || {};
          show(d.online, p.online || 0, p.max, p.list);
        })
        .catch(function () {
          return getJSON("https://api.mcsrvstat.us/3/" + encodeURIComponent(host)).then(function (d) {
            var p = d.players || {};
            show(d.online, p.online || 0, p.max, p.list);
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
        var shuffle = !!g.closest(".horde-viewer");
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
            var remaining = [];
            timer = setInterval(function () {
              if (!g.isConnected) return stop();
              if (document.hidden) return;
              if (!shuffle) return show(n + 1);
              if (!remaining.length) {
                remaining = keys.map(function (_, i) { return i; }).filter(function (i) { return i !== n; });
              }
              show(remaining.splice(Math.floor(Math.random() * remaining.length), 1)[0]);
            }, shuffle ? 2400 : 1400);
          });
          show(shuffle ? Math.floor(Math.random() * keys.length) : 0);
        })(panes[p]);
        for (var t = 0; t < tabs.length; t++) tabs[t].addEventListener("click", function () {
          var resume = shuffle && timer;
          stop();
          var mob = this.dataset.zmob;
          for (var a = 0; a < tabs.length; a++) tabs[a].classList.toggle("on", tabs[a].dataset.zmob === mob);
          for (var b = 0; b < panes.length; b++) panes[b].classList.toggle("on", panes[b].dataset.zmob === mob);
          if (resume) g.querySelector('.zs-pane.on [data-z="play"]').click();
        });
        if (shuffle && !matchMedia("(prefers-reduced-motion: reduce)").matches && !document.documentElement.classList.contains("breach-effects-off")) {
          g.querySelector('.zs-pane.on [data-z="play"]').click();
        }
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


