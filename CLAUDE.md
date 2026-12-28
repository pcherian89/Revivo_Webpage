# CLAUDE.md — rules for working on the Revivo website

**Read this whole file before making any change.** It encodes brand, accuracy and engineering decisions that must hold
across sessions. Also read `AGENTS.md` (Next.js 16 has breaking changes — consult `node_modules/next/dist/docs/`).

## 1. Positioning

Revivo is **a global AI solutions-building company for the complete sports ecosystem.** It works with sports
organizations to understand operational, commercial, performance, participation, safety and governance problems, then
designs and builds the appropriate AI-powered system around their workflows.

Revivo is **not**: only a coaching, athlete-performance or fitness company; a fixed catalogue of products; an
India-specific company; or Revivo IQ. The twelve capabilities are illustrative systems Revivo can configure and
build. Never write "Our Products" or "Request a demo". **Products are not a website category.** Revivo products are
linked to capabilities internally in `src/content/products.ts` and appear only once the owner approves them
(`showcase: true` plus a product page). **One product, one home** (owner decision, Nov 2026): a showcased product has
exactly one home capability, a capability is home to at most one showcased product, and other uses are described on
the product's own page (enforced by `check:copy`).

## 2. Approved language

- **Master tagline (exactly as written, hero h1 only): "Pulse of Sport. Mind of the Game."** (approved Oct 2026) — two
  sentences, one statement, one `h1`, on two lines ("Pulse of Sport." / "Mind of the Game."), same size and weight,
  line-height ≈0.92. "Pulse" is lime; "Mind" is white and lights lime for a moment each time the running light
  reaches a core (hero signal core, Intelligence Layer: `lightMind()` in `signal-clock.ts`; trial, owner reviewing, Dec 2026). The running pulse never sits between
  the lines (desktop: beneath the buttons; phones: beneath the headline). No other slogans on the homepage. "AI" stays out of the tagline (overused) and appears once in the hero,
  in the supporting copy ("AI-powered digital solutions"). Retired taglines: "AI built for the pulse of sport.",
  "Pulse of Sport. Power of AI."
- Eyebrow: "CUSTOM AI SYSTEMS FOR SPORT" (owner decision, Dec 2026; replaced "Digital solutions for sport")
- Supporting copy: "Revivo builds AI-powered digital solutions for sport, helping organisations develop athletes, engage
  audiences, manage events and make better decisions." (one phrase per area, in area order)
- British English throughout visible copy (organisation, programme, analyse).
- Primary action everywhere: **"Start a conversation"** (`/#start`) — replaced "Start with your challenge" (sounded like a game). Panel action "Discuss this with us"; form button "Send message". Hero secondary: "Explore the signal" (`#explore`).
- Process statement: "We start with the problem—not the technology." Final CTA: "What is your organisation not seeing yet?"
- Page title: "Revivo — Pulse of Sport. Mind of the Game." Social title: "Pulse of Sport. Mind of the Game." Social description: "AI-powered digital solutions built around the
  people, decisions and systems that keep sport moving."
- **Retired — never use:** "AI that gives sport a pulse", "Sport, intelligently built", "From silence to signal",
  "Build the unseen advantage", "Find the flatline", "AI for fitness and sports", any India-based positioning.
- Capability language: plain English a sports administrator understands; never claim a product, integration or AI
  function already exists. Each capability has a one-line `short` description and a panel structured as
  The problem → What Revivo can build (workflows + automation) → How AI helps (2–3 specific examples, distinct from
  ordinary automation) → The benefit (no promised results). Humans stay responsible for approvals and decisions.
- The four areas, in display order (owner decision, Nov 2026): Athletes & Performance, Growth & Engagement, Events &
  Operations, Funding & Governance (id `management-reporting`), each with **three** capabilities (12 in total; merged
  from 16 in Nov 2026, retired ids mapped in `retiredCapabilityIds`). Write capability copy in very simple everyday
  English (short sentences, no jargon such as "leverage", "streamline", "stakeholders", "solution"); each capability
  has a "For:" line (`audience`, ≤8 words) shown in its panel. The Intelligence Layer is a visual device, never a separately deployed platform.
