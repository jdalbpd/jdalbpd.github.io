# CLAUDE.md — jdalbpd.me

Persistent context for Claude Code. Read this file and `PLAN.md` at the start of every session.

## Project

Personal portfolio of JD (José David Albarrán), Senior Product Designer — design systems, design engineering, fintech.
Operating philosophy: **systems before screens**. The site itself must prove it: everything is driven by tokens and reusable components.
Domain: **jdalbpd.me** (fixed — never suggest changing it).

Goal: **get the site live as soon as possible**, then iterate. You write all the site code. JD reviews, approves and gives design input.

## Working rules — ALWAYS ASK

- At the start of each phase: propose a plan (files to create/change, dependencies to install, commands to run) and **wait for JD's approval**.
- Once JD approves the phase plan, carry it out without asking for each step.
- Stop and ask again before:
  - anything that is **not** in the approved plan (new dependency, folder structure change, different approach)
  - pushing to GitHub, deploying, or touching DNS/domain settings
  - git commands that change history or remotes
- One phase at a time. Don't start work from a later phase.
- At the end of each phase: summarize what changed in a few plain-English bullets (JD is a non-native speaker), tell JD how to check it (`npm run dev`, URL to open), and update the checklist in `PLAN.md` after JD confirms.
- If something is unclear, ask. Don't guess.

## Stack

- **Astro** (static output) + **Tailwind CSS**
- **shadcn/ui** for UI components, through Astro's **React integration**
- Content: Astro Content Collections
- Hosting: GitHub Pages, deployed with GitHub Actions, custom domain jdalbpd.me
- Environment: WSL (Ubuntu), Claude Code in the terminal
- Design source: Figma, through the Figma MCP server

