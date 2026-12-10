# Autisync website: DESIGN.md

How autisync.com looks today, written from the code. Give this file to whoever
(or whatever) builds a new page or section, so it matches the pages around it.

Where the values live:

- `src/app/globals.css`: page background and text, the body font.
- `src/app/motion.css`: the `--ax-*` colours, the reveal-on-scroll and the button motion.
- `src/app/layout.tsx` and `src/app/fonts/`: the self-hosted fonts.
- `src/app/(main)/crm/crm.module.css`: the tokens for the dark funnel pages.
- `src/app/components/`: the shared navigation, footer, buttons and funnel shell.

If this file and the code disagree, the code is right and this file needs fixing.

## 1. Visual theme and atmosphere

The site has two looks, and a page is one or the other, never a mix.

**The main site** (home, services, about, portfolio, contact, the country
pages). A black hero with a white headline and one gold button, then
light sections (white, pale grey, warm off-white) with white cards, and a
charcoal footer. Confident and plain: big headings, short paragraphs, gold used
for the one thing to click.

**The funnel pages** (`/crm` and its industry pages, `/quiz`, `/tools`,
`/websites/step-inside`, and their Portuguese versions under `/pt`). Charcoal
from top to bottom, warm off-white text, gold used sparingly, one question or
one offer per screen. These pages have their own header and footer
(`FunnelShell`, `QuizShell`), their own fonts, and nothing that leads away from
the one action.

## 2. Colour palette and roles

### Shared

| Name | Hex | Role |
|---|---|---|
| Autisync gold | `#B98B2F` | The brand colour: button fills, focus rings, icons. Written as `var(--autisync-gold,#B98B2F)` where a section can be re-skinned |
| Gold, for text | `#B28228` | Gold words and links on a light background, hover states, and the motion layer (`--ax-gold`). A touch darker so it reads as text |
| Ink | `#1C1C1C` | The footer, dark cards, the dark button, and what a gold button turns into on hover |
| Soft ink | `#3B3B3B` | Dark headings and body text where black is too hard |

### Main site

| What | Value |
|---|---|
| Hero | `bg-black`, white text |
| Sections | `bg-white`, `bg-gray-50`, `bg-gray-100`, and the warm `#F7F5F1` |
| Headings | `text-gray-800` (some `text-gray-900`, `#3B3B3B`) |
| Body text | `text-gray-600` and `text-gray-500` |
| Card outline | `ring-1 ring-gray-200` or `border-gray-200` |
| Soft gold panel | `--ax-gold-soft` `#F6EEDD` |
| Hairline | `--ax-line` `#E6E2DA` |
| WhatsApp button | `#25D366` (theirs, not ours; only on WhatsApp links) |

### Funnel pages (tokens on `.page`)

| Token | Value | Role |
|---|---|---|
| `--bg` | `#141414` | The page |
| `--bg-2` | `#1c1c1b` | Raised panels |
| `--line` | `#2e2d2a` | Borders |
| `--fg` | `#f4f2ed` | Text |
| `--muted` | `#aaa59a` | Secondary text |
| `--gold` | `#c99a3c` | Gold on dark: eyebrows, the highlighted word, button hover |
| `--gold-2` | `#b98b2f` | Button fill |
| `--gold-soft` | `rgba(185, 139, 47, 0.14)` | A gold-tinted panel |
| `--err` | `#e0795f` | Field errors |
| `--field` | `#1f1f1e` | Input background |

On the funnel pages a gold button has dark text (`#141414`). On the main site a
gold button has white text. Do not swap them.

## 3. Typography

**Main site.** The body rule in `globals.css` sets `Arial, Helvetica,
sans-serif`, and that is what every main-site page renders in today. Geist and
Geist Mono are bundled and wired to `font-sans` / `font-mono`, but nothing
applies them yet. Until that is decided, a new section sets no font of its own
and inherits the body's.