- Keep client examples varied (gyms, academies, teams, leagues, federations, events, venues, government and community
  programmes, foundations/CSR, sports businesses, media). Do not over-index on coaches or athletes.
- Required qualifier in the explorer and panels: "Illustrative possibilities. Every Revivo system is designed around the
  client's workflows, users, data and objectives."
- Copy limits (enforced by `npm run check:copy`): hero statement ≤35 words, explorer intro ≤40, capability short ≤14,
  problem ≤35, build ≤45, benefit ≤30, audience ≤8, 2–3 AI examples of ≤16 words, process step ≤20, exactly 4 zones ×
  3 capabilities. The check also fails if an unapproved product name appears in the copy.

## 3. Prohibited claims (never add, even if asked casually — confirm with the owner first)

- Describing capabilities as finished products, or fake screenshots/dashboards implying deployed systems
- Invented customers, partners, testimonials, logos, metrics or case studies; "Trusted by" without real clients
- Superlatives; guaranteed revenue, performance or outcomes
- Injury prediction, medical diagnosis, health monitoring, or fully autonomous decisions
- Advanced computer vision presented as existing — describe it as a scoped pilot or R&D engagement
- Calling third-party foundation models "proprietary AI"; implying the founder's past employers are clients
- Certifications or legal compliance Revivo has not obtained; generated founder photos
- Revivo IQ or other sub-brands on this site (until approved)

## 4. Design system

Tokens live in `src/app/globals.css` (`@theme`). Palette: near-black `canvas`, `raised`, `surface` (panels), warm
white `ink`, greys `muted`/`subtle`, graphite `line`, **lime `#CCFF00` only for the signal, active states and primary
actions**, `amber` for form errors only.

**Typography — the Revivo IQ family:** Barlow Condensed **700** for headlines, labels and buttons; Manrope **400/500**
for body and navigation. Two families, three weights. Sizes (at a 1440px laptop): hero ≈76px
(`text-hero` clamp 2.75→4.75rem), section titles ≈48px (`text-title` clamp 2→3.125rem), `text-subtitle` ≈24px,
`text-lead` ≈18px, body 16px, `text-small` 13px, `.label` 12px uppercase. Headline max two lines on laptops.
Content width ≈1200px; body copy `measure` 34rem.

**Spacing:** `container-site` (≈1280px content; padding 20–24 / 32–48 / 56–72px), `section-y` (44–64px mobile,
64–88px desktop). No spacer elements, no full-viewport sections. Hero: content height on phones/tablets; min(72svh, 42rem) from 1024px.

**Logo:** `src/components/brand/RevivoLogo.tsx` — horizontal lockup in header/footer (≥24px tall), symbol for icons.

**Buttons:** condensed bold labels in rounded pills (`rounded-full`), lime primary, outlined secondary.

Never use: purple/blue AI gradients, robots/brains, glass blobs, card grids, fake dashboards, background video,
particles, SVG turbulence or large blur filters, scroll hijacking, typewriter/glitch effects, ECG/hospital-monitor visuals, wobbly or hand-drawn-looking lines.

## 5. The Revivo Signal Journey

Story: live sports signal → Revivo intelligence → solution domains → organized action.

1. **Hero (`HeroSignal`)** — pure SVG + CSS, measured from the real layout. Desktop (owner decision, Nov 2026): a
   straight lime track (dim) runs beneath the buttons — after headline, copy and actions — makes one crisp pulse under
   the word "Pulse", passes five data marks, reaches a small **signal core** (concentric rings) on the centre axis and
   turns straight down into the explorer. The hero photograph sits above it on the right and ends before the line;
   they never cross. Below 1024px the order is headline → pulse →
   copy → buttons: the line runs along the right gutter past the copy and buttons, then steps back to the rail. A bright light **runs through the track continuously**
   and the core ripples as it arrives. The light is driven by the shared **signal clock** (`src/lib/signal-clock.ts`):
   one light, one timeline — it flows from the hero straight down the explorer trunk into the Intelligence Layer and
   lights it up (core flash). Paused off-screen; static under reduced motion. Geometry in `src/lib/signal.ts`:
   straight runs, one corner radius, right-angled connectors — never wobble. No background
   texture: the "Perforated Signal" dot texture was removed (owner decision, Nov 2026) — it made scrolling feel
   jittery. No faint grids or field markings either. Performance: the signal SVGs and the masked photographs sit on
   their own compositor layers (`.gpu-layer`); no backdrop-filter blur on the sticky header.
