/**
 * Warm Fusion Tailwind preset.
 *
 *   // Full (default, today's Warm Fusion)
 *   presets: [require("./tailwind.preset.js")]
 *
 *   // Subtle: same system, lower volume (one orange accent, hairlines, quiet type)
 *   presets: [require("./tailwind.preset.js").subtle]
 *   // or: require("./tailwind.preset.js").create({ intensity: "subtle" })
 *
 * Both modes also add `subtle:` and `full:` variants, so one page can respond to
 * <html data-wf-intensity="subtle|full"> (e.g. `subtle:rounded-wf-sm`).
 */
const plugin = (() => { try { return require("tailwindcss/plugin"); } catch (e) { return (fn) => ({ handler: fn }); } })();

/* Subtle token values (kept in step with tokens.css). */
const SUBTLE_LIGHT = {
    "--wf-ground": "#F4F3EF",
    "--wf-ground-2": "#ECEAE4",
    "--wf-surface": "#FFFFFF",
    "--wf-hairline": "#DDDAD2",
    "--wf-edge": "#141414",
    "--wf-border": "var(--wf-hairline)",
    "--wf-ink": "#141414",
    "--wf-ink-2": "#57544E",
    "--wf-muted": "#6A665E",
    "--wf-forest": "#121212",
    "--wf-pine": "#121212",
    "--wf-ink-inv": "#F2F0EA",
    "--wf-ink-inv-2": "#A7A39B",
    "--wf-code-bg": "#121212",
    "--wf-terra": "#FB5707",
    "--wf-terra-deep": "#D94600",
    "--wf-terra-display": "#D94600",
    "--wf-terra-text": "#B83B00",
    "--wf-terra-tint": "#FCE4D6",
    "--wf-on-terra": "#141414",
    "--wf-green": "#1E7445",
    "--wf-green-dark": "#1E7445",
    "--wf-green-tint": "#ECEAE4",
    "--wf-gold": "#ECEAE4",
    "--wf-gold-dark": "#57544E",
    "--wf-gold-tint": "#ECEAE4",
    "--amber-11": "#57544E",
    "--wf-blue": "#57544E",
    "--wf-blue-text": "#57544E",
    "--wf-blue-tint": "#ECEAE4",
    "--blue-9": "#57544E",
    "--wf-danger": "#B42318",
    "--wf-danger-tint": "#FBE5E2",
    "--wf-lime": "#ECEAE4",
    "--wf-sky": "#ECEAE4",
    "--wf-pink": "#ECEAE4",
    "--wf-peach": "#FCE4D6",
    "--wf-bw": "1px",
    "--wf-bw-thin": "1px",
    "--wf-bw-strong": "1.5px",
    "--wf-shadow": "none",
    "--wf-shadow-sm": "none",
    "--wf-shadow-lg": "none",
    "--wf-shadow-xs": "none",
    "--wf-r-xl": "8px",
    "--wf-r-lg": "6px",
    "--wf-r-md": "4px",
    "--wf-r-sm": "3px",
    "--wf-f-disp": "\"Space Grotesk\", -apple-system, sans-serif",
    "--wf-f-body": "\"Geist\", -apple-system, BlinkMacSystemFont, sans-serif",
    "--wf-f-mono": "\"Geist Mono\", ui-monospace, Menlo, monospace",
    "--wf-f-accent": "\"Doto\", \"Geist Mono\", monospace",
    "--wf-accent-ink": "var(--wf-terra-display)",
    "--wf-w-disp": "500",
    "--wf-w-ui": "500",
    "--wf-track-disp": "-0.03em",
    "--wf-btn-bg": "var(--wf-ink)",
    "--wf-btn-ink": "var(--wf-ground)",
    "--wf-btn-edge": "var(--wf-ink)",
    "--wf-btn-radius": "2px",
    "--wf-btn-font": "var(--wf-f-body)",
    "--wf-btn-weight": "500",
    "--wf-btn-shadow": "none",
    "--wf-btn-shadow-sm": "none",
    "--wf-btn-shadow-hover": "4px 4px 0 var(--wf-terra)",
    "--wf-btn-lift": "translateY(-2px)",
    "--wf-btn-press": "translateY(0)",
    "--wf-btn-shadow-press": "none",
    "--wf-btn2-bg": "var(--wf-surface)",
    "--wf-btn2-ink": "var(--wf-ink)",
    "--wf-btn2-edge": "var(--wf-hairline)",
    "--wf-btn2-bw": "1px",
    "--wf-btn2-shadow": "none",
    "--wf-btn2-shadow-sm": "none",
    "--wf-btn2-shadow-hover": "none",
    "--wf-btn2-lift": "none",
    "--wf-tag-radius": "2px",
    "--wf-tag-bw": "1px",
    "--wf-tag-size": "10.5px",
    "--wf-tag-weight": "500",
    "--wf-tag-track": "0.12em",
    "--wf-tag-ink": "var(--wf-muted)",
    "--wf-dialog-radius": "8px",
    "--wf-dialog-edge": "var(--wf-edge)",
    "--wf-dialog-bw": "1.5px",
    "--wf-dialog-shadow": "6px 6px 0 var(--wf-edge)",
    "--wf-dialog-from": "scale(0.97)",
    "--wf-nav-radius": "4px",
    "--wf-nav-shadow": "4px 4px 0 var(--wf-edge)",
    "--wf-sheet-bg": "var(--wf-ground)",
    "--wf-sheet-border": "1.5px solid var(--wf-edge)",
    "--wf-sheet-radius": "6px",
    "--wf-sheet-shadow": "6px 6px 0 var(--wf-edge)",
    "--wf-sheet-gap": "28px",
    "--wf-page-bg": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E\"), radial-gradient(120% 90% at 10% 0%, #EBA67F 0%, transparent 55%), #E2611B",
    "--wf-flare": "radial-gradient(40% 60% at 25% 100%, rgba(251,87,7,.55), transparent 70%), radial-gradient(35% 55% at 60% 100%, rgba(255,190,150,.6), transparent 70%), radial-gradient(30% 50% at 85% 100%, rgba(214,40,20,.45), transparent 70%)",
    "--wf-gutter": "76px",
    "--wf-gutter-num": "block",
    "--wf-row-pad": "40px",
    "--wf-row-gap": "0px",
    "--wf-list-divider": "1px dashed var(--wf-hairline)",
    "--wf-notch": "block",
    "--wf-dur": "220ms",
    "--wf-dur-fast": "140ms",
    "--wf-ease": "cubic-bezier(.22,1,.36,1)",
    "--wf-spring-ui": "260ms cubic-bezier(.22,1,.36,1)",
    "--wf-spring-page": "420ms cubic-bezier(.16,1,.3,1)",
    "--wf-enter": "wf-enter var(--wf-spring-page) both"
  };
