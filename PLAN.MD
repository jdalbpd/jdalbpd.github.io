# PLAN.md — jdalbpd.me build plan

Goal: site live as soon as possible. The agent writes all the code; JD approves each phase plan and gives design input.
Look = JD's Figma design file. Page structure = Figma Make prototype. (Details in CLAUDE.md.)

One phase = one Claude Code session = one prompt (below each phase).
Start every phase with `/clear`, then **plan mode** (Shift+Tab): the agent proposes the plan, JD approves, then it builds.
Tick a box only after JD confirms it works.

**(JD)** marks tasks only JD can do.

---

## Phase 0 — Foundations, tokens and first deploy

Goal: a "hello world" live at jdalbpd.me, already using the real tokens and fonts.

- [ ] Audit the existing repo (what's there, versions, anything to clean up)
- [ ] Astro + Tailwind installed and building
- [ ] Astro React integration + shadcn/ui initialized (following shadcn's Astro guide)
- [ ] Figma MCP connected and tested (agent reads the color primitives frame `2125-1815`)
- [ ] **Primitive color tokens** extracted from Figma into one CSS file (`--onyx-*`, `--ether-*`, `--core-*`, etc.)
- [ ] **Semantic tokens**: shadcn theme variables mapped to primitives (dark only)
- [ ] Contrast report of text tokens (list only — no value changes)
- [ ] Agent proposes a free-for-web replacement for Roobert TRIAL
- [ ] Fonts loaded: Bricolage Grotesque, the Roobert replacement, JetBrains Mono
- [ ] `case-studies` repo added as a git submodule at `content/case-studies/`
- [ ] GitHub Actions workflow deploys to GitHub Pages (with submodules checked out)
- [ ] `CNAME` file in `public/` with `jdalbpd.me`
- [ ] **(JD)** DNS records at the registrar (the agent tells JD which ones)
- [ ] **(JD)** Enable GitHub Pages + custom domain + HTTPS in the repo settings
- [ ] Live page at https://jdalbpd.me

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are starting Phase 0 — Foundations, tokens and first deploy.
Audit the current repo, then propose the plan for the whole Phase 0 checklist.
Wait for my approval, then build it.
```

## Phase 1 — Layout shell, header, footer and languages

Goal: the skeleton of the whole site, navigable in EN and IT, with the real header and footer.

- [ ] Base layout (head, header, main, footer) with the hero background gradient from the design
- [ ] Header from Figma (`2125-3479`, top bar): logo, My work, Ideas, About, EN/IT switch, "Get in touch" button
- [ ] Button component (shadcn Button restyled: primary filled, secondary outlined — as in the design)
- [ ] Mobile header + nav with shadcn `Sheet` (`2125-3841`)
- [ ] Footer from Figma (`2125-3604`)
- [ ] Astro i18n routing: EN default at `/`, IT at `/it/`
- [ ] UI string dictionaries (`en`, `it`) + helper
- [ ] Placeholder pages for all four sections in both languages
- [ ] 404 page

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 1 — Layout shell, header, footer and languages.
Use the Figma MCP to read the header (2125-3479), mobile header (2125-3841) and footer (2125-3604).
Propose the plan, wait for my approval, then build it.
```

## Phase 2 — Home

Goal: the Home page matching JD's Figma design on desktop and mobile.

- [ ] Hero (`2125-3479` / `2125-3841`): availability line, title, name, "Systems before screens" tagline, skill chips, two CTAs, large outlined logo
- [ ] Expertise grid — 5 cards (`2125-3804` / `2125-4099`)
- [ ] Case studies section (`2125-3513` / `2125-3869`) — placeholder cards for now (real data in Phase 3)
- [ ] How I work — 4 steps (`2125-3663` / `2125-3959`)
- [ ] Token showcase with ambient glow (`2125-3725` / `2125-4021`) — the panel shows the **real** site tokens
- [ ] Visual check against the Figma frames (desktop + mobile); list the differences

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 2 — Home.
Use the Figma MCP to read every Home frame listed in PLAN.md (desktop and mobile).
Propose how you'll split the page into components, wait for my approval, then build it.
```

## Phase 3 — Case studies

Goal: all real case studies from the submodule on the site.

- [ ] Check 2–3 case-study READMEs for frontmatter or image-path issues before building
- [ ] Content collection reading `content/case-studies/*/README.md` (root README excluded)
- [ ] Frontmatter schema (title, subtitle, role, tools, tags, status, date, summary)
- [ ] Case-study card component (same as the Home cards) — Home now shows real featured case studies
- [ ] Index page: grid of cards (structure from the Make prototype, look from JD's design)
- [ ] Detail page: header (title, subtitle, role, tools, tags, status badge) + in-page nav + body
- [ ] "Product Reality" section styled as a distinct callout
- [ ] Images inside case-study folders render correctly
- [ ] IT routes show EN content with the "available in English only" note
- [ ] **(JD)** Choose the featured case studies for Home

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 3 — Case studies.
First check the case-study READMEs and report anything that could break the build.
Featured on Home: [LIST]. Propose the plan, wait for my approval, then build it.
```

## Phase 4 — Ideas and About

- [ ] Ideas: `ideas` content collection (title, summary, status, link, date), index page, 2–3 entries
- [ ] About: bio, skills/toolchain (grouped by category), "currently building: Specform" note, contact links, CV download
- [ ] Both built from existing components and tokens (no new visual styles)
- [ ] **(JD)** First Ideas entries, social links, email, CV PDF
- [ ] **(JD)** Final copy (can come after launch — placeholders are marked `TODO: copy`)

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 4 — Ideas and About.
First Ideas entries: [LIST]. Links: [LinkedIn, Behance, GitHub, email]. CV: [PATH].
Propose the plan, wait for my approval, then build it.
```

## Phase 5 — MVP polish and launch 🚀

- [ ] Meta title/description per page, in both languages
- [ ] Open Graph image and tags
- [ ] `hreflang` links between EN and IT pages
- [ ] Sitemap
- [ ] Favicon from the logo
- [ ] Accessibility pass (focus states, keyboard nav, touch targets, alt text) + updated contrast report for JD
- [ ] One Lighthouse run; fix only the red items
- [ ] **(JD)** Final review on mobile and desktop → launch

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 5 — MVP polish and launch.
Audit the site against the Phase 5 checklist, report what's missing,
propose the fixes, wait for my approval, then apply them.
```

## Phase 6 — Extra features (after launch)

- [ ] Case studies index: filter by tag (Fintech, Design Systems, Concept Project, AI)
- [ ] Case studies index: grid / list view toggle (one dataset, two components)
- [ ] Per-case-study token panel (optional `tokens` field in frontmatter — real values only)
- [ ] Previous / next case-study navigation
- [ ] "Built with" line in the footer (Astro, Tailwind, tokens)

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 6 — Extra features.
Propose the plan for the Phase 6 checklist, wait for my approval, then build it.
```

## Phase 7 — Token pipeline and governance (later)

- [ ] **(JD)** Export Figma variables (Token Studio → Style Dictionary)
- [ ] Generated file replaces the hand-written primitives file
- [ ] Check that no component needed changes (proof the token layer works)
- [ ] Token governance notes in the repo

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 7 — Token pipeline.
The Style Dictionary output is at [PATH]. Propose how to replace the primitives file
without changing components. Wait for my approval, then apply it.
```

---

## Open decisions

- [x] Accent color: Figma `ether/500` (#00DAFF)
- [x] Roobert: the agent picks a free-for-web replacement in Phase 0
- [x] Contrast: keep design values for now; JD iterates later
- [ ] Is the `case-studies` repo public? (If private, the deploy workflow needs an access token for the submodule.)
- [ ] Which side projects go in Ideas first?
- [ ] Which case studies are featured on Home?