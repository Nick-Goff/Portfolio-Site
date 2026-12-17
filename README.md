# Nick Goff — Personal Portfolio (`www.nickgoff.com`)

A zero-dependency, mobile-responsive developer and creative technologist portfolio built from scratch with semantic HTML5, modern CSS, and vanilla JavaScript. Replaced a legacy Wix site to achieve full control over layout architecture, asset optimization, and load performance.

🔗 **Live Site:** [https://www.nickgoff.com](https://www.nickgoff.com)

---

## Key Features & Architecture

- **Zero-Dependency Front-End:** Built purely with HTML5, CSS3 (Grid & Flexbox), and vanilla ES6+ JavaScript—no frameworks, site builders, or bloated third-party scripts.
- **Interactive Media Lightbox & Filtering:** Category-filtered showcase (`3D Modeling`, `Video Production`, `Graphic Design`) powered by `data-*` attributes that dynamically populate a custom modal player supporting YouTube embeds, self-hosted looping `.webm` videos, and high-res `.webp` galleries.
- **Optimized Self-Hosted Assets:** All images converted to `.webp` and 3D/motion loops encoded to `.webm` for fast initial paint and smooth playback across desktop and mobile viewports.
- **Static Form Integration & Clipboard UX:** Wired to Web3Forms for serverless contact submissions alongside a one-click email copy utility.
- **Custom Domain Deployment:** Hosted via GitHub Pages with custom `CNAME` and DNS records configured for `www.nickgoff.com`.

---

## Project Structure

```text
├── index.html          # Semantic single-page structure & data-attribute media catalog
├── style.css           # Custom properties, responsive CSS Grid/Flexbox layouts, & modal styling
├── script.js           # Category filtering, dynamic lightbox modal, clipboard copy, & form handling
├── Images/             # Optimized .webp thumbnails, portraits, and gallery assets
├── assets/             # Self-hosted .webm video loops and downloadable resume PDF
└── CNAME               # Custom domain configuration for GitHub Pages

git clone [https://github.com/Nick-Goff/Portfolio-Site.git](https://github.com/Nick-Goff/Portfolio-Site.git)
cd Portfolio-Site