const SUBTLE_DARK = {
    "--wf-ground": "#151515",
    "--wf-ground-2": "#1F1F1F",
    "--wf-surface": "#1C1C1C",
    "--wf-hairline": "#2A2A2A",
    "--wf-edge": "#000000",
    "--wf-border": "var(--wf-hairline)",
    "--wf-ink": "#F2F0EA",
    "--wf-ink-2": "#A7A39B",
    "--wf-muted": "#908C84",
    "--wf-forest": "#0D0D0D",
    "--wf-code-bg": "#0D0D0D",
    "--wf-terra-deep": "#FF7A33",
    "--wf-terra-display": "#FF7A33",
    "--wf-terra-text": "#FF7A33",
    "--wf-terra-tint": "#3A1A08",
    "--wf-on-terra": "#151515",
    "--wf-green": "#4CC38A",
    "--wf-green-dark": "#4CC38A",
    "--wf-green-tint": "#1F1F1F",
    "--wf-gold": "#1F1F1F",
    "--wf-gold-dark": "#A7A39B",
    "--wf-gold-tint": "#1F1F1F",
    "--amber-11": "#A7A39B",
    "--wf-blue": "#A7A39B",
    "--wf-blue-text": "#A7A39B",
    "--wf-blue-tint": "#1F1F1F",
    "--blue-9": "#A7A39B",
    "--wf-danger": "#FF6B5B",
    "--wf-danger-tint": "#3A1512",
    "--wf-lime": "#1F1F1F",
    "--wf-sky": "#1F1F1F",
    "--wf-pink": "#1F1F1F",
    "--wf-peach": "#3A1A08",
    "--wf-shadow": "none",
    "--wf-shadow-sm": "none",
    "--wf-shadow-lg": "none",
    "--wf-btn-bg": "var(--wf-ink)",
    "--wf-btn-ink": "#151515",
    "--wf-btn-edge": "var(--wf-ink)",
    "--wf-page-bg": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.3'/%3E%3C/svg%3E\"), radial-gradient(120% 90% at 10% 0%, #6B2A0C 0%, transparent 60%), #2A1206"
  };

