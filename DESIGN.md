# Design

The apple.com product page, recoloured by the banana ripeness scale. Single light-committed theme.

## Colour

Strategy: full palette at band scale. Each section owns one full-bleed band; colour is never a scattered accent.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#1c1a14` | Text, primary buttons |
| `--ink-soft` | `#625c4c` | Secondary text on white and mist |
| `--paper` | `#ffffff` | Hero, week scene, how it works |
| `--mist` | `#f6f5f0` | Warm grey bands, footer |
| `--night` | `#0c0b08` | Retailers band |
| `--yellow` | `#f6cf3a` | App band, button fill on dark bands, selection |
| `--avocado` | `#1f4a2a` | Avocados band |
| `--kraft` | `#d8b98a` | Box drawing |

Yellow never carries text on white. Secondary text on a coloured band is tinted from that band (`--on-yellow-soft`, `--avocado-soft`, `--night-soft`).

Peel colour by stage lives in `src/lib/ripeness.ts` (`STOPS`): green `#5f9a45` at stage 1, yellow `#f6cf3a` at stage 5, spotted from 5.6, brown `#6b4723` at stage 9.

## Type

System stack led by `-apple-system` / SF Pro. Display: weight 700, tracking -0.035em, line-height 1.04; `h1` clamp(3rem, 10vw, 6rem), `h2` clamp(2.25rem, 6.4vw, 4.5rem). Subhead `.lede`: weight 500, clamp(1.25rem, 2.3vw, 1.75rem). Body 17px / 1.47. Small print 12–13px.

## Components

- **Banana** (`Banana.astro`): one drawing, `stage` prop 1–9, colour through `--peel` and `--spots`. Used in the nav mark, hero, week scene, box and phone.
- **Band**: `.band` plus `--mist`, `--night`, `--yellow`, `--avocado`. Content in `.wrap` (1080px) and usually `.stack` (centred).
- **Buttons**: pills, 48px tall. `--ink` on light bands, `--yellow` on dark bands, `--outline` as the secondary.
- **Nav**: 48px sticky bar, translucent white with backdrop blur. Links hide under 760px.
- **Footnotes**: `Fn.astro` superscripts link to the numbered list in the footer.
- **Hairline lists and tables**: `.steps`, `.licence`. No cards.

## Motion

- The week scene is the one authored moment: a 340vh section with a pinned panel; scroll progress drives each banana's peel colour. The day buttons jump to a day. Without JS or with reduced motion the section is static and the buttons set the day.
- The hero banana ripens from green once on load (1.4s).
- Easing `cubic-bezier(0.16, 1, 0.3, 1)`. `prefers-reduced-motion` removes all animation and transitions.