2. **Explorer (`DomainExplorer`)** — progressive and interactive. A large "Revivo Intelligence Layer" button (with a
   hand cue, "Tap to activate") waits for the visitor. Activating it sends a pulse to each of the four domains in turn;
   choosing a domain sends a pulse to each of its three capabilities in turn; a capability opens `DomainPanel` (desktop
   right panel ≈46vw; mobile bottom sheet). Nothing opens by itself: the visitor clicks each area — except a deep link
   (`/home#<capability-id>`, e.g. from the Prototypes menu), which opens its capability directly (map shown lit, no
   pulse sequence) and keeps the address bar on the open capability so Back from a prototype returns to it. The travel dot
   fades out after each run so no node looks selected by accident. Desktop: tree; below 1024px: vertical rail. One moving pulse at a time
   (`useTravel`). Server/no-JS render shows the whole map; reduced motion reveals instantly. Branches are a clean,
   symmetric tree: every child of one parent shares one stem and one horizontal bus (`orthogonal(a, b, busY)`),
   fixed-size anchors, equal column gaps, opaque lime tints (`DIM_LIME`/`MID_LIME`) so overlaps never double up.
3. **After the explorer** — no converge line. The process (`ProcessScene`) sits on a continuous rail with a light
   that keeps running through the four steps (CSS keyframes, each step's `FieldGlyph` lights as it passes —
   scattered signals → a pattern → structure → the connected signal; horizontal on
   desktop, vertical on mobile). Next to the form, `EchoSignal` ("Your signal") answers as the visitor types
   (`revivo:typing` event) plus a quiet idle pulse, with "What happens next" (three steps). The lower page stays calm.

## 5b. Gateway and homepage are two pages (owner decision, Nov 2026)

- `/` — the cinematic **Gateway** (`src/app/page.tsx`, `src/components/gateway/`): the clean background artwork
  (`src/assets/pilot/00-gateway.png`, CSS background, preloaded), the real `RevivoLogo` inside the page's `h1`, one
  homepage-style pulse (CSS light, hidden under reduced motion) and a real "Enter Revivo" link to `/home`. No site
  header/footer on this page. Old deep links (`/#start`, `/#explore`…) are forwarded to `/home#…`.
- `/home` — the full homepage (`src/app/home/page.tsx`). Logo, nav, CTAs and "Back to the homepage" link here.
- The whole artwork is always shown: landscape screens fit it (min(100vw, 16:9 of the height)); upright iPads show
  the upright artwork (`00-gateway-portrait.png`, 1199:1312) whole with the button beneath; phones (portrait, aspect
  ≤ 2:3) show the tall 9:16 artwork (`00-gateway-phone.png`) edge to edge with the button on its dark floor. In both,
  the logo sits in the dark centre with the pulse just beneath it (30% of the artwork wide on every device, drawn at
  the homepage signal's line weight). Its ends fade into the dark (never touching an athlete) and a long comet light
  (bright head, soft body and tail) runs through it every 4.2s, lighting the heartbeat as it passes.

## 5c. Photographs are never cropped (owner decision, Nov 2026)

Every photograph is shown whole on every device: each frame uses the photo's own shape (16:9 for the set; the
hero photo 1318:1193), so `object-cover` never trims anything. Atmospheric photos (area backdrop, process photo)
fade at their own edges instead of being cut. Check with the crop audit before changing any image frame.

## 5d. Revivo Pathway prototype (owner approved, Nov 2026)

