# PLAN.md — jdalbpd.me build plan

Goal: site live as soon as possible. The agent writes all the code; JD approves each phase plan and gives design input.

One phase = one Claude Code session = one prompt (below each phase).
Start every session in **plan mode** (Shift+Tab in Claude Code): the agent proposes the phase plan, JD approves, then the agent builds.
Tick a box only after JD confirms it works.

**JD's own tasks** are marked **(JD)**: things only he can do (DNS, Figma links, copy, decisions).

---

## Phase 0 — Foundations and first deploy

Goal: a "hello world" live at jdalbpd.me, with the pipeline working end to end.

- [ ] Audit the existing repo (what's there, versions, anything to clean up)
- [ ] Astro + Tailwind installed and building
- [ ] Astro React integration + shadcn/ui initialized (following shadcn's Astro guide)
- [ ] Figma MCP connected and tested (agent reads one frame)
- [ ] `case-studies` repo added as a git submodule at `content/case-studies/`
- [ ] Provisional dark theme in shadcn's CSS variables + `--font-display` / `--font-body`
- [ ] Fonts loaded: Bricolage Grotesque + DM Sans
- [ ] GitHub Actions workflow deploys to GitHub Pages (with submodules checked out)
- [ ] `CNAME` file in `public/` with `jdalbpd.me`
- [ ] **(JD)** DNS records at the registrar (the agent tells JD which ones)
- [ ] **(JD)** Enable GitHub Pages + custom domain + HTTPS in the repo settings
- [ ] Live page at https://jdalbpd.me

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are starting Phase 0 — Foundations and first deploy.
Audit the current repo, then propose the plan for the whole Phase 0 checklist.
Wait for my approval, then build it.
```

## Phase 1 — Layout shell and languages

Goal: the skeleton of the whole site, navigable in EN and IT.

- [ ] Base layout (head, header, main, footer)
- [ ] Astro i18n routing: EN default at `/`, IT at `/it/`
- [ ] UI string dictionaries (`en`, `it`) + helper
- [ ] Header nav: Home, Case studies, Ideas, About
- [ ] Mobile nav with shadcn `Sheet`
- [ ] Language switch EN ⇄ IT (keeps you on the same page)
- [ ] Placeholder pages for all four sections in both languages
- [ ] 404 page
- [ ] **(JD)** Figma links for header and footer (optional — without them, the agent uses neutral defaults)

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 1 — Layout shell and languages.
Figma frames for header and footer: [PASTE FIGMA LINKS, or "none yet"].
Propose the plan, wait for my approval, then build it.
```

## Phase 2 — Case studies

Goal: all case studies from the submodule rendered on the site.

- [ ] Check 2–3 case-study READMEs for frontmatter or image-path issues before building
- [ ] Content collection reading `content/case-studies/*/README.md` (root README excluded)
- [ ] Frontmatter schema (title, subtitle, role, tools, tags, status, date, summary)
- [ ] Images inside case-study folders render correctly
- [ ] Index page: cards with shadcn `Card` + `Badge`
- [ ] Detail page: header from frontmatter + table of contents + body
- [ ] IT routes show EN content with the "available in English only" note
- [ ] Submodule update + redeploy updates the site

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 2 — Case studies.
First check the case-study READMEs and report anything that could break the build.
Then propose the plan, wait for my approval, and build it.
```

## Phase 3 — Home, Ideas and About

Goal: every page has real structure. After this phase, the site is ready to launch.

- [ ] Home: hero (name, role, positioning line), featured case studies, links to Ideas and About
- [ ] Ideas: `ideas` content collection (title, summary, status, link, date), index page, 2–3 entries
- [ ] About: bio, focus areas, links (LinkedIn, Behance, GitHub, email), CV download
- [ ] Pages match the Figma frames (when provided)
- [ ] **(JD)** Figma links for Home, Ideas, About (optional)
- [ ] **(JD)** Featured case studies, first Ideas entries, social links, CV PDF
- [ ] **(JD)** Final copy (can come after launch — placeholders are marked `TODO: copy`)

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 3 — Home, Ideas and About.
Figma frames: [PASTE LINKS, or "none yet"]. Featured case studies: [LIST].
First Ideas entries: [LIST]. Links: [LinkedIn, Behance, GitHub, email]. CV: [PATH].
Propose the plan, wait for my approval, then build it.
```

## Phase 4 — MVP polish and launch

- [ ] Meta title/description per page, in both languages
- [ ] Open Graph image and tags
- [ ] `hreflang` links between EN and IT pages
- [ ] Sitemap
- [ ] Favicon from the Dual Pixel icon (**(JD)** provides the SVG)
- [ ] Accessibility pass (contrast, focus states, keyboard nav, alt text)
- [ ] One Lighthouse run; fix only the red items
- [ ] **(JD)** Final review on mobile and desktop → launch 🚀

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 4 — MVP polish and launch.
Audit the site against the Phase 4 checklist, report what's missing,
propose the fixes, wait for my approval, then apply them.
```

## Phase 5 — Design tokens and governance (after launch)

- [ ] **(JD)** Final tokens exported from Figma (Token Studio → Style Dictionary)
- [ ] Map the generated tokens onto shadcn's CSS variables
- [ ] Check that no component needed changes (proof the token layer works)
- [ ] Token governance notes in the repo

**Prompt:**
```
Read CLAUDE.md and PLAN.md. We are on Phase 5 — Design tokens.
The Style Dictionary output is at [PATH]. Propose how to map it onto shadcn's
theme variables without changing components. Wait for my approval, then apply it.
```

---

## Open decisions

- [ ] Is the `case-studies` repo public? (If private, the deploy workflow needs an access token for the submodule.)
- [ ] Does the Figma file use a shadcn/ui Figma kit? (If yes, components map 1:1 to code.)
- [ ] Which side projects go in Ideas first?
- [ ] Which case studies are featured on Home?