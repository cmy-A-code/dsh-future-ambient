/**
 * dsh-future-ambient — browser half.
 *
 * Renders a decorative "future" atmosphere over the DSH Web GUI: drifting
 * aurora blobs, a slow starfield, a descending scan beam, a hairline top glow
 * and a cursor-following light. Everything is a pointer-events-none overlay
 * appended to <body>, so it cannot block clicks, selection or scroll, and it
 * never touches layout or theme tokens.
 *
 * No services are required (inject is empty): the overlay is pure DOM + CSS.
 */
window.__ModuleLoader__.load({
  id: "dsh-future-ambient",
  factory: (require) => {
    var module = { exports: {} };
    "use strict";

    var ROOT_ID = "dsh-future-ambient";
    var STYLE_ID = "dsh-future-ambient-style";

    var CSS = [
      "#" + ROOT_ID + "{position:fixed;inset:0;pointer-events:none;z-index:2147483000;overflow:hidden;contain:strict;}",
      "#" + ROOT_ID + " .fv-aurora{position:absolute;width:72vmax;height:72vmax;border-radius:50%;filter:blur(72px);opacity:.17;will-change:transform;}",
      "#" + ROOT_ID + " .fv-a1{left:-20vmax;top:-24vmax;background:radial-gradient(circle at 50% 50%,#1d7fff 0%,rgba(29,127,255,0) 64%);animation:fv-drift-a 47s ease-in-out infinite alternate;}",
      "#" + ROOT_ID + " .fv-a2{right:-22vmax;bottom:-26vmax;background:radial-gradient(circle at 50% 50%,#9b5cff 0%,rgba(155,92,255,0) 64%);animation:fv-drift-b 63s ease-in-out infinite alternate;}",
      "#" + ROOT_ID + " .fv-a3{left:26vmax;bottom:-30vmax;width:56vmax;height:56vmax;background:radial-gradient(circle at 50% 50%,#12e0c8 0%,rgba(18,224,200,0) 66%);opacity:.10;animation:fv-drift-c 54s ease-in-out infinite alternate;}",
      "@keyframes fv-drift-a{0%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(11vmax,5vmax,0) scale(1.14)}100%{transform:translate3d(3vmax,13vmax,0) scale(.94)}}",
      "@keyframes fv-drift-b{0%{transform:translate3d(0,0,0) scale(1.06)}50%{transform:translate3d(-13vmax,-6vmax,0) scale(.92)}100%{transform:translate3d(-4vmax,-15vmax,0) scale(1.12)}}",
      "@keyframes fv-drift-c{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-16vmax,-8vmax,0) scale(1.1)}}",
      "#" + ROOT_ID + " .fv-stars{position:absolute;inset:-30% 0;opacity:.5;background-repeat:repeat;background-size:260px 260px;background-image:radial-gradient(1.1px 1.1px at 18% 22%,rgba(255,255,255,.85),transparent 100%),radial-gradient(1px 1px at 63% 41%,rgba(190,225,255,.7),transparent 100%),radial-gradient(1.4px 1.4px at 82% 12%,rgba(255,255,255,.55),transparent 100%),radial-gradient(1px 1px at 34% 78%,rgba(205,230,255,.6),transparent 100%),radial-gradient(1.2px 1.2px at 91% 66%,rgba(255,255,255,.5),transparent 100%),radial-gradient(1px 1px at 8% 61%,rgba(190,215,255,.55),transparent 100%);animation:fv-stars 140s linear infinite;}",
      "@keyframes fv-stars{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(0,-260px,0)}}",
      "#" + ROOT_ID + " .fv-scan{position:absolute;left:-10%;right:-10%;height:42vh;top:-44vh;background:linear-gradient(to bottom,rgba(120,200,255,0) 0%,rgba(120,200,255,.05) 55%,rgba(180,232,255,.13) 100%);animation:fv-scan 26s cubic-bezier(.45,0,.55,1) infinite;}",
      "@keyframes fv-scan{0%{transform:translate3d(0,0,0);opacity:0}8%{opacity:.85}92%{opacity:.85}100%{transform:translate3d(0,150vh,0);opacity:0}}",
      "#" + ROOT_ID + " .fv-topline{position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,rgba(140,210,255,0) 0%,rgba(140,210,255,.55) 38%,rgba(200,240,255,.75) 50%,rgba(140,210,255,.55) 62%,rgba(140,210,255,0) 100%);opacity:.45;}",
      "#" + ROOT_ID + " .fv-cursor{position:absolute;inset:0;background:radial-gradient(340px circle at var(--fv-x,-999px) var(--fv-y,-999px),rgba(126,196,255,.15),rgba(126,196,255,0) 68%);}",
      "#" + ROOT_ID + '[data-tone="light"]{opacity:.28;}',
      "#" + ROOT_ID + '[data-tone="light"] .fv-aurora{opacity:.20;}',
      "#" + ROOT_ID + '[data-tone="light"] .fv-stars{opacity:.18;}',
      "#" + ROOT_ID + '[data-tone="light"] .fv-scan{opacity:.35;}',
      "#" + ROOT_ID + '[data-tone="light"] .fv-cursor{background:radial-gradient(340px circle at var(--fv-x,-999px) var(--fv-y,-999px),rgba(70,120,220,.10),rgba(70,120,220,0) 68%);}',
      "@media (prefers-reduced-motion: reduce){#" + ROOT_ID + " .fv-aurora,#" + ROOT_ID + " .fv-stars,#" + ROOT_ID + " .fv-scan{animation:none;}#" + ROOT_ID + " .fv-scan{opacity:.25;}}"
    ].join("");

    function parseColor(value) {
      var v = (value || "").trim();
      if (!v) return null;
      var hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
      if (hex) {
        var h = hex[1];
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1];
      }
      var rgb = v.match(/rgba?\(([^)]+)\)/);
      if (rgb) {
        var parts = rgb[1].split(/[,\s/]+/).filter(Boolean).map(Number);
        if (parts.length >= 3 && parts.slice(0, 3).every(function (n) { return !isNaN(n); })) {
          return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
        }
      }
      return null;
    }

    function detectTone() {
      try {
        var root = document.documentElement;
        var token = getComputedStyle(root).getPropertyValue("--dsw-alias-bg-base");
        var c = parseColor(token);
        if (!c) c = parseColor(getComputedStyle(document.body).backgroundColor);
        if (!c && root.dataset && root.dataset.theme) {
          return root.dataset.theme === "light" ? "light" : "dark";
        }
        if (c) {
          var lum = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
          return lum > 140 ? "light" : "dark";
        }
      } catch (e) {
        /* detection is best-effort */
      }
      return "dark";
    }

    function mount() {
      var existing = document.getElementById(ROOT_ID);
      if (existing) existing.remove();

      var style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = CSS;
      document.head.appendChild(style);

      var root = document.createElement("div");
      root.id = ROOT_ID;
      root.setAttribute("aria-hidden", "true");
      root.dataset.tone = detectTone();

      var layers = ["fv-topline", "fv-aurora fv-a1", "fv-aurora fv-a2", "fv-aurora fv-a3", "fv-stars", "fv-scan", "fv-cursor"];
      for (var i = 0; i < layers.length; i++) {
        var el = document.createElement("div");
        el.className = layers[i];
        root.appendChild(el);
      }
      document.body.appendChild(root);

      var frame = 0;
      var px = -999;
      var py = -999;
      function flush() {
        frame = 0;
        root.style.setProperty("--fv-x", px + "px");
        root.style.setProperty("--fv-y", py + "px");
      }
      function onMove(event) {
        px = event.clientX;
        py = event.clientY;
        if (!frame) frame = requestAnimationFrame(flush);
      }
      window.addEventListener("pointermove", onMove, { passive: true });

      var observer = null;
      if (typeof MutationObserver === "function") {
        observer = new MutationObserver(function () {
          var tone = detectTone();
          if (root.dataset.tone !== tone) root.dataset.tone = tone;
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
        if (document.body) observer.observe(document.body, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
      }

      return function dispose() {
        window.removeEventListener("pointermove", onMove);
        if (frame) cancelAnimationFrame(frame);
        if (observer) observer.disconnect();
        if (root.parentNode) root.parentNode.removeChild(root);
        if (style.parentNode) style.parentNode.removeChild(style);
      };
    }

    function apply(ctx) {
      var dispose = mount();
      if (ctx && typeof ctx.effect === "function") {
        ctx.effect(function () { return dispose; }, "dsh-future-ambient: overlay");
      }
    }

    var inject = [];
    module.exports.apply = apply;
    module.exports.inject = inject;
    return module.exports;
  }
});
