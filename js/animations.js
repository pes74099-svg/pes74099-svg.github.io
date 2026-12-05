/* ORVYN: анимации сайта. Только классы и CSSOM (style.setProperty), без inline-стилей:
   подходит под строгий CSP. При prefers-reduced-motion: reduce или ошибке ничего не прячется. */
(function () {
  "use strict";
  var root = document.documentElement;
  if (!matchMedia("(prefers-reduced-motion: no-preference)").matches || !("IntersectionObserver" in window)) return;
  root.classList.add("anim");

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function restart(el, cls, ms, timer) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(timer.t); timer.t = setTimeout(function () { el.classList.remove(cls); }, ms);
  }

  function reveal() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    function add(el, n) { el.classList.add("rv", "rv-d" + Math.min(n, 6)); io.observe(el); }
    $$(".row").forEach(function (row) { $$("h2, p", row).forEach(function (el, i) { add(el, i); }); });
    $$(".get-in > :not(.steps)").forEach(function (el, i) { add(el, i); });
    $$(".steps li").forEach(function (el, i) { add(el, i + 1); });
    $$("#faq h2").forEach(function (el) { add(el, 0); });
    $$("#faq details").forEach(function (el, i) { add(el, i + 1); });
    $$("footer").forEach(function (el) { add(el, 0); });
  }

  function drift() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var hero = $("#top"), mock = $("#mock");
    if (!hero || !mock) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function step() {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      mock.style.setProperty("--px", cx.toFixed(3));
      mock.style.setProperty("--py", cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(step) : 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(step); }
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; kick();
    });
    hero.addEventListener("pointerleave", function () { tx = ty = 0; kick(); });
  }

  function mockSwaps() {
    var mock = $("#mock"), page = mock && $(".m-page", mock);
    if (!mock) return;
    var a = {}, b = {};
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.attributeName === "data-theme") { mock.classList.add("swap"); clearTimeout(a.t); a.t = setTimeout(function () { mock.classList.remove("swap"); }, 150); }
        else if (page) restart(page, "vswap", 700, b);
      });
    }).observe(mock, { attributes: true, attributeFilter: ["data-theme", "data-view"] });
  }

  function small() {
    var copy = $("#copy"), c = {}, l = {};
    if (copy) copy.addEventListener("click", function () { restart(copy, "pop", 450, c); });
    $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { restart(document.body, "langfx", 400, l); }); });
  }

  function scrollFx() {
    var hero = $("#top"), sp = document.createElement("div"), ticking = false, heroOn = true;
    sp.className = "sp"; sp.setAttribute("aria-hidden", "true"); document.body.appendChild(sp);
    function frame() {
      ticking = false;
      var y = window.scrollY, h = root.scrollHeight - innerHeight;
      sp.style.setProperty("--pg", h > 0 ? Math.min(1, y / h).toFixed(4) : "0");
      if (hero && heroOn) hero.style.setProperty("--sp", Math.min(1, y / (hero.offsetHeight * 0.7)).toFixed(3));
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    if (hero) new IntersectionObserver(function (e) {
      heroOn = e[0].isIntersecting;
      if (heroOn) req(); else hero.style.setProperty("--sp", "1");
    }).observe(hero);
    frame();
  }

  function anchors() {
    var raf = 0;
    function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    ["wheel", "touchstart", "keydown"].forEach(function (n) { addEventListener(n, stop, { passive: true }); });
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var id = a.getAttribute("href").slice(1), t = id && document.getElementById(id);
      if (!t) return;
      e.preventDefault();
      var m = parseFloat(getComputedStyle(t).scrollMarginTop) || 0, from = window.scrollY, max = root.scrollHeight - innerHeight;
      var to = id === "top" ? 0 : Math.min(max, Math.max(0, Math.round(from + t.getBoundingClientRect().top - m)));
      var dur = Math.min(1100, Math.max(500, Math.abs(to - from) * 0.6)), t0 = performance.now();
      stop();
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur);
        window.scrollTo({ top: from + (to - from) * ease(p), behavior: "instant" });
        raf = p < 1 ? requestAnimationFrame(step) : 0;
      })(t0);
      try { history.pushState(null, "", "#" + id); } catch (x) {}
      t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true });
    });
  }

  function arrive() {
    var g = $(".get");
    if (!g) return;
    new IntersectionObserver(function (es, o) {
      if (es[0].isIntersecting) { g.classList.add("arrived"); o.disconnect(); }
    }, { rootMargin: "0px 0px -35% 0px" }).observe(g);
  }

  function init() {
    try { reveal(); drift(); mockSwaps(); small(); scrollFx(); anchors(); arrive(); }
    catch (e) { root.classList.remove("anim"); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
