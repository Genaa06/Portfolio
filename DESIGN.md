# DESIGN.md — Ghina Portfolio

Design anchor for the site in `Profile/`. Read this before changing the look.

## Read
A personal portfolio for recruiters, in a **candlelight-in-the-machine** language: deep indigo night, warm amber light, one living 3D object. It leans on the creative-developer family but stays readable first.

- Visual risk (variance): 7 / 10
- Motion: 6 / 10
- Density: 4 / 10

## Functional contract
- **Why it exists:** a recruiter should leave knowing who Ghina is, what she has built, and how to reach her.
- **Visible within 3 seconds:** her name, "Software & Game Developer", and that she is open to new opportunities.
- **Must be possible:** open any project's details, reach GitHub / live demos, copy the email, switch Arabic ⇄ English.

## Signature
The hero **core**: a Fibonacci point sphere with two orbit rings, a moving amber spark, and her main tools (Unity, C#, PHP, MySQL) riding the rings. It tilts toward the cursor, and points near the cursor warm up like candlelight. The palette comes from her own games: the candle world of WICK and the dark facility of The Game Knows.

## Colour roles
| Token | Value | Role |
|---|---|---|
| `--void` | `#0B0A18` | page background |
| `--deep` | `#100E22` | alternate section band |
| `--surface` | `#16132C` | cards, panels |
| `--surface-2` | `#1E1A3A` | raised / hover surface |
| `--line` | `rgba(255,255,255,.07)` | default 1px border |
| `--line-2` | `rgba(255,255,255,.13)` | strong border, focus-adjacent |
| `--ink` | `#F2EFFB` | headings |
| `--ink-2` | `rgba(242,239,251,.84)` | body text |
| `--muted` | `rgba(242,239,251,.62)` | secondary text |
| `--amber` | `#FFB547` | primary accent, CTA, active state |
| `--amber-2` | `#FFD08A` | accent text on dark |
| `--violet` | `#A595FF` | secondary accent (depth, links in prose) |

Rules: amber is the only CTA colour. Violet never carries text over 1 line. No gradient text. No neon outer glow; light comes from soft radial fields only.

## Type
- Display: **Readex Pro** 500/700 (Arabic + Latin in one family). Tight tracking on Latin display (-0.03em); 0 in Arabic.
- Body/UI: **IBM Plex Sans Arabic** 400/500/600. Body 16–17px; line-height 1.7 (Latin) / 1.85 (Arabic).
- No italics anywhere. Emphasis = weight or colour.
- Numbers: `font-variant-numeric: tabular-nums` in dates, GPA, durations.

## Layout
- Container max 1240px, fluid gutters `clamp(20px, 5vw, 64px)`.
- 12-column grid ≥ 1024px; content re-flows (not shrinks) at 1024 / 768 / 430.
- Hero: text 7 cols + core 5 cols on desktop; core sits above the text on tablet/mobile.
- Projects: two featured cards (full width, split media/text) + a 2-column grid; single column below 768px.

## Depth (donor DNA)
From **Linear**: translucent hairline borders (`rgba(255,255,255,.07/.13)`), near-zero button fill `rgba(255,255,255,.04)` for secondary buttons, tight display tracking, 0.85 modal backdrop.
From **ElevenLabs**: coloured, very low-opacity shadows (here amber-tinted `rgba(255,181,71,.06)`) and shadow-as-border rings instead of heavy drop shadows.

Radius: 10px buttons, 14px cards, 20px media frames. Shadows never exceed 24px blur.

## Motion
- Durations: micro 150ms, UI 240ms, reveals 600ms, never longer than 900ms (loader excluded).
- Easing: `cubic-bezier(.2,.7,.2,1)` for entrances, `ease-out` for hover. No `ease-in`, no `transition: all`, only transform/opacity animated.
- Moments: loader (once per session) → name letters rise → sections reveal on scroll → card tilt, magnetic buttons, custom cursor on fine pointers.
- `prefers-reduced-motion`: no loader, no cursor, static core frame, no reveals or tilt.

## Do / Don't
- Do keep every fact traceable to her reports, repos or certificates.
- Do keep Arabic and English text in `content.js` only. Components render from data.
- Don't add skill percentages, invented links or a LinkedIn that doesn't exist.
- Don't add new accent colours, glassmorphism or decorative blobs.