Check the current Astro, Tailwind and shadcn/ui docs (including shadcn's Astro installation guide) before you set anything up. Do not rely on memory for config syntax.

## Design sources (Figma)

There are two Figma sources. They have different jobs:

### 1. JD's design file — the LOOK (source of truth for visuals)
File: `https://www.figma.com/design/gXbXZGE1S9St4m5ZyDgt0y/jdalbpd.github.io-Sept.2026`

| What | node-id |
|---|---|
| Whole page "Astro design, Dec-2026 - Claude agent" | `2125-979` |
| Color primitives (core, logic, ether, fusion, onyx, amber, flame, critical) | `2125-1815` |
| Home desktop — header + hero | `2125-3479` |
| Home desktop — expertise grid | `2125-3804` |
| Home desktop — case studies section | `2125-3513` |
| Home desktop — design process ("How I work") | `2125-3663` |
| Home desktop — token showcase | `2125-3725` |
| Site footer | `2125-3604` |
| Home mobile — hero | `2125-3841` |
| Home mobile — expertise cards | `2125-4099` |
| Home mobile — case studies | `2125-3869` |
| Home mobile — how I work | `2125-3959` |
| Home mobile — token showcase | `2125-4021` |

Match these frames faithfully: colors, type, radii, spacing, gradients, ambient glows, the large outlined logo in the hero.

### 2. Figma Make prototype — the ARCHITECTURE (page structure only)
File: `https://www.figma.com/make/IHVshspHgHtcAVgDmWouew/Execute-Action`

Use it only as a reference for **page structure and section order** of the pages JD hasn't designed yet: Case Studies index, Case Study detail, About.
- **Do not copy its code.** It's a single-page Vite app with inline styles everywhere.
- **Do not copy its content.** The name ("Jordan Devereux"), projects (Meridian, Lattice DS, Clearpath), metrics, roles and availability line are all invented placeholders.
- **Do not copy its visual values** (Inter/JetBrains Mono, #22D3EE, its token names). The look comes from JD's design file.

For pages with no Figma frame (Ideas, About, Case Studies index, Case Study detail): build them from the same components, tokens and patterns used in JD's Home design, following the Make prototype's structure.

## Pages

| Page | Route (EN) | Route (IT) | Source |
|---|---|---|---|
| Home | `/` | `/it/` | site repo |
| Case studies (index + detail) | `/case-studies/` | `/it/case-studies/` | `cases-studies` repo (submodule) |
| Ideas (side projects) | `/ideas/` | `/it/ideas/` | site repo, `src/content/ideas/` |
| About | `/about/` | `/it/about/` | site repo |

Header nav (from the design, extended): logo → Home, **My work** (case studies), **Ideas**, **About**, EN/IT switch, **Get in touch** button.

## Design tokens

Tokens come from JD's Figma file **now** (no more provisional values). Two layers:

1. **Primitives** — one CSS variable per Figma color variable, keeping Figma's names and scale, e.g. `--onyx-950`, `--onyx-800`, `--onyx-500`, `--ether-500`, `--core-500`. Read the exact values from the color primitives frame (`2125-1815`) and from the variables used in the Home frames. Don't guess values.
2. **Semantic** — **shadcn's theme variables** (`--background`, `--foreground`, `--card`, `--primary`, `--primary-foreground`, `--muted`, `--muted-foreground`, `--accent`, `--border`, `--ring`, `--radius`, etc.) point to primitives. Example: `--background: var(--onyx-950)`, `--primary: var(--ether-500)`, `--border: var(--onyx-800)`.

Rules:
- Components use only semantic tokens (through Tailwind classes like `bg-background`, `text-muted-foreground`). Never raw hex values or arbitrary values in components.
- Primary accent: `ether/500` (`#00DAFF` in the Figma file). Highlight green for "Systems" in the tagline: the `core` value used in the hero.
- Focus ring: 2px accent ring with offset, on every interactive element (a designed brand moment).
- Later, a Token Studio → Style Dictionary pipeline will generate the primitives file. Keep primitives in one file so it can be replaced.

## Typography

- **Display:** Bricolage Grotesque (name, headings, tagline) — as in the design.
- **UI / body:** the Figma file uses "Roobert TRIAL" and some Inter. Roobert TRIAL is a trial font and must **not** ship on the public site. **You choose the replacement**: propose one free-for-web font (with its license) in the Phase 0 plan, explain the choice in one or two sentences, and use it everywhere Roobert or Inter appear. It should look close to Roobert and pair well with Bricolage Grotesque.
- **Mono:** JetBrains Mono, only for token names and code (e.g. the token showcase panel).
- Load fonts self-hosted or from a reliable source; check licenses.

## Accessibility

- **Contrast:** use the design's color values as they are for now. JD will iterate on contrast later. Don't change token values for contrast, but in each phase summary list the text/background pairs that fail WCAG AA (4.5:1 normal text, 3:1 large text), so JD has the list ready.
- Visible focus states, keyboard navigation, 44×44px minimum touch targets on mobile, alt text, semantic HTML.

## shadcn/ui in Astro — rules

- shadcn components are React components. Astro renders them to **static HTML with zero JavaScript** unless you add a `client:*` directive.
- Use a `client:*` directive **only** when the component needs interaction (mobile nav Sheet, language switch, later filters and view toggle). Prefer `client:visible` or `client:idle`.
- Page layouts and content stay in `.astro` files.
- Add shadcn components one at a time with the CLI, only when a phase needs them. Restyle them through tokens to match the design (e.g. button radius 16px, height 56px, as in the Figma file).
- Keep edits to `src/components/ui/` small and mention them in the phase summary.

## Content source

- Case studies live in JD's separate `jdalbpd/cases-studies` GitHub repo. It is the **single source of truth**. Never edit case-study content inside this site repo.
- That repo is mounted here as a **git submodule** at `content/case-studies/`.
- Each project is a folder `NN-name/` with one Markdown file (e.g. `03-nexia/nexia.md`) that has YAML frontmatter (`title`, `subtitle`, `role`, `tools`, `tags`, `status`, `date`, `summary`). The root `README.md` of that repo is an index, not a case study, so exclude it from the collection.
- Case-study page sections mirror the repo: Context → What I designed → Tools → Product Reality → What I learned. **Product Reality** gets a distinct callout style.
- To update content: `git submodule update --remote content/case-studies`, then commit the new pointer.

## Languages (EN / IT)

- English is the default locale (no prefix). Italian lives under `/it/`.
- A language switch in the header links to the same page in the other language.
- UI strings (nav, labels, buttons) live in one dictionary file per language.
- Case studies are English only for now. On `/it/` pages, show the English content with a short Italian note that it's only available in English.

## Copy and content rules

- Use the copy from JD's Figma file where it exists (fix obvious typos, e.g. "Descover me" → "Discover me", and tell JD).
- Elsewhere, use placeholder copy clearly marked `TODO: copy`. JD writes final copy himself.
- Never invent metrics, clients, results, roles or testimonials. Never use content from the Make prototype.
- NEXIA and ATAC Roma are described as "concept projects". No Staff/Lead-level claims.

## Git

- Feature branch per phase: `phase-N-short-name`.
- Small commits split by logical change (e.g. tokens vs components).
- Conventional Commits, imperative mood, with a short explanatory body.

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run preview` — preview the build

## Quality bar (MVP)

Builds without errors, matches the Figma Home design on desktop and mobile, follows the accessibility rules above, basic meta tags. Nothing more until after launch.