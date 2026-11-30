---
name: awwwards-portfolio-builder
description: Build a distinctive, award-grade personal portfolio website that does not look AI-generated, using the patterns, stack, and quality bar of Awwwards winners (Vite, GSAP, Lenis, optional WebGL, GitHub Pages deploy). Use this skill whenever the user wants to build, redesign, improve, or audit a personal portfolio, developer portfolio, creative portfolio, or "Awwwards-style" site, asks for scroll animation, page transitions, preloaders, custom cursors, GSAP or Lenis setups, wants a site that "doesn't look like AI made it", or asks for a prompt or plan for a portfolio, even if they never say "Awwwards" or "skill".
---

# Awwwards Portfolio Builder

Build a personal portfolio that a human art director and a developer jury would take seriously. The goal is a complete, working, deployable site with a specific point of view, strong performance, and real content.

## What the jury actually scores (design to this, not to effects)

Awwwards weights: Design 40%, Usability 30%, Creativity 20%, Content 10%. Design plus Usability is 70% of the score, so fundamentals beat spectacle. Sites that win Site of the Day are then sent to the Developer jury, which scores Semantics/SEO, Animations/Transitions, Accessibility, WPO (performance), Responsive Design, and Markup/Meta-data; a score above 7 earns the Developer Award.

Three traits separate a winner from a "nice" site: art direction (a specific idea, visible even in a static frame), directed motion (choreography, not effects bolted on), and performance (smooth on a mid-range phone). Missing any one of them caps the result.

## Workflow

Run these phases in order. Do not write code before Phase 1 is reviewed.

### Phase 0: Intake (ask at most one question, and only if essential)

Collect or infer: name and role, audience, the one job of the site, 3 to 6 real projects with problem, role, stack, outcome, links, contact links, and any visual references the person already likes. If content is missing, build with visible `[FILL]` markers in a single content file. Never invent metrics, clients, testimonials, awards, or quotes.

Check the person's context before choosing the stack. A beginner in frontend should get a simpler stack (see "Stack decision").

### Phase 1: Design plan (no code)

Write a compact plan with these headings:

1. Concept: one sentence from the person's real subject matter. The concept governs nav labels, loader text, cursor states, and the signature interaction. Reference sites do this well: Maria Vasilyeva's portfolio frames everything as music; Corentin Bernadou's is Swiss-inspired editorial.
2. Color: 4 to 6 named hex values with roles. Derive them from a named physical reference (road signs, survey maps, printed timetables, lab notebooks). State contrast ratios.
3. Type: one or two typefaces with roles. If two, make them structurally different. Fluid scale with `clamp()`. Body line length under 80 characters.
4. Layout: grid description plus ASCII wireframes per page, with alignment stated.
5. One memorable moment: a single signature interaction. Everything else stays quiet.
6. Motion budget: every animation, trigger, duration, easing.
7. Voice: five sample lines of copy.

### Phase 2: Review against the banned list

Compare the plan to "AI tells" below. If any part is what you would produce for any portfolio, revise it and say what changed. Also run the second-wave check: telling a model "no purple" pushes it to warm cream with a terracotta accent, or near-black with one acid-green accent. Those are defaults too. Keep them only when the named physical reference in Phase 1 justifies them.

### Phase 3: Build

Write every file completely. No placeholders, no abbreviated code, no "rest of file". If output limits approach, stop at a file boundary and say which file comes next.

### Phase 4: Audit

Run the audit in "Quality gates", report PASS or FAIL with evidence, fix failures, and remove one decorative element before finishing.

### Phase 5: Deploy

Provide the build config and CI workflow for GitHub Pages (see "Deploy").

## AI tells (ban list)

Typography and color
- Inter, Roboto, Arial, Poppins, Montserrat, or `system-ui` as the design face. Treat Space Grotesk and Instrument Serif as suspect defaults.
- Purple-to-blue or indigo gradients, gradient text, glow shadows, glassmorphism.
- Cream plus terracotta, or near-black plus acid-green, chosen by default rather than by reference.
- Tinted near-black (`#0B0B0B`, `#111`) standing in for black without reason.

Layout and components
- Centered hero with a pill badge and two buttons.
- Three identical rounded cards with icons; one radius and one soft grey shadow on everything.
- Skeleton of hero, features, testimonials, CTA, footer.
- Skills as progress bars, percentages, or logo walls.
- Stats band with numbers; emoji used as icons; "Hi, I'm X 👋".

Typographic chrome
- Tracked-out ALL-CAPS eyebrow above every heading.
- Middle-dot meta strings, `WORD — fragment` labels, `→` on every link.
- Accenting one word in a headline.
- `01 / 02 / 03` markers on content that is not a sequence.
- Monospace as shorthand for "technical".

Motion
- Fade-and-slide-up on every section, hover lift on every card, bouncing scroll arrows, infinite tech-logo marquees, parallax everywhere, custom cursor on touch devices.

Copy
- passionate, leverage, cutting-edge, seamless, innovative, crafting digital experiences, transforming ideas into reality.
- Lorem ipsum, "Project Title", invented numbers.

