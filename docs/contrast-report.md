# Contrast report (WCAG AA)

List only. No token values were changed. Checked with the values in `src/styles/tokens/primitives.css`.

## Fails for normal text

| Text | Background | Ratio | Normal text (4.5:1) | Large text (3:1) |
|---|---|---|---|---|
| muted-foreground `onyx-400` | secondary / muted `onyx-800` | 4.24:1 | **fail** | pass |
| destructive `critical-500` | background `onyx-950` | 4.40:1 | **fail** | pass |
| destructive `critical-500` | card `onyx-900` | 4.00:1 | **fail** | pass |
| destructive `critical-500` | secondary / muted `onyx-800` | 3.12:1 | **fail** | pass |
| subtle-foreground (header links) `onyx-500` | background `onyx-950` | 4.25:1 | **fail** | pass |
| subtle-foreground (header links) `onyx-500` | card `onyx-900` | 3.86:1 | **fail** | pass |
| subtle-foreground (header links) `onyx-500` | secondary / muted `onyx-800` | 3.01:1 | **fail** | pass |
| faint-foreground (footer small print) `onyx-600` | background `onyx-950` | 2.92:1 | **fail** | **fail** |
| faint-foreground (footer small print) `onyx-600` | card `onyx-900` | 2.66:1 | **fail** | **fail** |
| faint-foreground (footer small print) `onyx-600` | secondary / muted `onyx-800` | 2.07:1 | **fail** | **fail** |

## Passes

| Text | Background | Ratio | Normal text (4.5:1) | Large text (3:1) |
|---|---|---|---|---|
| foreground `onyx-100` | background `onyx-950` | 15.20:1 | pass | pass |
| foreground `onyx-100` | card `onyx-900` | 13.82:1 | pass | pass |
| foreground `onyx-100` | secondary / muted `onyx-800` | 10.78:1 | pass | pass |
| muted-foreground `onyx-400` | background `onyx-950` | 5.98:1 | pass | pass |
| muted-foreground `onyx-400` | card `onyx-900` | 5.44:1 | pass | pass |
| primary `ether-500` | background `onyx-950` | 11.68:1 | pass | pass |
| primary `ether-500` | card `onyx-900` | 10.62:1 | pass | pass |
| primary `ether-500` | secondary / muted `onyx-800` | 8.28:1 | pass | pass |
| highlight `core-500` | background `onyx-950` | 13.69:1 | pass | pass |
| highlight `core-500` | card `onyx-900` | 12.44:1 | pass | pass |
| highlight `core-500` | secondary / muted `onyx-800` | 9.70:1 | pass | pass |
| primary-foreground `onyx-950` | primary (button) `ether-500` | 11.68:1 | pass | pass |

## Added with the Home page (Phase 2)

Backgrounds are gradients or translucent, so the lightest colour behind the text is used. All fail AA for normal text.

| Text | Where | Ratio | Large text (3:1) |
|---|---|---|---|
| faint `onyx-600` | Home paragraphs on `onyx-900` (section headings) | 2.66:1 | **fail** |
| faint `onyx-600` | Expertise card text on `onyx-900` | 2.66:1 | **fail** |
| faint `onyx-600` | Token panel names on `onyx-950` | 2.92:1 | **fail** |
| faint `onyx-600` | Card tags on surface chip | 2.39:1 | **fail** |
| subtle `onyx-500` | Process step text on surface card | 3.47:1 | pass |
| subtle `onyx-500` | "Read the case study" on `onyx-900` | 3.86:1 | pass |
| subtle `onyx-500` | Token panel values on `onyx-950` | 4.25:1 | pass |
| primary-dim `ether-700` | Expertise tags and panel note on `onyx-900` | 3.71:1 | pass |

## Added with the case study pages (Phase 3)

No new failing pairs. The index page and cards reuse the Home pairs listed above (`onyx-600` intro paragraph and card tags, `onyx-500` subtitle and card link). Case study body text, tables and the Product Reality callout pass AA.
