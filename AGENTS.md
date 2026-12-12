# CLAUDE.md — jdalbpd.me

Persistent context for Claude Code. Read this file and `PLAN.md` at the start of every session.

## Project

Personal portfolio of JD (José David Albarrán), Senior Product Designer — design systems, design engineering, fintech.
Operating philosophy: **systems before screens**.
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
- Environment: WSL (Ubuntu) on Windows
- Design source: Figma, through the Figma MCP server

Check the current Astro, Tailwind and shadcn/ui docs (including shadcn's Astro installation guide) before you set anything up. Do not rely on memory for config syntax.

## shadcn/ui in Astro — rules

- shadcn components are React components. Astro renders them to **static HTML with zero JavaScript** unless you add a `client:*` directive.
- Use a `client:*` directive **only** when the component needs interaction in the browser (e.g. mobile nav Sheet, language switch menu). Prefer `client:visible` or `client:idle` over `client:load` when possible.
- Page layouts and content stay in `.astro` files. Use shadcn for UI pieces (Button, Card, Badge, Sheet, Separator, NavigationMenu, etc.).
- Add components one at a time with the shadcn CLI, only when a phase needs them. Don't install the whole library.
- shadcn copies component code into the repo (`src/components/ui/`). Keep changes to those files small and mention them in the phase summary.

## Pages

| Page | Route (EN) | Route (IT) | Source |
|---|---|---|---|
| Home | `/` | `/it/` | site repo |
| Case studies (index + detail) | `/case-studies/` | `/it/case-studies/` | `case-studies` repo (submodule) |
| Ideas (side projects) | `/ideas/` | `/it/ideas/` | site repo, `src/content/ideas/` |
| About | `/about/` | `/it/about/` | site repo |

## Content source

- Case studies live in JD's separate `case-studies` GitHub repo. It is the **single source of truth**. Never edit case-study content inside this site repo.
- That repo is mounted here as a **git submodule** at `content/case-studies/`.
- Each project is a folder with a `README.md` that has YAML frontmatter (`title`, `subtitle`, `role`, `tools`, `tags`, `status`, `date`, `summary`). The root `README.md` of that repo is an index, not a case study, so exclude it from the collection.
- To update content: `git submodule update --remote content/case-studies`, then commit the new pointer.

## Languages (EN / IT)

- English is the default locale (no prefix). Italian lives under `/it/`.
- A language switch in the header links to the same page in the other language.
- UI strings (nav, labels, buttons) live in one dictionary file per language.
- Case studies are English only for now. On `/it/` pages, show the English content with a short Italian note that it's only available in English.

## Design and tokens (provisional)

- Final design tokens are **not ready**. The provisional token layer is **shadcn's theme CSS variables** (`--background`, `--foreground`, `--card`, `--primary`, `--muted`, `--accent`, `--border`, `--ring`, `--radius`, etc.), plus `--font-display` and `--font-body`.
- Components use only these semantic names (through Tailwind classes like `bg-background`, `text-muted-foreground`), never raw hex values or arbitrary values.
- Later, generated tokens (Token Studio → Style Dictionary) will map onto these variables. Components should not need to change.
- Fixed brand elements: **dark mode**, **Bricolage Grotesque** (display) + **DM Sans** (body), "Dual Pixel" icon (lime/navy diagonal rounded square).
- Direction: bold — large, expressive display type, strong contrast, generous space. When a Figma frame is given, match it faithfully. Do not invent visual styling beyond simple, neutral defaults.

## Copy and content rules

- Use placeholder copy (clearly marked `TODO: copy`) unless JD provides the text. JD writes final copy himself.
- Never invent metrics, clients, results or testimonials.
- NEXIA and ATAC Roma are described as "concept projects".

## Git

- Feature branch per phase: `phase-N-short-name`.
- Small commits split by logical change (e.g. tokens vs components).
- Conventional Commits, imperative mood, with a short explanatory body.

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run preview` — preview the build

## Quality bar (MVP)

Builds without errors, works on mobile and desktop, semantic HTML, keyboard-navigable nav, alt text on images, basic meta tags. Nothing more until after launch.