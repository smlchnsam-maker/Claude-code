---
name: bloomberg-colour
description: Apply a Bloomberg-terminal-inspired color palette (near-black background, signature amber/orange primary text, electric blue and function-key accents, red/green up-down semantics) to dashboards, data tables, charts, terminal-style UIs, or editor/VS Code themes. Use when the user asks for "Bloomberg colour/color", "Bloomberg terminal style", "amber on black" or "orange on black" theming, a financial-terminal look, or a dark trading-desk UI. Palette is derived from the MIT-licensed "Berg" VS Code theme (github.com/jx22/berg), which was itself explicitly modeled on the Bloomberg terminal's interface.
---

# Bloomberg Colour

A dark, high-contrast palette that reproduces the look of the Bloomberg terminal: a
near-black canvas, bright amber/orange as the primary text color, and a small set of
saturated accents (electric blue, green, red, purple, yellow) reserved for function keys,
links, and up/down data.

## Provenance

These tokens are extracted from the **Berg** VS Code theme
(`https://github.com/jx22/berg`, MIT license, © jx22), which the author built
specifically to evoke the Bloomberg terminal's dark-background / bright-blue-and-orange
interface for reading headlines and text. Bloomberg does not publish an official color
spec, so treat this palette as a faithful terminal-inspired interpretation, not an
official Bloomberg brand asset — don't present it as Bloomberg's own design system, and
don't use the Bloomberg name/logo on anything built with it.

Full source values: `references/tokens.json` (with WCAG contrast notes) and
`references/tokens.css` (CSS custom properties, ready to `@import`/paste). The original
theme file is preserved as-is at `references/berg-theme.source.json` for provenance.

## Core palette

| Role | Hex | Use |
|---|---|---|
| Base background | `#000000` | Canvas / app background |
| Panel background | `#202020` | Cards, sidebars, table zebra-alt |
| Raised surface | `#282828` | Modals, tooltips, popovers |
| Hover / active surface | `#464646` | Row hover, pressed states |
| Border | `#646667` | Dividers, table rules |
| **Primary text (signature)** | `#f49f31` | Headlines, primary data values, terminal prompt text |
| Secondary text | `#d7d7d7` | Body copy, labels |
| Muted text | `#acacae` | Captions, placeholders, timestamps |

## Semantic / functional accents

| Role | Hex | Notes |
|---|---|---|
| Positive / up | `#5dc453` | Price increases, gains, success states |
| Negative / down | `#d54135` | Price decreases, losses, errors |
| Info / function key | `#4dc7f9` | Links, active cursor, primary interactive accent |
| Secondary blue | `#6d96d0` | Secondary links, keywords, less-urgent info |
| Warning | `#cd9731` | Caution states, pending/stale data |
| Highlight | `#fff799` | Search match / selection highlight background |
| Purple | `#68339c` / `#8c6eaf` | Find-match, tertiary categorical series |

Use amber (`#f49f31`) as the dominant "voice" of the UI the way the terminal does —
it's the color users associate with Bloomberg. Reserve blue for interactivity (links,
function keys, focus rings) and red/green strictly for directional data, never as
decorative color.

## Chart / data-viz categorical order

When coloring an unordered series (e.g. multiple tickers on one chart), cycle through
this order — it's built from the palette's most mutually distinguishable hues and holds
up on a black background:

```
#f49f31  amber
#4dc7f9  electric blue
#5dc453  green
#d54135  red
#8c6eaf  purple
#cd9731  yellow/warning
#6d96d0  soft blue
#16825d  deep green
```

For a true price chart (not categorical), don't use this order — use `positive`/`negative`
directly for the line/candle color based on direction.

## Accessibility

All ratios below are against the `#000000` base, computed with the standard WCAG relative
luminance formula (see `references/tokens.json` → `contrast_on_black`):

- Amber `#f49f31` on black: **9.85:1** — passes AAA for body text.
- Secondary `#d7d7d7` on black: **14.59:1**.
- Electric blue `#4dc7f9` on black: **10.85:1**.
- Green `#5dc453` on black: **9.49:1**.
- Red `#d54135` on black: **4.64:1** — passes AA for normal text, not AAA; avoid using it
  for small/thin text, prefer it for larger data values, icons, or paired with a bold weight.

Never rely on red/green alone to convey direction (colorblind accessibility) — pair with
a `+`/`-` sign or up/down glyph.

## Typography note

The terminal's real font is **Bloomberg Prop Unicode N** (only available via the
Bloomberg Professional client's supplemental fonts package). For anything outside an
actual terminal seat, fall back to a monospace stack, e.g.
`'IBM Plex Mono', 'SF Mono', 'Consolas', 'Menlo', monospace` — monospace is what sells
the "terminal" read even without the exact typeface.

## Applying the palette

1. **Web UI / dashboard**: `@import` or paste `references/tokens.css` and build components
   against the `--bbg-*` custom properties rather than hardcoding hex values.
2. **Charts (D3/Recharts/Chart.js/etc.)**: read the categorical/semantic hex arrays from
   `references/tokens.json` directly; keep the black/near-black background (`bg-base` /
   `bg-panel`) — the palette is calibrated for a dark canvas and will look muddy on white.
3. **VS Code / editor theme**: `references/berg-theme.source.json` is a complete,
   ready-to-use `color-theme.json` — copy it wholesale or crib individual token colors for
   a custom theme.
4. **Slide/deck or print**: keep the same background/text/accent roles; if the medium
   forces a light background, invert only the base surface (white/near-white) and keep
   amber, blue, red, and green as the accent set — don't lighten them, they're already
   tuned for legibility.
