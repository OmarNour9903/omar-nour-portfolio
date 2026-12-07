# Omar Nour: personal website

Static site on GitHub Pages: https://omarnour9903.github.io/omar-nour-portfolio/

No build step and no framework: plain HTML, CSS and a small script.

## Structure

| Path | What it is |
|---|---|
| `index.html`, `projects.html`, `experience.html` | English pages |
| `ar/` | The same three pages in Egyptian Arabic (right to left) |
| `404.html` | Page shown for a broken link |
| `css/critical.css` | Styles for the header and first screen. Inlined in every page |
| `css/site.css` | All other styles |
| `js/site.js` | Theme toggle, scroll reveal, timeline line, mobile contact bar |
| `assets/docs/Omar_Nour_CV.pdf` | CV behind the Download CV buttons |
| `assets/omar-nour.vcf` | Contact card behind the Save contact buttons |
| `assets/images/` | Portrait, project screenshots, favicon, link preview image |
| `sitemap.xml`, `robots.txt` | For search engines |
| `tools/sync_critical.py` | Copies `css/critical.css` into every page |

## Common updates

- **Text:** edit the English page and the matching page in `ar/`. Both languages are separate files, so change both.
- **New CV:** replace `assets/docs/Omar_Nour_CV.pdf` and keep the same file name.
- **New project:** copy one `<article class="card">` block in `projects.html` and `ar/projects.html`. Add its screenshot to `assets/images/` as WebP, about 1400 px wide.
- **Header or first-screen styles:** edit `css/critical.css`, then run `python3 tools/sync_critical.py`. All other styles go in `css/site.css`.

## Why the CSS is split

People open this site from the QR code on a business card, often on a weak mobile connection. The critical CSS sits inside each page, so the first screen looks right even before `css/site.css` arrives or if it fails to load. Fonts load in the background and never block the page.

## Motion

Reveals, the gold line under the name, the timeline line and card hover are CSS transitions driven by a small script. Everything stays visible if the script doesn't run, and all motion turns off when the phone is set to reduce motion.
