# Blake Stewart’s portfolio

The portfolio showcases enterprise cloud infrastructure, automation, governance, and FinOps work across AWS and Microsoft Azure.

## Deployment and local preview

GitHub Pages serves the repository root from `main` at the [live portfolio](https://acochisse.github.io/Personal_Website/). Before the redesign, the live HTML matched the root `index.html`. The separate `portfolio-react/` app mirrors the previous site's main sections and remains in the repository as a legacy implementation.

From the repository root, start a local preview.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. To reproduce the Pages path, serve the parent directory and open `http://localhost:8000/Personal_Website/`.

## Design and implementation

- `index.html` contains the homepage and a cost allocation case study. The chart uses relative bar lengths and includes the values, units, and time period as text.
- `css/styles.css` defines the Strayfield palette, with Ghost Blue for engineering and interaction, and Sage Green for FinOps. Manrope, Inter, and IBM Plex Mono load from Google Fonts with system fallbacks.
- `assets/images/lighthouse.svg` and `assets/images/mark.svg` echo the GitHub profile’s architectural linework. The About section uses the existing portrait.
- `js/projects.js` enhances the project list with directional buttons and scroll snapping. With the track focused, use Left and Right to move by one project, or Home and End to reach either end. Touch scrolling is native. Reduced-motion settings disable transitions and smooth scrolling. With JavaScript disabled, all projects appear in a grid or stack.

## Publication review

- Review the existing case-study figures (approximately $91,000 to $5,200, or 94% over three months) and the tagging, reporting, and cost allocation details for employer approval before publication. The case study uses a general description of the approach and omits the employer name. The figures describe improved cost allocation.
- The [LinkedIn link](https://www.linkedin.com/in/blake-l-stewart/) matches the current website and [GitHub profile](https://github.com/Acochisse/acochisse). LinkedIn blocked automated checks of both profile URLs. The bundled PDF uses `/in/leestewart909/` and the title “Full Stack Software Developer.” The existing file still downloads and should be reviewed for a current version.
- The public [audio switcher repository](https://github.com/Acochisse/Windows-Audio-Processor-Switcher) and [portfolio repository](https://github.com/Acochisse/Personal_Website) returned HTTP 200. The public GitHub account listings and profile supplied no verified public repository links for Haven Systems or Strayfield.

## Verification

- Previewed the site under `/Personal_Website/` and checked for page-level horizontal overflow at seven widths from 320px to 1440px.
- Checked section links, the skip link, carousel buttons and keyboard shortcuts, touch scrolling and snapping, reduced motion, and the JavaScript-disabled layout.
- Verified that the résumé downloads as a PDF from the preview. Chromium reported zero console errors. axe-core reported zero violations in the automated WCAG A and AA checks.
- Cross-checked four viewport widths, carousel scrolling, and the Home shortcut in Firefox. The headless Firefox session could not verify Enter or Space activation on the carousel buttons. Enter activation passed in Chromium.