The first clickable prototype behind a capability. Shown as proof inside a capability, never as a product category:
`/pathway` (indexed page: what it is, how it works, safeguards, "Try the prototype" + "Start a conversation"; copy in
`src/content/pathway.ts`), `/pathway/demo` (the self-contained HTML in `public/pathway-demo.html`, rewritten in
`next.config.ts`, `noindex`), a "Related Revivo product" link in the Talent Identification & Development panel, a quiet
"Prototype" chip on that capability in the explorer, one line under the process steps ("See a prototype working.") and
a footer link. Always "Revivo Pathway" (never "Pathway" alone), always "prototype" and "fictional data"; never
"launch", "available now" or "demo request". Navigation (owner decision, Nov 2026): a **"Prototypes"** menu (desktop
disclosure, phone menu group) lists each prototype under its capability — capability name first, "Revivo Pathway ·
prototype" beneath — and each entry opens that capability's panel (`/home#<capability-id>`); the panel shows a
"Working prototype" block with "Try the prototype" and "About …". Entries come from `prototypeNavEntries()`
(`src/content/prototype-nav.ts`). More prototypes: add `prototype: true`, `href` and `demoHref` in `products.ts`; at
three or more, add a `/prototypes` page. No Gateway entry.

**Revivo Impact** (owner approved, Nov 2026) follows the same pattern: `/impact` (copy in `src/content/impact.ts`),
`/impact/demo` (`public/impact-demo.html`, the final offline build from the Impact project, `noindex`), home capability
Funding, Grants & Programmes; its sponsorship side is described on `/impact` only (one product, one home). The process
proof line links to both prototypes. Always "Revivo Impact", "prototype" and "fictional data"; no real money moves.

## 6. Component structure

- `src/content/explorer.ts` — the four zones and twelve capabilities (single source for map, HTML and panels).
- `src/content/products.ts` — internal product ↔ capability links; only showcased products reach the browser.
- `src/content/home.ts` — hero, process and final CTA copy. `src/content/enquiry.ts` — form options.
- `src/components/scenes/` — `HeroScene`, `ProcessScene`, `FinalCtaScene`.
- `src/components/explorer/` — `DomainExplorer`, `DomainPanel`, `SignalNode`, `useAnchors`, `useTravel`.
- `src/components/signal/` — `HeroSignal`, `EchoSignal`, `SignalGlyph`. Geometry: `src/lib/signal.ts`; shared light
  timeline: `src/lib/signal-clock.ts`.
- `src/components/enquiry/EnquiryForm.tsx` (homepage + `/contact`; listens for `revivo:prefill`, emits `revivo:typing`).
- Motion via the `m` component only (`LazyMotion strict`) plus Motion's `animate()` for signal travel. No GSAP,
  Three.js, WebGL, canvas or particle libraries. The hero text sequence is CSS so it renders without JavaScript.
- Reduced motion: paths drawn, no travel, all interactions intact.

## 7. Responsive rules

Mobile-first; one codebase. Check at **375, 768, 1024, 1440px**. No horizontal overflow; fluid `clamp()` type; touch
targets ≥ 44px; tap equivalents for every hover; headline + primary CTA visible immediately on mobile; split layouts
become vertical stories; the explorer is a vertical rail below 1024px; no pointer effects on touch.

## 8. Accessibility

WCAG 2.2 AA: semantic landmarks and headings, skip link, visible lime focus rings, accessible mobile menu (focus trap,
Escape, focus return), ARIA tabs with arrow-key support, labelled form fields with inline errors + error summary,
contrast ≥ 4.5:1 for text, never colour-only meaning.

## 9. Testing requirements (before every commit)

```bash
npm run lint && npm run typecheck && npm run build
```

Also run `npm run check:copy`. Then preview with `npm run start` and check: the four widths above for overflow and layout; keyboard path (skip link →
nav → hero actions → zone tabs (arrow keys) → capabilities → panel (Escape, focus return) → form); reduced motion (static complete hero); contact form invalid
submit, valid submit without email env (fallback appears), and with Resend configured if keys are available.
Lighthouse targets: accessibility ≥ 95, SEO ≥ 95, CLS ≤ 0.1, LCP ≤ 2.5s, INP ≤ 200ms.

Do not deploy, buy services, or add credentials without the owner's explicit approval. Never commit `.env*` files
other than `.env.example`.

@AGENTS.md