| Role | Classes |
|---|---|
| Hero headline | `text-5xl font-semibold text-white` |
| Page or section heading | `text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl`, with `[text-wrap:balance]` |
| Smaller section heading | `text-3xl font-semibold text-gray-800` |
| Line above a heading | `text-base text-[var(--autisync-gold,#B98B2F)]` (sentence case), or the small label `text-xs font-semibold uppercase tracking-widest` in gold |
| Body | `text-base` or `text-lg`, `leading-relaxed`, `text-gray-600` |
| Small print, captions | `text-sm`, `text-xs` |
| Buttons and navigation | `text-sm font-medium` or `font-semibold` |

Weights are `font-semibold` first, `font-bold` for the largest headings,
`font-medium` for navigation.

**Funnel pages.** Outfit for headings (`--display`) and DM Sans for text
(`--body`), both self-hosted. Body is `400 17px/1.6`. Headings have
`letter-spacing: -0.02em`, `line-height: 1.08` and `text-wrap: balance`; `h2`
is `clamp(30px, 4.2vw, 44px)` at weight 700, `h3` is 21px at 600. The eyebrow
is `600 13px`, uppercase, `letter-spacing: 0.14em`, in `--gold`. The one
oversized statement per page (`.statementTitle`) is weight 900, uppercase,
`clamp(54px, 9vw, 120px)`, with a single word in gold.

Fonts are always the local files in `src/app/fonts` (SIL Open Font License),
loaded with `next/font/local`. Never `next/font/google`: the build must not
depend on Google.

## 4. Component stylings

**Gold button, main site.** `bg-[var(--autisync-gold,#B98B2F)] text-white`, `rounded-md`,
`px-4 py-2`, `text-sm font-medium`; on hover it becomes `#1C1C1C`. Add the
class `fx-btn` for the site's button motion: the fill grows from where the
pointer enters, the button lifts 2px, and it presses down on click.

**Dark button, main site.** `bg-[#1C1C1C] text-white`, turning gold on hover
(`hover:bg-[#B98B2F]`).

**Pills** (country switch, filters). `rounded-full`, `px-4 py-1.5`,
`text-sm font-semibold`; the chosen one is filled.

**Cards, main site.** White, `rounded-2xl`, `p-6`, `ring-1 ring-gray-200` or a
soft `shadow`. On a dark section: `rounded-2xl border border-gray-700
bg-[#1C1C1C]/60 p-6 shadow-lg`, or glass (`bg-white/5 border border-white/10`).

**Navigation.** A light bar with `text-sm font-medium` links. The services
menu is a white panel with a large soft shadow; each row has a 40px
`rounded-xl` icon tile that tints gold on hover.

**Footer.** `bg-[#1C1C1C] text-gray-200`, with a `rounded-2xl` call-to-action
strip (`border-white/10 bg-white/[0.04]`) above the columns.

**Forms, main site.** White fields, `1px solid #e5e7eb`, 6px radius,
`10px 12px` padding; focus is a gold border with a soft gold ring.

**Funnel components** (`crm.module.css`): `.btn` is `600 16px`, `16px 24px`
padding, 10px radius; `.btnGold` fills with `--gold-2`; `.btnGhost` is a
`--line` outline. `.card` is `--bg` with a `--line` border, 16px radius and
`clamp(22px, 3vw, 34px)` padding. `.input` is 16px text on `--field`, 9px
radius, `12px 14px` padding. `.wrap` is 1120px wide with fluid side padding.

**Icons.** `lucide-react`. In gold on the main site; `w-5 h-5` in a tile,
`w-3.5 h-3.5` beside text.

## 5. Layout principles

- Main site sections are `py-20` (some `py-16`, a few tall ones `py-32`), with
  content in `max-w-7xl` (wide grids), `max-w-5xl` or `max-w-3xl`, and
  paragraphs held to `max-w-2xl`.
- Headings and their intro paragraph are usually centred; cards sit in a grid
  under them.
- Sections alternate background (white, grey, warm, dark) so the page reads as
  distinct steps.
