# Design

A personal academic site. It should read like a calm, well-set CV: research
first, images of the work, no decoration that says nothing. All tokens live as
CSS variables at the top of `assets/site.css`; pages use the names, never raw
values.

## Color

| Token | Value | Role |
|---|---|---|
| `--bg` | `#FAFAF7` | Page background |
| `--surface` | `#FFFFFF` | Thumbnails, cards |
| `--line` | `#E6E6E0` | Dividers, card and thumbnail borders |
| `--text` | `#1A1C1F` | Headings, strong text (16:1) |
| `--text-2` | `#3D4248` | Body text (9.7:1) |
| `--muted` | `#61666D` | Dates, authors, meta (5.5:1) |
| `--primary` | `#0F766E` | Links, active navigation, focus ring (5.2:1) |
| `--primary-strong` | `#115E59` | Link hover (7.3:1) |
| `--primary-soft` | `#E8F3F1` | "Current" and "New" badge background |
| `--ink` | `#14201E` | Dark tile behind the white Z-up and Borgo Universo logos only |

One color (teal) carries every interactive element. No gradients. Every text
color is at least 4.5:1 on `--bg`.

## Typography

- **Inter** only (400, 500, 600). Headings, the name, and paper titles use 600 with slightly tightened letter spacing. Dates use tabular numbers.
- No monospace, no letter-spaced uppercase labels.
- Inter is self-hosted in `assets/fonts/` (variable WOFF2, Latin and Latin Extended), with no request to Google.

| Token | Size / line height | Use |
|---|---|---|
| `--fs-1` | 13px / 1.4 | Badges, captions |
| `--fs-2` | 15px / 1.5 | Meta, authors, navigation, dates |
| `--fs-3` | 17px / 1.65 | Body |
| `--fs-4` | 19px / 1.35 | Paper titles, card titles |
| `--fs-5` | 24px / 1.25 | Section headings, name |
| `--fs-6` | 36px / 1.15 | Page heading (28px on phones) |

Body lines stay under 70 characters (`--measure: 66ch`).

## Spacing

4px base: `--s-1` 4, `--s-2` 8, `--s-3` 12, `--s-4` 16, `--s-5` 24, `--s-6` 32,
`--s-7` 48, `--s-8` 64. Sections are `--s-8` apart (`--s-7` on phones). Main
column is at most 720px; the sidebar is 260px.

## Shape and depth

Radius `--r-sm` 4px (thumbnails, badges) and `--r-md` 8px (cards, avatar).
No shadows: borders separate things.

## Components

- **Links**: teal; body links underlined, list links underline on hover.
  Every link and button has a 2px teal focus ring.
- **Navigation**: sidebar on desktop (active page in teal with a 2px bar),
  a top bar with horizontal tabs below 880px.
- **Publication**: 16:10 thumbnail (or muted looping video), semibold title,
  authors with my name bold, venue as short tag + full name, then text links
  (arXiv, Project page, Code, DOI).
- **Badge**: small, `--primary-soft` background, teal text. Used for
  Current, New and Preprint.
- **Card**: `--surface`, 1px `--line` border, `--r-md`. Used for Z-up and
  Borgo Universo only.

## Imagery

Publication thumbnails are 400x250 WebP (shown at 200x125 or smaller):
diagrams are fitted whole on white, renders and photos fill the frame.
Videos are 480x300 H.264 without audio, play only when visible and never when
the visitor asks for reduced motion. No icons; text labels instead.
