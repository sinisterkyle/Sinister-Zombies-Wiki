(function () {
  "use strict";
  let frame = 0;
  let fill;
  function update() {
    frame = 0;
    if (!fill || !fill.isConnected) return;
    const page = document.scrollingElement || document.documentElement;
    const range = page.scrollHeight - page.clientHeight;
    const progress = range > 0 ? Math.min(1, Math.max(0, page.scrollTop / range)) : 0;
    const meter = document.querySelector(".hud-read");
    if (meter) {
      const percent = Math.round(progress * 100) + "%";
      if (meter.lastElementChild.textContent !== percent) {
        meter.style.setProperty("--read", percent);
        meter.lastElementChild.textContent = percent;
      }
    }
    fill.style.transform = "scaleX(" + progress + ")";
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function animateSkyline(scene) {
    const storm = document.createElement("div");
    storm.className = "sz-storm";
    storm.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" fill="none" stroke="#fff9ea" stroke-linejoin="round"><path stroke-width="1.5"/><path stroke-width=".65" opacity=".85"/></svg>';
    const lights = document.createElement("div");
    lights.className = "sz-city-lights";
    scene.prepend(storm, lights);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const windows = [[30,52],[65,46],[72,36],[78,54],[118,43],[125,54],
      [163,36],[173,46],[178,31],[221,46],[228,54],[248,53],[286,37],[294,45],
      [303,39],[327,57],[364,45],[378,55],[386,48],[424,58],[480,37],[489,45],
      [517,53],[524,47],[569,35],[573,46],[580,29],[609,51],[646,54],[684,41],[692,53],[723,54]];
    function placeWindows() {
      const scale = scene.clientHeight / 80;
      if (!scale) return;
      const half = scene.clientWidth / (2*scale);
      const count = Math.ceil(half/760);
      const group = document.createDocumentFragment();
      for (let tile=-count;tile<=count;tile++) {
        for (const [x,y] of windows) {
          const pos = half + tile*760 + x - 380;
          if (pos<0 || pos>half*2 || Math.random()<.55) continue;
          const lamp = document.createElement("i");
          lamp.className = "sz-window";
          lamp.style.left = Math.round(pos*scale)+"px";
          lamp.style.top = Math.round(y*scale)+"px";
          lamp.style.setProperty("--cycle", (14+Math.random()*14)+"s");
          lamp.style.setProperty("--phase", (-Math.random()*28)+"s");
          group.appendChild(lamp);
        }
      }
      lights.replaceChildren(group);
    }
    const observer = new ResizeObserver(placeWindows);
    observer.observe(scene);
    const forks = [
      ["M74 -2 56 15 61 17 48 32 54 31 40 54 43 55 30 75","M56 15 72 22 76 28 91 35 M48 32 35 36 26 47"],
      ["M38 -3 54 9 50 13 68 25 60 26 77 42 73 44 86 67","M50 13 39 21 35 21 26 34 M68 25 83 28 94 40"],
      ["M64 -3 52 11 59 13 45 22 58 24 48 36 53 39 42 62","M58 24 70 33 80 34 90 46 M52 11 39 13 34 18"]
    ];
    function strike() {
      if (!scene.isConnected) { observer.disconnect(); return; }
      if (!document.hidden && !motion.matches && !document.documentElement.classList.contains("breach-effects-off")) {
        storm.style.left = (27+Math.random()*37)+"%";
        const fork = forks[Math.floor(Math.random()*forks.length)];
        storm.querySelectorAll("path").forEach((p,i)=>p.setAttribute("d",fork[i]));
        storm.animate([{opacity:0},{opacity:.76,offset:.11},{opacity:.32,offset:.26},
          {opacity:.12,offset:.58},{opacity:0}],{duration:850,easing:"linear"});
      }
      setTimeout(strike,15000+Math.random()*23000);
    }
    setTimeout(strike,3800+Math.random()*3600);
  }

  function mount() {
    const header = document.querySelector(".md-header");
    if (!header) return;
    if (!header.querySelector(".sz-embers")) {
      const embers = document.createElement("div");
      embers.className = "sz-embers";
      embers.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement("span");
        particle.className = "sz-ember";
        particle.style.setProperty("--x", (i * 37 % 101) + "%");
        particle.style.setProperty("--size", (2 + i % 3) + "px");
        particle.style.setProperty("--duration", (5 + i % 7) + "s");
        particle.style.setProperty("--delay", (-i * .73) + "s");
        particle.style.setProperty("--drift", (i % 2 ? 28 : -18) + "px");
        embers.appendChild(particle);
      }
      header.prepend(embers);
      animateSkyline(embers);
      const track = document.createElement("div");
      track.className = "sz-reading-track";
      track.setAttribute("aria-hidden", "true");
      const bar = document.createElement("div");
      bar.className = "sz-reading-fill";
      track.appendChild(bar);
      header.appendChild(track);
    }
    fill = header.querySelector(".sz-reading-fill");
    schedule();
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
  }
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(mount);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

/* Optional effects and pointer lighting. The reading indicator is always available. */
(function () {
  "use strict";
  const root = document.documentElement;
  const selector = ".sz-card,.sz-tile,.hub-card,.sa-hub a,.sa-card,.gun-card,.mob-card,.mc-cat-card";
  let enabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    const saved = localStorage.getItem("sz-containment-effects");
    if (saved !== null) enabled = saved === "on";
  } catch (_) {}
  function mount() {
    let button = document.querySelector(".sz-effect-switch");
    if (!button) {
      button = document.createElement("button");
      button.className = "sz-effect-switch";
      button.type = "button";
      document.body.appendChild(button);
      button.addEventListener("click", function () {
        enabled = !enabled;
        try { localStorage.setItem("sz-containment-effects", enabled ? "on" : "off"); } catch (_) {}
        refresh(button);
      });
    }
    refresh(button);
  }
  function refresh(button) {
    root.classList.toggle("breach-effects-off", !enabled);
    button.setAttribute("aria-pressed", String(enabled));
    button.textContent = enabled ? "Effects ON" : "Effects OFF";
  }
  document.addEventListener("pointermove", function (event) {
    if (!enabled || event.pointerType === "touch") return;
    const card = event.target.closest(selector);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--breach-glow-x", (event.clientX - rect.left) + "px");
    card.style.setProperty("--breach-glow-y", (event.clientY - rect.top) + "px");
  }, { passive: true });
  if (window.document$ && typeof window.document$.subscribe === "function") window.document$.subscribe(mount);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