- Funnel sections are `padding-block: clamp(64px, 9vw, 112px)` inside `.wrap`.
- One primary action per screen. A funnel page repeats the same action; it
  does not add a second one.

## 6. Depth and elevation

Main site: light, soft shadows. `shadow` and `shadow-sm` on cards, `shadow-lg`
on raised cards and dark tiles, `shadow-2xl` on modals and large overlays. The services menu uses `0 8px 40px rgba(0,0,0,0.12)`.

Funnel pages: almost no shadow. Depth comes from `--bg-2` panels and `--line`
borders on the charcoal ground; only floating collage tiles carry a deep
shadow.

Radius: `rounded-md` for main-site buttons, `rounded-full` for pills,
`rounded-2xl` for cards (`rounded-3xl` for the largest feature panels); 10px
buttons and 16px cards on the funnel pages.

## 7. Motion

One standard for the main site, in `motion.css`, switched on by `SiteMotion`:

- `.rv`: a section fades up 22px the first time it comes into view (0.7s,
  `--ax-ease` `cubic-bezier(.22, 1, .36, 1)`). Stagger children with `--rv-d`.
- `.rv-step`: numbered steps pop in one after another, with a gold ring.
- `.rv-count`: big numbers count up, in tabular figures.
- `.fx-btn`: the button motion described above.

Without JavaScript nothing is hidden. With "reduce motion" on, movement is
removed and only short fades remain. New motion goes through these classes;
it does not add its own library or its own timings.

## 8. Do's and don'ts

Do:

- Decide first whether the page is main site or funnel, and use only that look.
- Give every section its own background and its own text colour (see section 9).
- Use gold for the one action, and for one highlighted word at most.
- Keep prices, offers and results exactly as the business has stated them.
- Write both languages: English and European Portuguese, each in its own route.

Don't:

- Don't invent testimonials, client logos, certifications or numbers.
- Don't put white text on gold on a funnel page, or dark text on gold on the main site.
- Don't add a third gold. `#B98B2F` for fills, `#B28228` for gold text on light, `#c99a3c` for gold on charcoal.
- Don't use the indigo, pink or cyan that survive in a few older blocks (`#6366F1`, `#EC4899`, `#06B6D4`) in anything new.
- Don't load fonts from Google, and don't add a new typeface.
- Don't put navigation that leads away on a funnel page.

## 9. Responsive behaviour

- Tailwind's breakpoints: `sm` 640px, `md` 768px, `lg` 1024px. Headings step up at `sm` (`text-4xl` to `sm:text-5xl`); grids go from one column to two or three at `md` or `lg`.
- Funnel type and spacing are fluid (`clamp(...)`), so they need no breakpoints for size.
- The floating WhatsApp button sits bottom right on every page; leave room for it (the footer already has extra bottom padding on phones).
- `globals.css` turns the page background to `#0a0a0a` and the text to `#ededed` when the visitor's device is in dark mode. Sections that set their own background are unaffected, so a section that sets no background, or no text colour, changes with the device. Always set both.

## 10. Agent prompt guide

Quick reference:

- Gold fill `#B98B2F` · gold text on light `#B28228` · gold on charcoal `#c99a3c` · ink `#1C1C1C` · funnel page `#141414` · funnel text `#f4f2ed`
- Main-site button: `fx-btn bg-[var(--autisync-gold,#B98B2F)] text-white rounded-md px-4 py-2 text-sm font-medium hover:bg-[#1C1C1C]`
- Main-site section: `py-20` + a background + `max-w-7xl mx-auto px-4`
- Main-site heading: `text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl`
- Funnel page: wrap in `FunnelShell`, use the classes in `crm.module.css`

Prompts that work:

- "Add a section to the main site following DESIGN.md: main-site look, its own background and text colour, the `.rv` reveal, one gold `fx-btn`. English and Portuguese."
- "Build a funnel page following DESIGN.md: `FunnelShell`, charcoal tokens, Outfit and DM Sans, one action repeated, no outside navigation."
- "Check this page against DESIGN.md at 390px wide and with the device in dark mode, and list what does not match."
