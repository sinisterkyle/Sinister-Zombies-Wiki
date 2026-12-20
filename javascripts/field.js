(() => {
  const key = "sz-field-pages";
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(key) || "[]").filter(entry =>
      new URL(entry.url).origin === location.origin && typeof entry.title === "string");
  } catch {}
  function init() {
    const ui = document.querySelector(".field-ui");
    if (!ui || ui.dataset.ready) return;
    const dialog = ui.querySelector("dialog");
    if (!dialog.showModal) return;
    ui.dataset.ready = "true";
    const pin = ui.querySelector("[data-pin]");
    const url = location.origin + location.pathname;
    const title = document.title.split(" - ")[0];
    function render() {
      const active = saved.some(entry => entry.url === url);
      pin.textContent = active ? "★ Saved" : "☆ Save page";
      pin.setAttribute("aria-pressed", String(active));
      const list = dialog.querySelector("[data-saved] div");
      list.replaceChildren();
      if (!saved.length) list.textContent = "Use ☆ Save page to keep guides here.";
      for (const entry of saved) {
        const link = document.createElement("a");
        link.href = entry.url;
        link.textContent = entry.title;
        list.append(link);
      }
    }
    render();
    pin.onclick = () => {
      saved = saved.some(entry => entry.url === url)
        ? saved.filter(entry => entry.url !== url)
        : [{url, title}, ...saved];
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
      render();
    };
    ui.querySelectorAll("[data-map],[data-section]").forEach(button => {
      button.onclick = () => {
        const id = button.dataset.section;
        for (const section of dialog.querySelectorAll("section")) {
          section.hidden = Boolean(id && section.id !== id);
        }
        dialog.classList.toggle("single", Boolean(id));
        dialog.showModal();
        dialog.scrollTop = 0;
      };
    });
    dialog.onclick = event => {
      if (event.target === dialog || event.target.closest("a,[data-close]")) dialog.close();
    };
    // Rebind the persistent header to each new page on instant navigation.
    const top = document.querySelector(".md-header__inner");
    if (top) {
      top.querySelector(".field-bar")?.remove();
      top.querySelector(".md-header__title")?.before(ui.querySelector(".field-bar"));
    }
    const active = ui.querySelector(".current");
    if (active) {
      active.parentElement.scrollTop = Math.max(0, active.offsetTop - 220);
      active.parentElement.scrollLeft = Math.max(0, active.offsetLeft - 75);
    }
    const panel = document.querySelector(".md-sidebar--secondary .md-sidebar__inner");
    if (panel && !panel.querySelector(".hud-read")) {
      const meter = document.createElement("div");
      meter.className = "hud-read";
      meter.innerHTML = "READ<i></i><b>0%</b>";
      panel.prepend(meter);
    }
  }
  if (window.document$) window.document$.subscribe(init);
  init();
})();


(function () {
  function mountLoot() {
    const grid = document.querySelector(".loot-browser");
    if (!grid || grid.dataset.ready) return;
    grid.dataset.ready = "true";
    const toolbar = document.createElement("div");
    toolbar.className = "loot-controls";
    toolbar.innerHTML = '<input type="search" aria-label="Search loot" placeholder="Item, mob or location…"><select aria-label="Loot source"><option value="">All sources</option><option value="Chest">Chests</option><option value="Mob">Mob drops</option></select><output></output>';
    grid.before(toolbar);
    const [search, source, total] = toolbar.children;
    const dialog = document.createElement("dialog");
    dialog.className = "loot-detail";
    dialog.setAttribute("aria-labelledby","loot-title");
    dialog.innerHTML = '<button type="button" aria-label="Close loot details">✕</button><div></div>';
    grid.after(dialog);
    dialog.onclick = event => {
      if (event.target === dialog || event.target.closest("button")) dialog.close();
    };
    const cards = Array.from(grid.children, button => {
      const content = button.querySelector("template").content;
      button.setAttribute("aria-haspopup","dialog");
      button.onclick = () => {
        dialog.lastElementChild.replaceChildren(content.cloneNode(true));
        dialog.showModal();
        dialog.scrollTop = 0;
      };
      return {button, text:content.textContent.toLowerCase()};
    });
    function filter() {
      let count = 0;
      const terms = search.value.trim().toLowerCase().split(/\s+/);
      for (const {button,text} of cards) {
        button.hidden = !button.dataset.kind.includes(source.value) || !terms.every(term=>text.includes(term));
        if (!button.hidden) count++;
      }
      total.textContent = count ? count + " items" : "No matches";
    }
    search.oninput = source.onchange = filter;
    filter();
  }
  if (window.document$) window.document$.subscribe(mountLoot);
  else mountLoot();
})();

// Material replaces the footer during instant navigation.
(() => {
  function fitRail() {
    const footer = document.querySelector('.md-footer');
    const inset = footer ? Math.max(0, innerHeight - footer.getBoundingClientRect().top) : 0;
    document.documentElement.style.setProperty('--footer-inset', inset + 'px');
  }
  addEventListener('scroll', fitRail, {passive:true});
  addEventListener('resize', fitRail);
  new ResizeObserver(fitRail).observe(document.body);
  if (typeof document$ !== 'undefined') document$.subscribe(fitRail);
  fitRail();
})();


// Fetch only on Installation & Joining. The static link works without JS or CFWidget.
(() => {
  const project = 1829669;
  const files = 'https://www.curseforge.com/minecraft/modpacks/sinister-zombies/files/';
  let busy = false;
  async function updatePack() {
    const badge = document.querySelector('[data-sz-pack]');
    if (!badge || busy) return;
    busy = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let label = 'Latest release on CurseForge', target = 'all';
    try {
      const response = await fetch('https://api.cfwidget.com/' + project, {
        signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache'
      });
      if (!response.ok) throw Error('Feed unavailable');
      const data = await response.json();
      if (Number(data.id) !== project) throw Error('Unexpected project');
      const latest = data.files.filter(f => f.type === 'release' &&
        Number.isSafeInteger(f.id) && Number.isFinite(Date.parse(f.uploaded_at)) &&
        f.versions?.includes('Forge') && f.versions.includes('1.20.1') &&
        !/server[\s_-]*pack/i.test(f.name))
        .sort((a,b) => Date.parse(b.uploaded_at) - Date.parse(a.uploaded_at) || b.id - a.id)[0];
      const version = (latest.display || latest.name).replace(/\.zip$/i, '')
        .replace(/^sinister[\s_-]*zombies[\s_:-]*/i, '').trim();
      if (!version || version.length > 64) throw Error('Missing version');
      const date = new Date(latest.uploaded_at).toLocaleDateString('en-US',
        {month:'short', day:'numeric', year:'numeric', timeZone:'UTC'});
      label = version + ' (' + date + ')';
      target = String(latest.id);
    } catch {
      // Never leave an old release labeled as current after a failed check.
    } finally {
      clearTimeout(timer);
      busy = false;
    }
    const current = document.querySelector('[data-sz-pack]');
    if (current) {
      current.href = files + target;
      current.textContent = label;
    }
  }
  if (typeof document$ !== 'undefined') document$.subscribe(updatePack);
  else updatePack();
  setInterval(() => { if (!document.hidden) updatePack(); }, 15 * 60 * 1000);
})();