What replaces them: a concept-driven structure, real project content, structural devices that encode information (numbering only for real sequences, borders that group related things), and one orchestrated moment of motion.

## Reference patterns researched from award-winning portfolios

Adapt the mechanism, never the layout.

| Pattern | Seen in | Implementation note |
|---|---|---|
| Single governing concept | Maria Vasilyeva, Corentin Bernadou | Name nav, loader lines, and cursor states from the concept |
| Plain typographic project index with interactive previews | Guillaume Colombel 2026 | A real list of links; preview follows pointer and appears on focus |
| Lenis driven by the GSAP ticker, one instance surviving route changes | Thibault Guignand, Trionn, Corentin Bernadou | Singleton service, see recipe |
| Preloader that locks scroll then releases it into the hero reveal | FUTURE THREE, Joffrey Spitzer | `lenis.stop()` then `lenis.start()` |
| Two-timeline mask/curtain page transition | Flim (ToyFight) | Cover, navigate, reveal |
| Kinetic type that never blocks reading | Mat Voyce | SplitText on the hero heading only |
| Restraint, grid rhythm, performance discipline | Uncommon Studio, By-Kin | Animate transform, opacity, clip-path only |
| Content as JSON, `animations/`, `services/`, page controllers | Corentin Bernadou, Thibault Guignand | Folder architecture below |
| Opt-in reduced experience, designed 404 | Hassan Shahzad (GitHub project) | Footer motion toggle plus on-concept 404 |
| Mainstream stack chosen to show mastery of common tools | Thibault Guignand | Prefer GSAP + Lenis over exotic libraries |

Typical award-portfolio stacks seen in published case studies: GSAP with Lenis is near-universal; Three.js, OGL, or React Three Fiber appear when the concept needs WebGL; Astro, Next.js, Nuxt, Vite, and Webflow all appear. The stack matters less than the art direction and the discipline.

## Stack decision

Default for most people, especially those new to frontend and deploying to GitHub Pages:

- Vite (latest stable) with vanilla JavaScript ES modules
- Multi-page static site (one HTML file per route) with a custom GSAP curtain transition; real HTML per route is good for SEO and Semantics scoring
- `gsap` latest 3.x installed from the public npm package. All plugins, including SplitText, are free for commercial use since Webflow's acquisition, so never add an `.npmrc` token or tell users to join a paid club
- `lenis` latest 1.x
- Plain CSS with custom properties and BEM-style names
- Fonts self-hosted via Fontsource, one critical font preloaded
- WebGL (OGL or Three.js) only if the concept needs it, lazy-loaded on one route

Choose Astro or Next.js instead only if the person already uses them or needs a CMS. Verify current package versions with `npm view <package> version` before pinning.

## Folder architecture

```
src/
├─ main.js                 # boot: motion check, fonts, lenis, preloader, page controller
├─ content/site.json       # all copy, links, project data
├─ styles/                 # tokens.css, base.css, layout.css, components.css
├─ core/                   # gsap.js, lenis.js, motion.js, transitions.js
├─ components/             # preloader, cursor, nav, work-index, signature, motion-toggle
├─ pages/                  # home, work, case, about, contact controllers
└─ utils/                  # dom, math, idle
```

## Recipes

### Lenis synced to GSAP

```js
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export const lenis = new Lenis();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

Create the instance only when the user has not requested reduced motion. For internal scrollable regions such as modals, add `data-lenis-prevent`.

### Reduced motion and pointer capability

```js
const mm = gsap.matchMedia();
mm.add(
  {
    motion: '(prefers-reduced-motion: no-preference)',
    reduce: '(prefers-reduced-motion: reduce)',
    fine: '(hover: hover) and (pointer: fine)',
  },
  (ctx) => {
    const { motion, fine } = ctx.conditions;
    if (motion) { /* scroll-linked and decorative animation */ }
    if (motion && fine) { /* custom cursor */ }
    return () => { /* cleanup is automatic for GSAP objects created here */ };
  }
);
```

Under `reduce`, show final states instantly and keep functional feedback without movement.

### Preloader gating scroll

```js
lenis.stop();
const tl = gsap.timeline({
  onComplete: () => { lenis.start(); document.documentElement.classList.add('is-ready'); },
});
tl.to('.loader__line', { /* concept-specific status lines */ })
  .to('.loader', { autoAlpha: 0, duration: 0.5 })
  .add(playHeroReveal());
```

Show it once per session using `sessionStorage` wrapped in try/catch. Skip it under reduced motion. Never hide content that is already in the HTML from crawlers.

### Hero text reveal

```js
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(SplitText);

