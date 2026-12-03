/* GenRender Hub · motion layer (no dependencies). Runs after app.js and only adds behaviour:
   word reveals, scroll reveals, hero viewfinder timecode, credits reel, proxy/render wipe,
   ladder autoplay, metro playback, count-ups, and the chapter scrubber. */
(() => {
  "use strict";
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = window.matchMedia("(pointer: fine)").matches;
  const FPS = 24;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (n) => String(n).padStart(2, "0");
  const tc = (frames) => {
    const f = Math.max(0, Math.floor(frames));
    const s = Math.floor(f / FPS);
    return `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f % FPS)}`;
  };
  const scrollFrames = (y) => y * 0.5;

  const cjkSeg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("zh-CN", { granularity: "word" }) : null;

  function tokenizeText(str) {
    if (!/[\u4e00-\u9fff]/.test(str)) {
      return str.split(/(\s+)/);
    }
    const raw = cjkSeg
      ? Array.from(cjkSeg.segment(str), (x) => x.segment)
      : str.match(/[\u4e00-\u9fff]{1,2}|[^\u4e00-\u9fff]+/g) || [str];
    // Attach trailing punctuation to preceding token so punctuation never orphans on wrap
    const merged = [];
    for (const tok of raw) {
      if (merged.length && /^[，。？！、：；”’）》.?!,;:]/.test(tok) && !/^\s+$/.test(merged[merged.length - 1])) {
        merged[merged.length - 1] += tok;
      } else {
        merged.push(tok);
      }
    }
    return merged;
  }

  /* ---------- split headlines into masked words ---------- */
  function splitWords(el) {
    let i = 0;
    const wrap = () => {
      const w = document.createElement("span");
      w.className = "w";
      const inner = document.createElement("span");
      inner.style.setProperty("--i", i++);
      w.appendChild(inner);
      return [w, inner];
    };
    const walk = (parent) => {
      Array.from(parent.childNodes).forEach((node) => {
        if (node.nodeType === 3) {
          const parts = tokenizeText(node.textContent);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            const [w, inner] = wrap();
            inner.textContent = p;
            frag.appendChild(w);
          });
          parent.replaceChild(frag, node);
        } else if (node.nodeType === 1 && node.classList.contains("count-to")) {
          const [w, inner] = wrap();
          parent.replaceChild(w, node);
          inner.appendChild(node);
        } else if (node.nodeType === 1 && node.tagName !== "BR") {
          walk(node);
        }
      });
    };
    walk(el);
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.dispatchEvent(new CustomEvent("reveal"));
      io.unobserve(e.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });

  function reveal(selector, opts = {}) {
    $$(selector).forEach((el, idx) => {
      if (opts.cls) el.classList.add(opts.cls);
      if (opts.stagger) el.style.setProperty("--i", idx % (opts.mod || 1000));
      io.observe(el);
    });
  }

  /* ---------- count up ---------- */
  function countUp(el, ms = 1400) {
    const target = parseInt((el.dataset.to || el.textContent).replace(/[^0-9]/g, ""), 10);
    if (!Number.isFinite(target)) return;
    if (REDUCED) { el.textContent = target; return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = clamp((t - t0) / ms, 0, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- hero ---------- */
  function initHero() {
    const hero = $("#opening-cinema");
    const film = $("#hero-film");
    const h1 = $("#hero-title");
    const head = $(".cinema-header");
    const tcEl = $("#vf-tc");
    if (h1) splitWords(h1);
    requestAnimationFrame(() => requestAnimationFrame(() => { h1 && h1.classList.add("in"); head && head.classList.add("in"); }));
    const tick = () => {
      if (film && tcEl && film.duration > 0) tcEl.textContent = tc(film.currentTime * FPS);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return hero;
  }

  /* ---------- credits reel ---------- */
  async function initReel() {
    const track = $("#reel-track");
    if (!track) return;
    let cat;
    try { cat = await (await fetch("data/catalog.json")).json(); } catch (e) { return; }
    const sys = (cat.systems || []).filter((s) => s.tier === "T3a" || s.tier === "T3b");
    sys.sort((a, b) => String(b.date || b.year).localeCompare(String(a.date || a.year)));
    const cnt = $("#reel-count");
    if (cnt) {
      const extra = sys.filter((s) => s.community).length;
      cnt.textContent = extra ? `${sys.length - extra}+${extra}` : sys.length;
    }
    const item = (s) => {
      const a = document.createElement(s.url ? "a" : "span");
      a.className = "reel-item";
      if (s.url) { a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.title = s.title || s.name; }
      const fps = s.realtime && /\d/.test(s.realtime_note || "") ? (s.realtime_note.match(/[\d.]+\s*FPS/i) || [""])[0] : "";
      a.innerHTML = `<em class="${s.tier.toLowerCase()}">${s.tier}</em>${s.name.replace(/&/g, "&amp;").replace(/</g, "&lt;")}${fps ? `<small>${fps}</small>` : ""}`;
      return a;
    };
    const frag = document.createDocumentFragment();
    [0, 1].forEach((k) => sys.forEach((s) => { const n = item(s); if (k) n.setAttribute("aria-hidden", "true"); frag.appendChild(n); }));
    track.appendChild(frag);
    track.style.setProperty("--reel-dur", `${Math.max(60, sys.length * 2.8)}s`);
  }

  /* ---------- proxy / render wipe ---------- */
  function initWipe() {
    const pair = $("#wd-video-pair");
    if (!pair) return;
    let userUntil = 0;
    let visible = false;
    const set = (f) => pair.style.setProperty("--wipe-f", clamp(f, 0.03, 0.97).toFixed(4));
    const fromEvent = (e) => {
      const r = pair.getBoundingClientRect();
      const inner = 16;
      set((e.clientX - r.left - inner) / Math.max(1, r.width - inner * 2));
      userUntil = performance.now() + 2600;
    };
    pair.addEventListener("pointermove", fromEvent);
    pair.addEventListener("pointerdown", fromEvent);
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.2 }).observe(pair);
    if (REDUCED) { set(0.5); return; }
    const t0 = performance.now();
    const loop = (t) => {
      if (visible && t > userUntil && pair.classList.contains("is-wipe")) {
        set(0.5 + 0.3 * Math.sin(((t - t0) / 5200) * Math.PI * 2));
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- tilt cards ---------- */
  function initTilt(selector, max = 5) {
    if (!FINE || REDUCED) return;
    $$(selector).forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
      });
      el.addEventListener("pointerleave", () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); });
    });
  }

  /* ---------- ladder autoplay ---------- */
  function initLadder() {
    const box = $("#ladder-paths");
    const bar = $("#ladder-live-bar");
    if (!box) return;
    const cards = $$("#ladder-paths .path");
    const MS = 3200;
    box.style.setProperty("--ladder-ms", `${MS}ms`);
    let timer = null;
    let stopped = REDUCED;
    const flash = () => { if (!bar) return; bar.classList.remove("flash"); void bar.offsetWidth; bar.classList.add("flash"); };
    cards.forEach((c) => c.addEventListener("click", (e) => {
      flash();
      if (e.isTrusted) { stopped = true; clearInterval(timer); box.classList.remove("autoplay"); }
    }));
    const next = () => {
      const i = cards.findIndex((c) => c.classList.contains("active"));
      cards[(i + 1) % cards.length].click();
    };
    new IntersectionObserver((es) => {
      const on = es[0].isIntersecting;
      clearInterval(timer);
      if (on && !stopped) {
        box.classList.add("autoplay");
        timer = setInterval(next, MS);
      } else {
        box.classList.remove("autoplay");
      }
    }, { threshold: 0.45 }).observe(box);
  }

  /* ---------- ladder rail: fill up to the active rung ---------- */
  function initLadderRail() {
    const paths = $("#ladder-paths");
    if (!paths) return;
    const update = () => {
      const active = paths.querySelector(".path.active");
      const node = active && active.querySelector(".rung-code");
      const box = paths.getBoundingClientRect();
      paths.style.setProperty("--rail-h", `${Math.max(1, box.height - 44)}px`);
      if (!node) { paths.style.setProperty("--climb", "0px"); return; }
      const r = node.getBoundingClientRect();
      const fromBottom = box.bottom - 22 - (r.top + r.height / 2);
      paths.style.setProperty("--climb", `${Math.max(0, fromBottom).toFixed(1)}px`);
    };
    new MutationObserver(() => requestAnimationFrame(() => setTimeout(update, 30))).observe(paths, { subtree: true, attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", update);
    paths.addEventListener("transitionend", update);
    update();
    setTimeout(update, 600);
  }

  /* ---------- GitHub stars: live total plus a curve from the exported star times ---------- */
  async function initStars() {
    const num = $("#stat-stars");
    const svg = $(".stars-spark");
    const navN = $$(".gh-star-n");
    let times = [];
    try {
      const data = await (await fetch("data/stars.json")).json();
      times = (data.starred_at || []).map((t) => Date.parse(t)).filter(Number.isFinite).sort((a, b) => a - b);
    } catch (e) { /* keep empty */ }
    let total = times.length;
    try {
      const r = await fetch("https://api.github.com/repos/GenRender-Hub/Awesome-Generative-Renderers", { headers: { Accept: "application/vnd.github+json" } });
      if (r.ok) {
        const j = await r.json();
        if (Number.isFinite(j.stargazers_count)) total = Math.max(total, j.stargazers_count);
      }
    } catch (e) { /* rate-limited or offline: fall back to the exported count */ }
    if (!total) return;
    navN.forEach((el) => { el.textContent = total; });
    if (num) { num.dataset.to = total; num.textContent = total; }
    if (!svg || !times.length) return;
    const now = Date.now();
    const pts = times.map((t, i) => [t, i + 1]);
    pts.push([now, total]);
    const t0 = pts[0][0];
    const t1 = Math.max(now, t0 + 1);
    const W = 132, H = 36, pad = 2;
    const X = (t) => pad + ((t - t0) / (t1 - t0)) * (W - 2 * pad);
    const Y = (n) => H - pad - (n / total) * (H - 2 * pad);
    let d = "M" + X(t0).toFixed(1) + " " + Y(0).toFixed(1);
    pts.forEach(([t, n]) => { d += " H" + X(t).toFixed(1) + " V" + Y(n).toFixed(1); });
    d += " H" + X(t1).toFixed(1);
    const area = d + " V" + (H - pad) + " H" + X(t0).toFixed(1) + " Z";
    svg.innerHTML =
      '<defs><linearGradient id="starsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ad803b" stop-opacity="0.35"/><stop offset="1" stop-color="#ad803b" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + area + '" fill="url(#starsFill)"/>' +
      '<path class="stars-line" d="' + d + '" fill="none" stroke="#ad803b" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>' +
      '<circle cx="' + X(t1).toFixed(1) + '" cy="' + Y(total).toFixed(1) + '" r="2.6" fill="#ad803b"/>';
    const day = (t) => new Date(t).toISOString().slice(0, 10);
    svg.closest("a").title = total + " GitHub stars · " + day(t0) + " → " + day(now);
  }

  /* ---------- quick BibTeX copy in the resource row ---------- */
  function initQuickBib() {
    const btn = $("#copy-bib-quick");
    const src = $("#survey-bibtex");
    if (!btn || !src) return;
    btn.addEventListener("click", async () => {
      const label = btn.querySelector("[data-i18n]");
      const zh = document.documentElement.lang === "zh" || document.documentElement.lang === "zh-CN" || document.body.classList.contains("lang-zh");
      try { await navigator.clipboard.writeText(src.textContent.trim()); } catch (e) {
        const r = document.createRange(); r.selectNodeContents(src);
        const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand("copy"); sel.removeAllRanges();
      }
      if (!label) return;
      const before = label.textContent;
      label.textContent = zh ? "已复制 ✓" : "Copied ✓";
      btn.classList.add("is-done");
      setTimeout(() => { label.textContent = before; btn.classList.remove("is-done"); }, 1600);
    });
  }

  /* ---------- metro: play the timeline once ---------- */
  function initMetro() {
    const host = $("#metro-svg-host");
    if (!host || REDUCED) return;
    const arm = (svg) => {
      const vb = (svg.getAttribute("viewBox") || "0 0 1600 1400").split(/\s+/).map(Number);
      const W = vb[2] || 1600;
      host.classList.add("m-armed");
      $$("g.metro-track-grp:not(.metro-station)", svg).forEach((g, gi) => {
        $$("line, path", g).forEach((el) => {
          if (el.getAttribute("stroke-dasharray") || el.getAttribute("stroke") === "#fff") {
            el.classList.add("m-pop"); el.style.setProperty("--d", `${1.2 + gi * 0.12}s`); return;
          }
          el.setAttribute("pathLength", "1");
          el.classList.add("m-draw");
          el.style.setProperty("--d", `${gi * 0.12}s`);
        });
      });
      $$(".metro-station", svg).forEach((g) => {
        const m = g.querySelector("circle, rect");
        const x = m ? parseFloat(m.getAttribute("cx") || m.getAttribute("x")) : 0;
        g.style.setProperty("--d", `${(0.35 + (x / W) * 1.9).toFixed(2)}s`);
      });
      $$(".metro-tchip", svg).forEach((c, i) => c.style.setProperty("--d", `${(2.1 + i * 0.035).toFixed(2)}s`));
      $$(".metro-bar-blk", svg).forEach((b) => {
        const x = parseFloat(b.getAttribute("x")) || 0;
        const y = parseFloat(b.getAttribute("y")) || 0;
        b.style.setProperty("--d", `${(2.2 + (x / W) * 1.1 + (1400 - y) * 0.0009).toFixed(2)}s`);
      });
      new IntersectionObserver((es, ob) => {
        if (!es[0].isIntersecting) return;
        ob.disconnect();
        host.classList.add("m-play");
        setTimeout(() => {
          host.classList.remove("m-armed", "m-play");
          $$(".m-draw", svg).forEach((el) => { el.removeAttribute("pathLength"); el.classList.remove("m-draw"); });
        }, 5200);
      }, { threshold: 0.22 }).observe(host);
    };
    const svgNow = host.querySelector("svg");
    if (svgNow) { arm(svgNow); return; }
    const mo = new MutationObserver(() => {
      const svg = host.querySelector("svg");
      if (svg) { mo.disconnect(); arm(svg); }
    });
    mo.observe(host, { childList: true });
  }

  /* ---------- staggered rows for dynamic lists ---------- */
  function staggerChildren(container) {
    if (!container || REDUCED) return;
    const mark = () => Array.from(container.children).forEach((el, i) => {
      if (el.dataset.rowed) return;
      el.dataset.rowed = "1";
      el.style.setProperty("--i", i % 30);
      el.classList.add("row-in");
    });
    new MutationObserver(mark).observe(container, { childList: true });
    mark();
  }

  let hudSegs = [];
  let hudSections = [];

  function renderHudLabels() {
    const I18N = window.GR_I18N;
    const shotWord = I18N ? I18N.t("hud_shot") : "Shot";
    const chMap = I18N ? I18N.t("hud_chapters") : {};
    hudSections.forEach((s, idx) => {
      const a = hudSegs[idx];
      if (!a) return;
      const chName = (chMap && chMap[s.id]) || s.dataset.chapter;
      const sp = a.querySelector("span");
      const b = a.querySelector("b");
      if (sp) sp.textContent = `${shotWord} ${s.dataset.shot}`;
      if (b) b.textContent = chName;
    });
  }

  /* ---------- scrubber HUD + header progress + slate timecodes ---------- */
  function initHud(hero) {
    const hud = $("#hud");
    const track = $("#hud-track");
    const tcEl = $("#hud-tc");
    const header = $(".site-header");
    hudSections = $$("section[data-shot]");
    const navLinks = $$(".site-nav a[href^='#']");
    hudSegs = hudSections.map((s) => {
      const a = document.createElement("a");
      a.className = "hud-seg";
      a.href = `#${s.id}`;
      a.innerHTML = `<span>Shot ${s.dataset.shot}</span><b>${s.dataset.chapter}</b><i></i>`;
      track && track.appendChild(a);
      return a;
    });
    renderHudLabels();

    const slateTc = () => hudSections.forEach((s) => {
      const el = s.querySelector(".slate-tc");
      if (el) el.textContent = `TC ${tc(scrollFrames(s.offsetTop))}`;
    });
    slateTc();
    window.addEventListener("resize", slateTc);
    setTimeout(slateTc, 1500);

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      header && header.style.setProperty("--page-progress", (y / max).toFixed(4));
      if (hero) hero.style.setProperty("--hero-p", clamp(y / Math.max(1, hero.offsetHeight), 0, 1).toFixed(4));
      if (tcEl) tcEl.textContent = tc(scrollFrames(y));
      const heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 0;
      hud && hud.classList.toggle("show", y + 80 > heroBottom);
      const mid = y + vh * 0.42;
      let current = null;
      hudSections.forEach((s, i) => {
        const top = s.offsetTop;
        const h = s.offsetHeight;
        const p = clamp((y + vh - top) / (h + vh * 0.5), 0, 1);
        hudSegs[i].style.setProperty("--p", p.toFixed(3));
        const on = mid >= top && mid < top + h;
        hudSegs[i].classList.toggle("on", on);
        if (on) current = s.id;
      });
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${current}`));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------- Live Bilingual Headline Re-split ---------- */
  function refreshClaims(animate = false) {
    const I18N = window.GR_I18N;
    if (!I18N) return;
    $$("[data-i18n-claim]").forEach((el) => {
      const wasIn = el.classList.contains("in");
      el.innerHTML = I18N.t(el.dataset.i18nClaim);
      splitWords(el);
      const cnt = el.querySelector(".count-to");
      if (cnt && wasIn) {
        cnt.textContent = cnt.dataset.to || cnt.textContent;
      } else if (cnt) {
        cnt.addEventListener("reveal", () => countUp(cnt));
        el.addEventListener("reveal", () => countUp(cnt), { once: true });
      }
      if (wasIn) {
        if (animate && !REDUCED) {
          el.classList.remove("in");
          void el.offsetWidth;
          requestAnimationFrame(() => el.classList.add("in"));
        } else {
          el.classList.add("in");
        }
      }
    });
  }

  window.GR_MOTION = {
    refreshClaims,
    refreshHud: renderHudLabels
  };

  /* ---------- boot ---------- */
  function boot() {
    const hero = initHero();
    $$(".claim, .wrap-line").forEach((el) => { splitWords(el); io.observe(el); });
    reveal(".sec-head");
    if (!REDUCED) {
      reveal(".sec-head > p, .claim-q", { cls: "rv" });
      reveal(".cover-actions, .authors, .aff-index, .role-legend", { cls: "rv" });
      reveal(".lockup-wall img", { cls: "rv", stagger: true, mod: 17 });
      reveal(".stats-row > div", { cls: "rv", stagger: true });
      reveal("#wd-cards .wd-card", { cls: "rv", stagger: true });
      reveal(".wd-theatre", { cls: "rv" });
      reveal("#ladder-paths .path", { cls: "rv", stagger: true });
      reveal(".ladder-live-bar, .metro-toolbar, .metro-shell, #matrix .toolbar, .table-scroll, .lib-side, .lib-search-row, .bib-card, .contrib-box", { cls: "rv" });
      reveal("#wd-video-pair", { cls: "rv-scan" });
    }
    $$(".stats-row strong, .count-to").forEach((el) => {
      el.addEventListener("reveal", () => countUp(el));
      const host = el.closest(".stats-row > div") || el.closest(".claim");
      if (host) host.addEventListener("reveal", () => countUp(el), { once: true });
      if (REDUCED) return;
    });
    initReel();
    initStars();
    initQuickBib();
    initWipe();
    initTilt("#ladder-paths .path", 6);
    initTilt("#wd-cards .wd-card", 4);
    initLadder();
    initLadderRail();
    initMetro();
    staggerChildren($("#matrix-tbody"));
    staggerChildren($("#paper-list"));
    initHud(hero);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
