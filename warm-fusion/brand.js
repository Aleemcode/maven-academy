/* Warm Fusion brand colour layer.
   One hex in, every accent token out, for Full and Subtle, light and dark.
   Backgrounds and greys are tinted toward the brand, the way Radix pairs
   each accent with its natural grey (mauve, slate, sage, olive, sand).
   Usage: WFBrand.apply(document.documentElement, "#2563EB")
          WFBrand.apply(root, "#2563EB", { tint: false })  // accent only, keep the greys
          WFBrand.clear(document.documentElement)
   The page remembers the choice under localStorage "wf-brand". */
(function (w) {
  var KEY = "wf-brand";
  var KEYS = [
    "--wf-terra", "--wf-terra-deep", "--wf-terra-display", "--wf-terra-text",
    "--wf-terra-tint", "--wf-on-terra", "--wf-traffic-1", "--wf-peach",
    "--wf-page-bg", "--wf-flare",
    "--wf-ground", "--wf-ground-2", "--wf-surface", "--wf-hairline", "--wf-edge", "--wf-ink", "--wf-ink-2",
    "--wf-muted", "--wf-forest", "--wf-pine", "--wf-border", "--slate-12", "--wf-code-bg", "--wf-ink-inv", "--wf-ink-inv-2"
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

  /* ---- OKLCH (for perceptual tints) ---- */
  function lin(x) { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }
  function delin(x) { return 255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055); }
  function toOklch(h) {
    var c = rgb(h).map(lin);
    var l = Math.cbrt(0.4122214708 * c[0] + 0.5363325363 * c[1] + 0.0514459929 * c[2]);
    var m = Math.cbrt(0.2119034982 * c[0] + 0.6806995451 * c[1] + 0.1073969566 * c[2]);
    var s = Math.cbrt(0.0883024619 * c[0] + 0.2817188376 * c[1] + 0.6299787005 * c[2]);
    var L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
    var a = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
    var b = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
    var H = Math.atan2(b, a) * 180 / Math.PI; if (H < 0) H += 360;
    return { l: L, c: Math.sqrt(a * a + b * b), h: H };
  }
  function oklch(L, C, H) {
    var hr = H * Math.PI / 180, a = C * Math.cos(hr), b = C * Math.sin(hr);
    var l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    var m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    var s = Math.pow(L - 0.0894841775 * a - 1.2914855480 * b, 3);
    return hex([
      delin(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
      delin(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
      delin(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
    ]);
  }

  /* ---- Radix-style natural pairing ----
     Radix pairs every accent with the grey scale tinted toward its hue:
     tomato…violet -> mauve, iris…cyan -> slate, mint…green -> sage,
     grass/lime -> olive, yellow…brown -> sand. We pick the family the same
     way, then build Warm Fusion's neutrals in that family's hue at our own
     lightness and warmth. A near-grey brand gets pure gray. */
  var FAMILIES = { mauve: 305, slate: 255, sage: 170, olive: 125, sand: 88, gray: 0 };
  function family(brand) {
    var o = toOklch(brand), h = o.h;
    if (o.c < 0.03) return "gray";
    if (h < 36 || h >= 285) return "mauve";
    if (h < 115) return "sand";
    if (h < 150) return "olive";
    if (h < 200) return "sage";
    return "slate";
  }
  /* [lightness, chroma] per token. Chroma is scaled to 0 for the gray family. */
  var NEUTRALS = {
    full: {
      "--wf-ground": [0.955, 0.016], "--wf-ground-2": [0.925, 0.02], "--wf-surface": [0.993, 0.006],
      "--wf-ink": [0.25, 0.04], "--wf-forest": [0.25, 0.04], "--wf-border": [0.25, 0.04], "--slate-12": [0.25, 0.04],
      "--wf-ink-2": [0.38, 0.035], "--wf-muted": [0.48, 0.028], "--wf-code-bg": [0.2, 0.03], "--wf-pine": [0.3, 0.05]
    },
    fullDark: {
      "--wf-ground": [0.18, 0.014], "--wf-ground-2": [0.215, 0.016], "--wf-surface": [0.245, 0.018],
      "--wf-ink": [0.955, 0.012], "--wf-ink-2": [0.79, 0.018], "--wf-muted": [0.65, 0.018], "--wf-code-bg": [0.14, 0.012]
    },
    subtle: {
      "--wf-ground": [0.963, 0.006], "--wf-ground-2": [0.935, 0.008], "--wf-hairline": [0.885, 0.01],
      "--wf-edge": [0.2, 0.008], "--wf-ink": [0.2, 0.008], "--wf-forest": [0.18, 0.006], "--wf-pine": [0.18, 0.006],
      "--slate-12": [0.2, 0.008], "--wf-ink-2": [0.45, 0.012], "--wf-muted": [0.52, 0.012], "--wf-code-bg": [0.18, 0.006],
      "--wf-ink-inv": [0.955, 0.006], "--wf-ink-inv-2": [0.72, 0.01]
    },
    subtleDark: {
      "--wf-ground": [0.2, 0.005], "--wf-ground-2": [0.235, 0.006], "--wf-surface": [0.225, 0.006], "--wf-hairline": [0.295, 0.008],
      "--wf-ink": [0.95, 0.008], "--slate-12": [0.95, 0.008], "--wf-ink-2": [0.73, 0.01], "--wf-muted": [0.65, 0.01],
      "--wf-forest": [0.15, 0.004], "--wf-code-bg": [0.15, 0.004]
    }
  };
  function neutrals(brand, opts) {
    var fam = family(brand), H = FAMILIES[fam], k = fam === "gray" ? 0 : 1;
    var set = NEUTRALS[(opts.intensity === "subtle" ? "subtle" : "full") + (opts.dark ? "Dark" : "")], t = {};
    Object.keys(set).forEach(function (key) { t[key] = oklch(set[key][0], set[key][1] * k, H); });
    return { family: fam, tokens: t };
  }
  function onColour(h, dark) { return contrast("#FFFFFF", h) >= contrast(dark, h) ? "#FFFFFF" : dark; }

  /* Tokens for a brand colour in a given intensity and theme. */
  function tokens(brand, opts) {
    var b = norm(brand); if (!b) return {};
    var subtle = opts.intensity === "subtle", dark = !!opts.dark;
    var n = (opts.tint === false && !subtle) ? null : neutrals(b, { intensity: opts.intensity, dark: dark }).tokens;
    var ground = (n && n["--wf-ground"]) || opts.ground || (dark ? "#151515" : (subtle ? "#F4F3EF" : "#F4F0E5"));
    var t = {
      "--wf-terra": b,
      "--wf-terra-text": readable(b, ground, 4.8),
      "--wf-traffic-1": b
    };
    if (!subtle) {
      t["--wf-terra-tint"] = rgba(b, 0.12);
      t["--wf-terra-deep"] = dark ? readable(b, ground, 4.5) : mix(b, "#000000", 0.18);
      t["--wf-on-terra"] = onColour(b, (n && n["--wf-ink"]) || opts.ink || "#14261D");
      if (dark) t["--wf-terra-on-dark"] = readable(b, ground, 4.8);
      return n ? Object.assign(n, t) : t;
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
    return n ? Object.assign(n, t) : t;
  }

  function state(root) {
    return {
      intensity: root.getAttribute("data-wf-intensity") === "subtle" ? "subtle" : "full",
      dark: root.classList.contains("dark") || root.getAttribute("data-theme") === "dark"
    };
  }
  /* Removes only what the last apply() set, so Theme Studio's own inline values survive. */
  function clear(root, skip) {
    var ks = root.__wfBrandKeys || KEYS.slice(0, 10);
    ks.forEach(function (k) { if (!skip || skip.indexOf(k) < 0) root.style.removeProperty(k); });
    root.__wfBrandKeys = null;
    return ks;
  }
  function apply(root, brand, extra) {
    var skip = (extra && extra.skip) || null;
    clear(root, skip);
    var b = norm(brand); if (!b) return null;
    var s = state(root), o = extra || {};
    s.ground = o.ground; s.ink = o.ink; s.tint = o.tint;
    var t = tokens(b, s);
    if (skip) skip.forEach(function (k) { delete t[k]; });
    Object.keys(t).forEach(function (k) { root.style.setProperty(k, t[k]); });
    root.__wfBrandKeys = Object.keys(t);
    return t;
  }
  function saved() { try { return norm(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function savedTint() { try { return localStorage.getItem(KEY + "-tint") !== "0"; } catch (e) { return true; } }
  function save(b, tint) { try { b ? localStorage.setItem(KEY, b) : localStorage.removeItem(KEY); localStorage.setItem(KEY + "-tint", tint === false ? "0" : "1"); } catch (e) {} }

  w.WFBrand = { KEYS: KEYS, norm: norm, mix: mix, contrast: contrast, readable: readable, tokens: tokens, neutrals: neutrals, family: family, apply: apply, clear: clear, saved: saved, savedTint: savedTint, save: save };
})(window);