SplitText.create('.hero__title', {
  type: 'lines',
  mask: 'lines',
  autoSplit: true,
  onSplit(self) {
    return gsap.from(self.lines, { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.08 });
  },
});
```

`autoSplit` and `onSplit` need GSAP 3.13 or newer. Animate the hero heading only, then verify with a screen reader that the heading is still announced correctly.

### Multi-page curtain transition

- Intercept clicks on same-origin links; ignore modified clicks, `target`, `download`, and hash-only links.
- Cover timeline of about 0.6 s on `clip-path` or `transform`, then `location.assign(url)`.
- On the next page, an inline `<head>` script reads a `sessionStorage` flag and sets `data-entering` so the first paint is already covered; play the reveal after fonts are ready.
- Handle `pageshow` with `event.persisted` to reset the overlay after back/forward navigation.
- With JavaScript off or reduced motion on, links navigate normally with no overlay.

### Custom cursor

Only under `(hover: hover) and (pointer: fine)`. Use `gsap.quickTo` for x and y. Keep the native cursor over form fields, never obscure focus rings, mark the element `aria-hidden="true"`.

### Work index

A real `<ul>` of links. Show the preview on hover and on keyboard focus. On touch devices show the cover inline. Give preview images `width` and `height`.

## Content rules

- Case studies follow: problem, the person's role, decisions and trade-offs, stack, outcome, what they would change. Outcomes are real or omitted.
- Present unfinished work honestly (for example "design prototype in Figma").
- Voice: first person, plain verbs, sentence case, specific nouns, short sentences. Each element does one job.
- Keep all copy in one `site.json` so the person can edit without touching code. End with a numbered list of every `[FILL]` still open.
- Generate project covers from code (SVG, canvas, CSS using the tokens) until real screenshots exist. Document the image slots in the README.

## Performance rules

- Animate only `transform`, `opacity`, `clip-path`. Never animate layout properties. No `transition: all`.
- Images in AVIF or WebP with `width`/`height`; lazy-load below the fold; LCP image gets `fetchpriority="high"` and is never lazy.
- Dynamic `import()` for WebGL and non-critical interaction code after `requestIdleCallback` (with a `setTimeout` fallback).
- WebGL safeguards: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`, pause when hidden or offscreen, dispose resources, static fallback if WebGL is unavailable.
- Targets on mobile: Lighthouse Performance 90 or higher; Accessibility, Best Practices, SEO 95 or higher; LCP under 2.5 s, CLS under 0.1, INP under 200 ms.

## Accessibility and semantics

- Landmarks, one `h1` per page, logical heading order, skip link first.
- Visible, designed `:focus-visible` states; full keyboard use of menu and index; menu with `aria-expanded`, focus trap, Escape to close.
- Contrast at least 4.5:1 for text; tap targets at least 44 by 44 px.
- Meaningful `alt`; empty `alt=""` only for decorative generated art.
- Unique `<title>` and description, canonical, Open Graph and Twitter tags, `theme-color`, JSON-LD `Person`, `sitemap.xml`, `robots.txt`.
- Responsive from 320 px to 2560 px with no horizontal scroll.
- Footer "Reduce motion" toggle that overrides the system preference and persists safely (try/catch around storage).

## Quality gates (run before declaring done)

1. `rg -n -i "lorem|inter\b|roboto|poppins|from-purple|to-indigo|rounded-2xl|passionate|cutting-edge|seamless|leverag" src *.html` returns nothing unjustified.
2. Count of non-user-triggered animations equals the Phase 1 motion budget.
3. No animated layout properties, no `transition: all`, no leftover `will-change`.
4. Site is usable with JavaScript disabled and with reduced motion on.
5. Keyboard-only walk reaches every interactive element in a sensible order.
6. Every route has unique title, description, canonical, OG tags.
7. Build size and first-load JS reported; Lighthouse labelled as measured or expected.
8. Skeptical art-director critique at 375 px and 1440 px; remove one decorative element.

How to evaluate inspiration like a juror: screenshot the hero and check the static frame stands on its own; throttle CPU 4x and network to Fast 3G and confirm it stays smooth; watch transitions between states rather than the pages; toggle `prefers-reduced-motion` and confirm a graceful path.

## Deploy (GitHub Pages)

- `vite.config.js`: multi-page `build.rollupOptions.input` listing every HTML entry; `base` from an environment variable (`/` for `username.github.io`, `/repo-name/` for project pages).
- `.github/workflows/deploy.yml`: checkout, setup-node, `npm ci`, `npm run build`, configure-pages, upload-pages-artifact with `dist`, deploy-pages; permissions `contents: read`, `pages: write`, `id-token: write`. Verify the current major version of each action before writing the file.
- Designed `404.html` at the repo root that links home.
- README with setup, content editing, image slots, and measured results.

## Output format

1. Phase 1 plan, then the review notes.
2. Every file in full, each preceded by its exact path.
3. Audit table with PASS/FAIL and evidence.
4. Commands to run and deploy.
5. Numbered list of content still needed.
6. At most three next improvements ordered by effect on the Awwwards criteria.

## Honesty notes

- Stack details for individual winning sites come from the developers' own published case studies and showcase listings, not from inspecting live source code. Treat them as reported, and verify in DevTools before claiming a site uses a specific library.
- Do not promise an award. Awwwards scoring is a jury and community judgment; this skill raises the quality floor and the distinctiveness of the work.
