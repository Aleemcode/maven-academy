/* Warm Fusion brand colour layer.
   One hex in, every accent token out, for Full and Subtle, light and dark.
   Usage: WFBrand.apply(document.documentElement, "#2563EB")
          WFBrand.clear(document.documentElement)
   The page remembers the choice under localStorage "wf-brand". */
(function (w) {
  var KEY = "wf-brand";
  var KEYS = [
    "--wf-terra", "--wf-terra-deep", "--wf-terra-display", "--wf-terra-text",
    "--wf-terra-tint", "--wf-on-terra", "--wf-traffic-1", "--wf-peach",
    "--wf-page-bg", "--wf-flare"
  ];
  var NOISE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E\")";

  function norm(hex) {
    if (typeof hex !== "string") return null;
    hex = hex.trim().replace(/^#/, "");
    if (hex.length === 3) hex = hex.split("").map(function (c) { return c + c; }).join("");
    return /^[0-9a-f]{6}$/i.test(hex) ? "#" + hex.toUpperCase() : null;
  }
  function rgb(h) { h = norm(h) || "#000000"; return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function hex(c) { return "#" + c.map(function (x) { return Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0"); }).join("").toUpperCase(); }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b); return hex(x.map(function (v, i) { return v + (y[i] - v) * t; })); }
  function rgba(h, a) { var c = rgb(h); return "rgba(" + c.join(",") + "," + a + ")"; }
  function lum(h) {
    var v = rgb(h).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  /* Nudge a colour toward black (light ground) or white (dark ground) until it meets the ratio. */
  function readable(fg, bg, ratio) {
    var toward = lum(bg) > 0.4 ? "#000000" : "#FFFFFF", c = fg;
    for (var i = 1; i <= 40 && contrast(c, bg) < ratio; i++) c = mix(fg, toward, i * 0.025);
    return c;
  }
  function onColour(h, dark) { return contrast("#FFFFFF", h) >= contrast(dark, h) ? "#FFFFFF" : dark; }

  /* Tokens for a brand colour in a given intensity and theme. */
  function tokens(brand, opts) {
    var b = norm(brand); if (!b) return {};
    var subtle = opts.intensity === "subtle", dark = !!opts.dark;
    var ground = opts.ground || (dark ? "#151515" : (subtle ? "#F4F3EF" : "#F4F0E5"));
    var t = {
      "--wf-terra": b,
      "--wf-terra-text": readable(b, ground, 4.8),
      "--wf-traffic-1": b
    };
    if (!subtle) {
      t["--wf-terra-tint"] = rgba(b, 0.12);
      t["--wf-terra-deep"] = dark ? readable(b, ground, 4.5) : mix(b, "#000000", 0.18);
      t["--wf-on-terra"] = onColour(b, opts.ink || "#14261D");
      return t;
    }
    var tint = dark ? mix(b, "#151515", 0.8) : mix(b, "#FFFFFF", 0.86);
    t["--wf-terra-deep"] = dark ? readable(b, ground, 5) : mix(b, "#000000", 0.14);
    t["--wf-terra-display"] = readable(b, ground, dark ? 5 : 3.4);
    t["--wf-terra-tint"] = tint;
    t["--wf-peach"] = tint;
    t["--wf-on-terra"] = onColour(b, dark ? "#151515" : "#141414");
    t["--wf-page-bg"] = dark
      ? NOISE + ", radial-gradient(120% 90% at 10% 0%, " + mix(b, "#000000", 0.55) + " 0%, transparent 60%), " + mix(b, "#000000", 0.84)
      : NOISE + ", radial-gradient(120% 90% at 10% 0%, " + mix(b, "#FFFFFF", 0.45) + " 0%, transparent 55%), " + mix(b, "#000000", 0.1);
    t["--wf-flare"] = "radial-gradient(40% 60% at 25% 100%, " + rgba(b, 0.55) + ", transparent 70%), " +
      "radial-gradient(35% 55% at 60% 100%, " + rgba(mix(b, "#FFFFFF", 0.55), 0.6) + ", transparent 70%), " +
      "radial-gradient(30% 50% at 85% 100%, " + rgba(mix(b, "#000000", 0.2), 0.45) + ", transparent 70%)";
    return t;
  }

  function state(root) {
    return {
      intensity: root.getAttribute("data-wf-intensity") === "subtle" ? "subtle" : "full",
      dark: root.classList.contains("dark") || root.getAttribute("data-theme") === "dark"
    };
  }
  function clear(root) { KEYS.forEach(function (k) { root.style.removeProperty(k); }); }
  function apply(root, brand, extra) {
    clear(root);
    var b = norm(brand); if (!b) return null;
    var s = state(root), o = extra || {};
    s.ground = o.ground; s.ink = o.ink;
    var t = tokens(b, s);
    Object.keys(t).forEach(function (k) { root.style.setProperty(k, t[k]); });
    return t;
  }
  function saved() { try { return norm(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save(b) { try { b ? localStorage.setItem(KEY, b) : localStorage.removeItem(KEY); } catch (e) {} }

  w.WFBrand = { KEYS: KEYS, norm: norm, mix: mix, contrast: contrast, readable: readable, tokens: tokens, apply: apply, clear: clear, saved: saved, save: save };
})(window);
