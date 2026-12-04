# LookCloser project page

A static, responsive academic project page based on `lookcloser1204.pdf`.
No build step, package installation, framework, CDN fonts, or server-side code is required.

## Preview

Open `index.html`, or run `python3 -m http.server 8000` inside this folder and visit http://localhost:8000.

## Deploy

Upload the contents of this folder to any static host (for example GitHub Pages). Keep the `assets` directory beside `index.html`. No site was published as part of this delivery.

## Files to edit

- `index.html`: title, authors, page copy, links, citation, Google Analytics.
- `styles.css`: layout, responsive rules, colors.
- `data.js`: original Table 1–5 crop paths and accessible labels.
- `main.js`: circular sliding table carousel (arrows, keyboard, touch), copy citation, reduced-motion-aware autoplay.
- `assets/`: local video, poster, method diagram, qualitative comparison, favicon.

Google Analytics measurement ID: **G-QZT4G47E4M**. The requested Google tag is in the HTML head. Browser content blockers may prevent analytics requests; verify collection on your deployed domain.

The first media is the latest v19 animation, including the end comparison hold and thumbnails docking into the overview. The paper PDF is intentionally excluded; paper links are placeholders. Method and qualitative figures are cropped from its pages 3 and 8. Results use this PDF, not older conversation tables. The animated schematic and the paper's qualitative figures retain their respective original stage colors.

Before public release, confirm the manuscript citation year (currently 2026, based on the supplied draft date), add the canonical project URL and an absolute og:image URL for social previews, and add public code/model links when available. No unverified venue, arXiv ID, author websites, or repository links were invented. The code release note follows the manuscript.

Results and analysis use lossless crops of Tables 1–9 and Figures 3–4, including original captions. No recreated numerical tables or analytical charts remain. Carousel wraps in both directions, does not auto-advance, and respects reduced-motion preferences.
