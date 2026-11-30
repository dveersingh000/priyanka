/* ==========================================================================
   Priyanka Yadav — Portfolio interactions
   Plain JavaScript, no build step, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var PAINTINGS = window.PAINTINGS || [];
  var FILTERS = window.PAINTING_FILTERS || [];
  var MURALS = window.MURALS || [];
  var GALLERY = window.BEAUTY_GALLERY || { makeup: [], mehndi: [] };
  var SERVICES = window.BEAUTY_SERVICES || [];

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var SVGNS = "http://www.w3.org/2000/svg";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function waLink(text) {
    return "https://wa.me/" + (CFG.whatsapp || "") + "?text=" + encodeURIComponent(text || CFG.whatsappGreeting || "");
  }
  function prettyPhone() {
    var p = String(CFG.phone || "").replace(/\D/g, "");
    return p.length === 10 ? "+" + (CFG.phoneCountryCode || "91") + " " + p.slice(0, 5) + " " + p.slice(5) : p;
  }

  /* ---------------------------------------------------------------------
     Config → links and contact text
     --------------------------------------------------------------------- */
  function applyConfig() {
    $$("[data-wa]").forEach(function (a) {
      a.href = waLink(a.getAttribute("data-wa-text"));
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-call]").forEach(function (a) {
      a.href = "tel:+" + (CFG.phoneCountryCode || "91") + String(CFG.phone || "").replace(/\D/g, "");
    });
    $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + CFG.email; });
    $$("[data-phone-text]").forEach(function (e) { e.textContent = prettyPhone(); });
    $$("[data-email-text]").forEach(function (e) { e.textContent = CFG.email; });
    $$("[data-address-text]").forEach(function (e) { e.textContent = CFG.address; });
    $$("[data-resume]").forEach(function (a) { if (CFG.resume) a.href = CFG.resume; });
    $$("[data-portfolio-pdf]").forEach(function (a) { if (CFG.paintingPortfolioPdf) a.href = CFG.paintingPortfolioPdf; });
    if (CFG.instagram) {
      $$("[data-insta]").forEach(function (a) { a.href = CFG.instagram; });
      $$("[data-insta-text]").forEach(function (e) { e.textContent = CFG.instagramHandle || "Follow my art"; });
    } else {
      $$("[data-insta-item]").forEach(function (e) { e.remove(); });
    }
    var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------------------
     Mandala generator (decorative SVG)
     --------------------------------------------------------------------- */
  function el(name, attrs, parent) {
    var n = document.createElementNS(SVGNS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function buildMandala(svg) {
    var g = el("g", { "class": "spin", fill: "none", stroke: "#f3d890", "stroke-width": ".45", "stroke-linecap": "round" }, svg);
    [96, 90].forEach(function (r) { el("circle", { r: r }, g); });
    el("circle", { r: 93, "stroke-dasharray": "1 3" }, g);
    var rings = [
      { n: 36, r1: 62, r2: 88, w: 4 },
      { n: 24, r1: 42, r2: 66, w: 6 },
      { n: 16, r1: 24, r2: 46, w: 7 },
      { n: 8, r1: 8, r2: 28, w: 8 }
    ];
    rings.forEach(function (ring) {
      var mid = (ring.r1 + ring.r2) / 2;
      for (var i = 0; i < ring.n; i++) {
        var d = "M0 -" + ring.r1 + " Q" + ring.w + " -" + mid + " 0 -" + ring.r2 + " Q-" + ring.w + " -" + mid + " 0 -" + ring.r1 + "Z";
        el("path", { d: d, transform: "rotate(" + (i * 360 / ring.n) + ")" }, g);
      }
    });
    for (var j = 0; j < 36; j++) {
      el("circle", { cx: 0, cy: -92, r: 1.1, fill: "#f3d890", transform: "rotate(" + (j * 10) + ")" }, g);
    }
    el("circle", { r: 5, fill: "#ec8a2b", stroke: "none" }, g);
  }
  function initMandalas() { $$("[data-mandala]").forEach(buildMandala); }

  /* ---------------------------------------------------------------------
     Hero: split name, typewriter, particles
     --------------------------------------------------------------------- */
  function initHero() {
    var count = 0;
    $$("[data-split]").forEach(function (line) {
      var text = line.textContent;
      line.textContent = "";
      line.setAttribute("aria-hidden", "true");
      Array.prototype.forEach.call(text, function (c) {
        var s = document.createElement("span");
        s.className = "ch";
        s.style.setProperty("--i", count++);
        s.textContent = c;
        line.appendChild(s);
      });
    });
    var hero = $(".hero");
    requestAnimationFrame(function () { hero.classList.add("hero-ready"); });

    var target = $("#typewriter");
    var full = "Fine Arts Graduate \u00B7 Painter \u00B7 Art Teacher \u00B7 Makeup & Mehndi Artist";
    if (reduceMotion) { target.textContent = full; return; }
    var i = 0;
    setTimeout(function tick() {
      i++;
      target.textContent = full.slice(0, i);
      if (i < full.length) setTimeout(tick, 38 + Math.random() * 40);
    }, 1500);
  }

  function initParticles() {
    var canvas = $("#hero-canvas");
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext("2d");
    var hero = canvas.parentElement;
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var parts = [], mouse = { x: -999, y: -999 }, running = true;
    var COLORS = ["243,216,144", "236,138,43", "255,244,214", "226,86,43"];

    function resize() {
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, Math.max(28, (w * h) / 16000)));
      parts = [];
      for (var i = 0; i < n; i++) parts.push(make(true));
    }
    function make(initial) {
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 10,
        r: Math.random() * 2.4 + .6,
        vy: -(Math.random() * .35 + .08),
        vx: (Math.random() - .5) * .25,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        tw: Math.random() * Math.PI * 2,
        sp: Math.random() * .03 + .008
      };
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { var f = (1 - d2 / 14000) * 1.4; var d = Math.sqrt(d2) || 1; p.x += dx / d * f; p.y += dy / d * f; }
        p.x += p.vx + Math.sin(p.tw) * .15; p.y += p.vy; p.tw += p.sp;
        if (p.y < -10 || p.x < -10 || p.x > w + 10) { parts[i] = make(false); continue; }
        var a = .35 + Math.sin(p.tw * 2) * .3 + .3;
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        g.addColorStop(0, "rgba(" + p.c + "," + a + ")");
        g.addColorStop(1, "rgba(" + p.c + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, 6.2832); ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
    window.addEventListener("resize", resize);
    new IntersectionObserver(function (entries) {
      var vis = entries[0].isIntersecting;
      if (vis && !running) { running = true; requestAnimationFrame(frame); }
      running = vis;
    }).observe(hero);
    resize();
    requestAnimationFrame(frame);
  }

  /* ---------------------------------------------------------------------
     Nav, scroll progress, to-top, active section, parallax
     --------------------------------------------------------------------- */
  function initNav() {
    var nav = $("#nav"), toggle = $("#nav-toggle"), links = $("#nav-links");
    var bar = $(".scroll-progress span"), toTop = $("#to-top");
    var sections = $$("main section[id]");
    var navAnchors = $$("a", links);
    var parallaxEls = $$("[data-parallax]");

    function setMenu(open) {
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      links.classList.toggle("open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    navAnchors.forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

    var ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      nav.classList.toggle("scrolled", y > 40);
      bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      toTop.classList.toggle("show", y > 700);

      var current = "";
      sections.forEach(function (s) { if (s.getBoundingClientRect().top <= window.innerHeight * .35) current = s.id; });
      navAnchors.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + current && !a.classList.contains("nav-cta")); });

      if (!reduceMotion) {
        var vh = window.innerHeight;
        parallaxEls.forEach(function (e) {
          var r = e.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          // r already includes the previous offset, so remove it before recomputing
          var prev = e.__py || 0;
          var off = ((r.top - prev) + r.height / 2 - vh / 2) * parseFloat(e.getAttribute("data-parallax"));
          e.__py = off;
          e.style.setProperty("--py", off.toFixed(1) + "px");
        });
      }
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("resize", update);
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
    update();
  }

  /* ---------------------------------------------------------------------
     Reveal on scroll + counters
     --------------------------------------------------------------------- */
  function initReveal() {
    var items = $$(".reveal");
    // stagger siblings inside grids
    $$(".why-grid,.skills-grid,.offer-grid,.testi-grid,.service-grid,.counters-grid,.pillars,.recog-list").forEach(function (g) {
      $$(".reveal", g).forEach(function (e, i) { e.style.setProperty("--d", (i % 6) * 0.09 + "s"); });
    });
    if (!("IntersectionObserver" in window)) { items.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (e) { io.observe(e); });
    observeNew = function (list) { list.forEach(function (e) { io.observe(e); }); };

    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var end = parseInt(en.target.getAttribute("data-count"), 10) || 0;
        if (reduceMotion) { en.target.textContent = end; return; }
        var t0 = performance.now(), dur = 1800;
        (function step(t) {
          var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          en.target.textContent = Math.round(end * e);
          if (p < 1) requestAnimationFrame(step); else en.target.parentNode.classList.add("counted");
        })(t0);
      });
    }, { threshold: .6 });
    $$("[data-count]").forEach(function (e) { cio.observe(e); });
  }
  var observeNew = function (list) { list.forEach(function (e) { e.classList.add("in"); }); };

  /* ---------------------------------------------------------------------
     Tilt (delegated, desktop pointers only)
     --------------------------------------------------------------------- */
  function initTilt() {
    if (!finePointer || reduceMotion) return;
    var active = null;
    document.addEventListener("pointermove", function (e) {
      var t = e.target.closest ? e.target.closest("[data-tilt]") : null;
      if (active && active !== t) reset(active);
      if (!t) { active = null; return; }
      active = t;
      t.classList.add("is-tilting");
      var r = t.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      t.style.transform = "perspective(900px) rotateX(" + (-py * 9).toFixed(2) + "deg) rotateY(" + (px * 11).toFixed(2) + "deg) translateZ(0) scale(1.015)";
    }, { passive: true });
    document.addEventListener("pointerleave", function () { if (active) { reset(active); active = null; } });
    function reset(t) {
      t.style.transform = "";
      t.classList.remove("is-tilting");
    }
  }

  /* ---------------------------------------------------------------------
     Custom cursor
     --------------------------------------------------------------------- */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    var root = $(".cursor"), dot = $(".cursor-dot"), ring = $(".cursor-ring");
    document.documentElement.classList.add("has-cursor");
    var mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + mx + "px," + my + "px)";
      root.classList.add("on");
      var hov = e.target.closest && e.target.closest("a,button,input,select,textarea,[data-tilt],.art-card");
      root.classList.toggle("hover", !!hov);
    }, { passive: true });
    document.addEventListener("pointerleave", function () { root.classList.remove("on"); });
    (function loop() {
      rx += (mx - rx) * .18; ry += (my - ry) * .18;
      ring.style.transform = "translate(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px)";
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------------------------------------------------------------
     Lightbox
     --------------------------------------------------------------------- */
  var LB = { list: [], i: 0, opener: null };
  function initLightbox() {
    var box = $("#lightbox");
    var img = $(".lb-img", box), title = $(".lb-title", box), meta = $(".lb-meta", box),
        blurb = $(".lb-blurb", box), count = $(".lb-count", box);
    var closeBtn = $(".lb-close", box), prev = $(".lb-prev", box), next = $(".lb-next", box), cap = $(".lb-caption", box);

    function show() {
      var it = LB.list[LB.i];
      img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
      cap.style.animation = "none"; void cap.offsetWidth; cap.style.animation = "";
      img.src = it.src; img.alt = it.alt || it.title;
      if (it.w) { img.width = it.w; img.height = it.h; }
      title.textContent = it.title;
      meta.textContent = it.meta || "";
      meta.style.display = it.meta ? "" : "none";
      blurb.textContent = it.blurb || "";
      count.textContent = (LB.i + 1) + " / " + LB.list.length;
      var single = LB.list.length < 2;
      prev.hidden = next.hidden = single;
      [1, -1].forEach(function (d) {
        var n = LB.list[(LB.i + d + LB.list.length) % LB.list.length];
        if (n) { var pre = new Image(); pre.src = n.src; }
      });
    }
    function go(d) { LB.i = (LB.i + d + LB.list.length) % LB.list.length; show(); }
    function close() {
      if (box.classList.contains("closing")) return;
      var done = function () {
        box.classList.remove("closing");
        box.hidden = true; document.body.classList.remove("lb-open");
        if (LB.opener) LB.opener.focus();
      };
      if (reduceMotion) { done(); return; }
      box.classList.add("closing");
      setTimeout(done, 260);
    }
    window.openLightbox = function (list, index, opener) {
      LB.list = list; LB.i = index; LB.opener = opener || null;
      box.hidden = false; document.body.classList.add("lb-open");
      show(); closeBtn.focus();
    };
    closeBtn.addEventListener("click", close);
    prev.addEventListener("click", function () { go(-1); });
    next.addEventListener("click", function () { go(1); });
    box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("lb-imgwrap")) close(); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "Tab") {
        var f = [closeBtn, prev, next].filter(function (b) { return !b.hidden; });
        var idx = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    var sx = 0;
    box.addEventListener("touchstart", function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50 && LB.list.length > 1) go(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------------------------------------------------------------------
     Gallery (paintings)
     --------------------------------------------------------------------- */
  function initGallery() {
    var grid = $("#gallery-grid"), bar = $("#filters");
    if (!grid) return;
    var current = "all";

    FILTERS.forEach(function (f) {
      var b = document.createElement("button");
      b.className = "filter-btn"; b.type = "button"; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", f.id === "all"); b.dataset.filter = f.id;
      var n = f.id === "all" ? PAINTINGS.length : PAINTINGS.filter(function (p) { return p.category === f.id; }).length;
      if (!n) return;
      b.textContent = f.label + " (" + n + ")";
      bar.appendChild(b);
    });

    PAINTINGS.forEach(function (p, idx) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "art-card"; b.dataset.cat = p.category; b.dataset.idx = idx;
      b.setAttribute("aria-label", "View " + p.title + " larger");
      b.innerHTML =
        '<div class="art-media"><img src="assets/images/thumbs/' + esc(p.file) + '" alt="' + esc(p.title + ", " + p.medium) + '" width="' + (p.w || 640) + '" height="' + (p.h || 800) + '" loading="lazy" decoding="async">' +
        '<span class="art-zoom" aria-hidden="true"><svg class="ic"><use href="#i-arrow"/></svg></span>' +
        '<div class="art-over"><h3>' + esc(p.title) + '</h3><span>' + esc(p.medium) + ' &middot; ' + esc(p.size) + '</span></div></div>' +
        '<div class="art-cap"><h3>' + esc(p.title) + '</h3><p>' + esc(p.medium) + ' &middot; ' + esc(p.size) + '</p></div>';
      grid.appendChild(b);
    });

    function visibleCards() { return $$(".art-card", grid).filter(function (c) { return !c.hidden; }); }
    function toItem(c) {
      var p = PAINTINGS[+c.dataset.idx];
      return { src: "assets/images/paintings/" + p.file, title: p.title, meta: p.medium + " \u00B7 " + p.size, blurb: p.blurb, w: p.w, h: p.h, alt: p.title + ", " + p.medium };
    }
    grid.addEventListener("click", function (e) {
      var c = e.target.closest(".art-card");
      if (!c) return;
      var vis = visibleCards();
      window.openLightbox(vis.map(toItem), vis.indexOf(c), c);
    });
    bar.addEventListener("click", function (e) {
      var b = e.target.closest(".filter-btn");
      if (!b || b.dataset.filter === current) return;
      current = b.dataset.filter;
      $$(".filter-btn", bar).forEach(function (x) { x.setAttribute("aria-selected", x === b); });
      var shown = 0;
      $$(".art-card", grid).forEach(function (c) {
        var match = current === "all" || c.dataset.cat === current;
        c.classList.remove("pop");
        c.hidden = !match;
        if (match) {
          c.style.setProperty("--i", shown++);
          void c.offsetWidth;
          c.classList.add("pop");
        }
      });
    });
  }

  /* ---------------------------------------------------------------------
     Murals
     --------------------------------------------------------------------- */
  function initMurals() {
    var grid = $("#mural-grid");
    if (!grid) return;
    MURALS.forEach(function (m, idx) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "mural reveal"; b.setAttribute("data-tilt", "");
      b.setAttribute("aria-label", "View mural: " + m.title);
      b.innerHTML = '<img src="assets/images/paintings/' + esc(m.file) + '" alt="' + esc("School mural: " + m.title) + '" width="' + m.w + '" height="' + m.h + '" data-parallax="-0.035" loading="lazy" decoding="async">' +
        '<div class="mural-cap"><h3>' + esc(m.title) + '</h3><p>' + esc(m.blurb) + '</p></div>';
      b.addEventListener("click", function () {
        window.openLightbox(MURALS.map(function (x) {
          return { src: "assets/images/paintings/" + x.file, title: x.title, meta: "School wall mural", blurb: x.blurb, w: x.w, h: x.h, alt: "School mural: " + x.title };
        }), idx, b);
      });
      grid.appendChild(b);
    });
    observeNew($$(".reveal", grid));
  }

  /* ---------------------------------------------------------------------
     Makeup & Mehndi
     --------------------------------------------------------------------- */
  var ICONS = { bridal: "i-star", party: "i-brush", mehndi: "i-flower", mehndi2: "i-drop" };
  var PLACEHOLDERS = {
    makeup: ["Bridal look", "Party glam", "Engagement look", "Soft everyday glam"],
    mehndi: ["Bridal mehndi", "Arabic design", "Festive mehndi", "Feet & arms design"]
  };
  function initBeauty() {
    var sg = $("#service-grid"), panel = $("#beauty-panel");
    if (!panel) return;
    SERVICES.forEach(function (s) {
      var d = document.createElement("article");
      d.className = "service reveal"; d.setAttribute("data-tilt", "");
      d.innerHTML = '<svg class="ic service-ico"><use href="#' + (ICONS[s.icon] || "i-star") + '"/></svg><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>';
      sg.appendChild(d);
    });
    observeNew($$(".reveal", sg));

    var tab = "makeup";
    function render() {
      panel.innerHTML = "";
      panel.setAttribute("aria-labelledby", "tab-" + tab);
      var list = (GALLERY[tab] || []);
      var folder = "assets/" + tab + "/";
      if (list.length) {
        var items = list.map(function (g) { return { src: folder + g.file, title: g.title || (tab === "makeup" ? "Makeup" : "Mehndi"), meta: tab === "makeup" ? "Makeup" : "Mehndi", blurb: g.caption || "", alt: g.title || tab }; });
        list.forEach(function (g, i) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "b-item"; b.style.setProperty("--i", i);
          b.setAttribute("aria-label", "View " + (g.title || tab) + " larger");
          b.innerHTML = '<img src="' + esc(folder + (g.thumb || g.file)) + '" alt="' + esc(g.title || tab) + '" loading="lazy" decoding="async">' + (g.title ? '<span class="b-cap">' + esc(g.title) + '</span>' : "");
          b.addEventListener("click", function () { window.openLightbox(items, i, b); });
          panel.appendChild(b);
        });
      } else {
        PLACEHOLDERS[tab].forEach(function (label, i) {
          var d = document.createElement("div");
          d.className = "b-item ph"; d.style.setProperty("--i", i);
          var svg = el("svg", { viewBox: "-100 -100 200 200", "aria-hidden": "true", preserveAspectRatio: "xMidYMid slice" });
          buildMandala(svg);
          svg.firstChild.removeAttribute("class");
          d.appendChild(svg);
          var inner = document.createElement("div");
          inner.className = "ph-inner";
          inner.innerHTML = '<svg class="ic"><use href="#' + (tab === "makeup" ? "i-brush" : "i-flower") + '"/></svg><b>' + esc(label) + '</b><small>Photo coming soon</small>';
          d.appendChild(inner);
          panel.appendChild(d);
        });
      }
    }
    $$(".beauty-tabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        tab = b.dataset.tab;
        $$(".beauty-tabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b); });
        render();
      });
    });
    render();
  }

  /* ---------------------------------------------------------------------
     Testimonials, offers, contact form
     --------------------------------------------------------------------- */
  function initTestimonials() {
    var grid = $("#testi-grid");
    if (!grid) return;
    var real = (CFG.testimonials || []).filter(function (t) { return t && (t.quote || t.title) && !t.placeholder; });
    var section = grid.closest("section");
    var title = $(".section-title", section), eyebrow = $(".eyebrow", section);
    if (real.length) {
      if (eyebrow) eyebrow.textContent = "Kind words";
      if (title) title.innerHTML = 'What people <em>say</em>';
      real.forEach(function (t) {
        var d;
        if (t.quote) {
          d = document.createElement("figure");
          d.className = "testi reveal";
          d.style.margin = "0";
          d.innerHTML = '<blockquote>' + esc(t.quote) + '</blockquote><footer><span class="av" aria-hidden="true">' + esc((t.who || "?").charAt(0)) + '</span><div><b>' + esc(t.who) + '</b><small>' + esc(t.role) + '</small></div></footer>';
        } else {
          d = document.createElement("article");
          d.className = "testi bring reveal";
          d.innerHTML = '<span class="bring-label">' + esc(t.label) + '</span><h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p>';
        }
        grid.appendChild(d);
      });
    } else {
      var bring = CFG.highlights || [];
      if (!bring.length) { section.remove(); return; }
      if (eyebrow) eyebrow.textContent = "At a glance";
      if (title) title.innerHTML = 'What I <em>bring</em>';
      bring.forEach(function (h) {
        var d = document.createElement("article");
        d.className = "testi bring reveal";
        d.innerHTML = '<span class="bring-label">' + esc(h.label) + '</span><h3>' + esc(h.title) + '</h3><p>' + esc(h.text) + '</p>';
        grid.appendChild(d);
      });
    }
    observeNew($$(".reveal", grid));
  }

  function initOffers() {
    $$(".offer").forEach(function (card) {
      var btn = $(".offer-btn", card), list = $(".offer-list", card);
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") !== "true";
        btn.setAttribute("aria-expanded", open);
        list.classList.toggle("open", open);
      });
    });
  }

  function initForm() {
    var form = $("#contact-form");
    if (!form) return;
    var err = $("#form-error");
    function compose() {
      var name = form.name.value.trim(), msg = form.message.value.trim(), topic = form.topic.value;
      if (!name || !msg) { err.hidden = false; (name ? form.message : form.name).focus(); return null; }
      err.hidden = true;
      return { name: name, topic: topic, text: "Namaste Priyanka! I'm " + name + ".\nRegarding: " + topic + "\n\n" + msg };
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var m = compose(); if (!m) return;
      window.open(waLink(m.text), "_blank", "noopener");
    });
    $("#send-mail").addEventListener("click", function () {
      var m = compose(); if (!m) return;
      window.location.href = "mailto:" + CFG.email + "?subject=" + encodeURIComponent(m.topic + " - " + m.name) + "&body=" + encodeURIComponent(m.text);
    });
  }

  /* ---------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------- */
  function boot() {
    applyConfig();
    initMandalas();
    initHero();
    initParticles();
    initReveal();      // must run before components that call observeNew
    initGallery();
    initMurals();
    initBeauty();
    initTestimonials();
    initOffers();
    initForm();
    initLightbox();
    initNav();
    initTilt();
    initCursor();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
