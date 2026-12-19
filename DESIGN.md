# Gurry Games design system

## Direction

The redesign keeps the established Gurry Games identity: near-black red backgrounds, red accents, large game artwork, Inter body text, Oswald game headings, rounded panels, and restrained hover movement. It refines the existing site rather than replacing its visual language.

All five existing games remain public in the original homepage card grid. Project Deak stays first. One future-release panel uses the same rounded panel style and does not invent titles, dates, artwork, reviews, statistics, or game details.

Every game retains its complete page, assets, copy, metadata, download URL, and setup dialog. Public navigation and footer links include all five games.

## Typography

- Homepage and guide: Inter, weights 300, 400, 600, and 800.
- Game-page headings: Oswald, weights 400 and 600.
- Body text: Inter with system sans-serif fallbacks.
- Homepage headline: responsive `clamp(2.8rem, 8vw, 5rem)` with a tighter line height.
- Game titles: responsive Oswald uppercase headings with the existing letter spacing.
- Body copy retains the original muted red-grey color and generous line height.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Background | `#0d0606` / `#0d0809` | Main page surfaces |
| Soft background | `#150909` / `#160c0e` | Secondary surfaces |
| Panel | `#1a0b0b` / `#140b0c` | Cards and hero panels |
| Accent | `#e11d33` | Tags, primary actions, active borders |
| Accent hover | `#c9182b` | Primary-action hover |
| Soft accent | `#ff4d5e` | Game headings and text links |
| Primary text | `#f3ecec` / `#f4eeee` | Headings and important copy |
| Muted text | `#bfa6a6` / `#bfa9ab` | Body copy |
| Border | `rgba(255,90,100,.16–.18)` | Card and panel outlines |
| Video action | `#2563eb` | Required optional-video button only |
| Video hover | `#1d4ed8` | Optional-video hover |

The original gradients over hero artwork remain. They improve text readability and are part of the established identity. No new visual effects or competing accent colors are introduced.

## Layout and spacing

- Homepage content: maximum `1400px`, `80px` vertical section padding, `32px` horizontal gutters.
- Game-page content: maximum `1200px`, generous section separation, and existing information grids.
- Homepage header: sticky dark bar with the original logo and wordmark, plus compact public navigation.
- Homepage hero: existing full-width `king.png` artwork, bottom-left copy, creator proof line, and one red “Browse releases” action.
- Game catalogue: original responsive grid of five cover-art cards, with Project Deak first.
- Future releases: one matching dark panel with factual status text.
- Game heroes: existing full-height artwork backgrounds with centered dark title panels.
- Game sections retain their original order, including Screenshots, Download, then a collapsed FAQ toggle.
- FAQ sections on the homepage, download guide, and all five game pages use one red button labeled “FAQ” that reveals every question and answer.
- Mobile: single-column cards, reduced gutters and hero height, full-width download actions where already provided.

## Components

### Navigation

The original sticky brand bar remains, with compact links to the catalogue, Project Deak, and download guide. Footer links include every game. Keyboard focus uses a visible soft-red outline. The homepage includes a skip link.

### Game cards and future releases

Cards retain the original `16px` radius, fine red border, dark panel background, and small upward hover movement. Artwork scaling is restrained. Future releases use the same component family rather than unrelated placeholder styling.

### Game information

Existing information cards, tags, screenshots, trailer treatments, download blocks, and factual copy remain. Original PNG/JPEG artwork is preserved.

### Download dialogs

All five original dialogs and inline scripts remain unchanged in behavior. Download opens instructions first. The exact heading, reason sentence, button labels, original download URLs, blue optional-video button, and Google Drive behavior are preserved. Native dialogs provide Escape and focus containment; existing explicit close and backdrop behavior remain.

### Footer

The original centered dark footer remains, with links to every game and the download guide. No fabricated social profiles or community links are added.

## Motion

Existing card lift, artwork zoom, button color changes, and smooth anchor scrolling are retained. No scroll entrances, cursor effects, autoplaying media, or decorative looping animation are added. Shared refinements disable animation and transitions under `prefers-reduced-motion: reduce`.

## Accessibility and performance

- One homepage `h1`, semantic header/main/footer structure, and a skip link.
- Existing game-page landmarks and native download dialogs remain.
- Visible keyboard focus and sufficiently large primary actions.
- Original image assets remain unchanged, with compressed WebP copies and PNG fallbacks.
- The hero image is preloaded and card images are lazy-loaded with explicit dimensions to reduce layout shift.
- Homepage and download-guide metadata target “free indie horror games” and “are Gurry Games safe”.
- Game pages keep `VideoGame`, `BreadcrumbList`, and FAQ structured data. The homepage lists all games in an `ItemList` and answers the CaseOh query in visible copy and FAQ data.
- `llms.txt` gives AI tools a concise, current catalogue with safety, download, and creator facts.
- `robots.txt` explicitly allows search and user-fetch crawlers. Sitemap coverage matches every public page.
- No framework, build step, icon package, animation package, or runtime dependency is added.

## Adding another game

Duplicate an existing `game-card` in the homepage grid, add its public navigation/footer link, and add its entry to the homepage JSON-LD `ItemList` and `sitemap.xml`. Reuse an existing game page and download dialog as the starting point for its dedicated page.

## Environment and verification

The installed frontend-design, anti-vibecoded-ui, accessibility, performance, and Playwright browser-testing guidance was reused. No overlapping skills, project packages, or MCP servers were installed. The site remains static HTML, CSS, and JavaScript for GitHub Pages. Browser checks use the installed Playwright Chromium runtime against a local HTTP server.