function create({ intensity = "full" } = {}) {
  const subtle = intensity === "subtle";
  const base = {
  theme: {
    extend: {
      colors: {
        /* — Semantic DMaven Tokens — */
        ground: {
          DEFAULT: "var(--wf-ground, var(--sand-2, #F9F6F0))",
          2: "var(--wf-ground-2, var(--sand-3, #F1ECE0))",
        },
        surface: "var(--wf-surface, #FFFFFF)",
        forest: {
          DEFAULT: "var(--wf-forest, var(--slate-12, #001F51))",
          pine: "var(--wf-pine, #0A2D6E)",
        },
        ink: {
          DEFAULT: "var(--wf-ink, var(--slate-12, #001F51))",
          2: "var(--wf-ink-2, var(--slate-11, #27456D))",
          muted: "var(--wf-muted, var(--sand-11, #5E5646))",
          inv: "var(--wf-ink-inv, #F8FAFC)",
          "inv-2": "var(--wf-ink-inv-2, #CBD5E1)",
        },
        terra: {
          DEFAULT: "var(--wf-terra, var(--orange-9, #FB5707))",
          deep: "var(--wf-terra-deep, var(--orange-10, #D44200))",
          tint: "var(--wf-terra-tint, var(--orange-3, #FFF0EA))",
        },
        green: {
          DEFAULT: "var(--wf-green, var(--grass-9, #1BC67F))",
          dark: "var(--wf-green-dark, var(--grass-11, #006634))",
          tint: "var(--wf-green-tint, var(--grass-3, #E8F9F1))",
        },
        gold: {
          DEFAULT: "var(--wf-gold, var(--amber-9, #FFCB66))",
          dark: "var(--wf-gold-dark, var(--amber-11, #78350F))",
          deep: "var(--wf-gold-deep, var(--amber-10, #B45309))",
          tint: "var(--wf-gold-tint, var(--amber-3, #FFF8E8))",
        },
        blue: {
          DEFAULT: "var(--wf-blue, var(--blue-9, #3B86FE))",
          tint: "var(--wf-blue-tint, var(--blue-3, #EEF4FF))",
        },
        danger: {
          DEFAULT: "var(--wf-danger, var(--crimson-9, #E11D48))",
          tint: "var(--wf-danger-tint, var(--crimson-3, #FFEBE1))",
        },
        chip: {
          lime: "var(--wf-lime, var(--grass-3, #E1F8EC))",
          sky: "var(--wf-sky, var(--blue-3, #E2EEFF))",
          pink: "var(--wf-pink, #FCE7F3)",
          peach: "var(--wf-peach, var(--orange-3, #FFEBE1))",
        },

        /* — Standard Radix 12-Step Scales (Accessible Utility Mapping) — */
        sand: {
          1: "var(--sand-1)", 2: "var(--sand-2)", 3: "var(--sand-3)", 4: "var(--sand-4)",
          5: "var(--sand-5)", 6: "var(--sand-6)", 7: "var(--sand-7)", 8: "var(--sand-8)",
          9: "var(--sand-9)", 10: "var(--sand-10)", 11: "var(--sand-11)", 12: "var(--sand-12)",
        },
        slate: {
          1: "var(--slate-1)", 2: "var(--slate-2)", 3: "var(--slate-3)", 4: "var(--slate-4)",
          5: "var(--slate-5)", 6: "var(--slate-6)", 7: "var(--slate-7)", 8: "var(--slate-8)",
          9: "var(--slate-9)", 10: "var(--slate-10)", 11: "var(--slate-11)", 12: "var(--slate-12)",
        },
        orange: {
          1: "var(--orange-1)", 2: "var(--orange-2)", 3: "var(--orange-3)", 4: "var(--orange-4)",
          5: "var(--orange-5)", 6: "var(--orange-6)", 7: "var(--orange-7)", 8: "var(--orange-8)",
          9: "var(--orange-9)", 10: "var(--orange-10)", 11: "var(--orange-11)", 12: "var(--orange-12)",
        },
        grass: {
          1: "var(--grass-1)", 2: "var(--grass-2)", 3: "var(--grass-3)", 4: "var(--grass-4)",
          5: "var(--grass-5)", 6: "var(--grass-6)", 7: "var(--grass-7)", 8: "var(--grass-8)",
          9: "var(--grass-9)", 10: "var(--grass-10)", 11: "var(--grass-11)", 12: "var(--grass-12)",
        },
        amber: {
          1: "var(--amber-1)", 2: "var(--amber-2)", 3: "var(--amber-3)", 4: "var(--amber-4)",
          5: "var(--amber-5)", 6: "var(--amber-6)", 7: "var(--amber-7)", 8: "var(--amber-8)",
          9: "var(--amber-9)", 10: "var(--amber-10)", 11: "var(--amber-11)", 12: "var(--amber-12)",
        },
        crimson: {
          1: "var(--crimson-1)", 2: "var(--crimson-2)", 3: "var(--crimson-3)", 4: "var(--crimson-4)",
          5: "var(--crimson-5)", 6: "var(--crimson-6)", 7: "var(--crimson-7)", 8: "var(--crimson-8)",
          9: "var(--crimson-9)", 10: "var(--crimson-10)", 11: "var(--crimson-11)", 12: "var(--crimson-12)",
        },
      },
      boxShadow: {
        wf: "var(--wf-shadow, 5px 5px 0 var(--wf-border, #001F51))",
        "wf-sm": "var(--wf-shadow-sm, 3px 3px 0 var(--wf-border, #001F51))",
        "wf-lg": "var(--wf-shadow-lg, 8px 8px 0 var(--wf-border, #001F51))",
      },
      borderWidth: {
        wf: "var(--wf-bw, 2.5px)",
        "wf-thin": "var(--wf-bw-thin, 2px)",
      },
      borderRadius: {
        "wf-xl": "var(--wf-r-xl, 22px)",
        "wf-lg": "var(--wf-r-lg, 16px)",
        "wf-md": "var(--wf-r-md, 12px)",
        "wf-sm": "var(--wf-r-sm, 8px)",
        "wf-pill": "var(--wf-r-pill, 9999px)",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "sans-serif"],
        body: ['"Instrument Sans"', "sans-serif"],
        mono: ['"Space Mono"', "monospace"],
        arabic: ['"Amiri"', "serif"],
      },
      transitionDuration: {
        wf: "var(--wf-dur, 200ms)",
        "wf-fast": "var(--wf-dur-fast, 120ms)",
      },
    },
  },
  plugins: [],
  };

  base.theme.extend.colors.edge = "var(--wf-edge, #141414)";
  base.theme.extend.colors.hairline = "var(--wf-hairline, #DDDAD2)";
  base.theme.extend.fontFamily.accent = subtle ? ['"Doto"', '"Geist Mono"', "monospace"] : ['"Bricolage Grotesque"', "sans-serif"];
  base.theme.extend.boxShadow["wf-sheet"] = "var(--wf-sheet-shadow, 6px 6px 0 var(--wf-edge, #141414))";
  base.theme.extend.boxShadow["wf-dialog"] = "var(--wf-dialog-shadow, 8px 8px 0 var(--wf-border, #001F51))";
  base.theme.extend.boxShadow["wf-btn-hover"] = "var(--wf-btn-shadow-hover, 8px 8px 0 var(--wf-border, #001F51))";
  base.theme.extend.borderWidth["wf-strong"] = "var(--wf-bw-strong, 1.5px)";

  if (subtle) {
    // Fallbacks follow Subtle when the tokens are missing
    base.theme.extend.fontFamily.display = ['"Space Grotesk"', "sans-serif"];
    base.theme.extend.fontFamily.body = ['"Geist"', "sans-serif"];
    base.theme.extend.fontFamily.mono = ['"Geist Mono"', "monospace"];
    Object.assign(base.theme.extend.borderRadius, {
      "wf-xl": "var(--wf-r-xl, 8px)", "wf-lg": "var(--wf-r-lg, 6px)",
      "wf-md": "var(--wf-r-md, 4px)", "wf-sm": "var(--wf-r-sm, 3px)",
    });
    base.theme.extend.letterSpacing = { display: "-0.03em", label: "0.12em" };
    base.theme.extend.fontSize = { label: ["10.5px", { lineHeight: "1" }] };
  }

  base.plugins = [
    plugin(function ({ addVariant, addBase }) {
      addVariant("subtle", ':is([data-wf-intensity="subtle"] &)');
      addVariant("full", ':is([data-wf-intensity="full"] &)');
      if (subtle) {
        // Subtle values at :root, so the whole app is Subtle without the attribute
        addBase({
          ":root": { ...SUBTLE_LIGHT },
          ".dark, [data-theme=\"dark\"]": { ...SUBTLE_DARK },
        });
      }
    }),
  ];
  return base;
}

module.exports = create();
module.exports.create = create;
module.exports.full = create({ intensity: "full" });
module.exports.subtle = create({ intensity: "subtle" });
