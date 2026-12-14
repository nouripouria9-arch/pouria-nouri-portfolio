# Pouria Nouri — Personal Portfolio

A Persian-first, bilingual (Persian / English), responsive personal portfolio built with **HTML5, CSS3, and vanilla JavaScript**. It is designed for static hosting and GitHub Pages; no backend, build step, framework, or API key is required.

## Live website

After GitHub Pages is enabled for this repository, the site address is:

**https://nouripouria9-arch.github.io/pouria-nouri-portfolio/**

Repository: https://github.com/nouripouria9-arch/pouria-nouri-portfolio

## Features

- Persian-first interface with RTL layout and an English LTR mode.
- Language switcher (FA / EN) and dark / light theme toggle; preferences are saved in browser storage when available.
- Responsive navigation for mobile, tablet, and desktop.
- Personal portrait included at `assets/images/pouria-nouri.jpg`.
- Sections for introduction, background, technical skills, projects, and contact details.
- Clickable social links, email links, and telephone link.
- Copy-to-clipboard controls for both email addresses, with a fallback for browsers without the Clipboard API.
- Scroll progress, active navigation state, section reveal effects, back-to-top control, and a harmless keyboard Easter egg (`P O U R I A`).
- SEO metadata, Open Graph metadata, favicon, keyboard focus states, and reduced-motion support.

## Project structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── pouria-nouri.jpg
│   └── icons/
│       └── favicon.svg
├── README.md
└── .nojekyll
```

## Run locally

No installation is required. Open `index.html` in a modern browser. For a local web-server preview, run from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalize the website

1. **GitHub profile:** `js/script.js` contains `SITE_CONFIG.githubProfileUrl`, currently set to `https://github.com/nouripouria9-arch`.
2. **Profile photo:** replace `assets/images/pouria-nouri.jpg` with another image using the same filename, or update the image path and alt text in `index.html`.
3. **Project list:** edit the `projects` array and translation entries near the top of `js/script.js`. Set a real `repositoryUrl` when a project repository is published.
4. **Skills:** edit the skill tags in `index.html`. No unverified proficiency percentages are shown.
5. **Contact details:** update the relevant links and text in `index.html` if your contact information changes.
6. **SEO preview:** update the title, description, canonical URL, and Open Graph fields in `index.html` if the site address changes.

The RetailVisionPro entry is identified as **In Development**. Its illustration is a conceptual visual, not a screenshot of a finished application.

## Enable GitHub Pages for this repository

The source files are committed to the repository's `main` branch and the website is designed to publish from the repository root. To turn on the GitHub Pages hosting setting:

1. Open the repository: https://github.com/nouripouria9-arch/pouria-nouri-portfolio
2. Select **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**.
5. Click **Save**.
6. Wait for the Pages deployment to complete. GitHub will show the live URL in the Pages section.

Expected project-site URL:

```text
https://nouripouria9-arch.github.io/pouria-nouri-portfolio/
```

## Pre-publish and responsive testing checklist

- [ ] Open the live URL and confirm the portrait loads.
- [ ] Test every navigation item on desktop and mobile widths.
- [ ] Switch Persian → English → Persian; confirm layout direction changes RTL/LTR correctly.
- [ ] Switch dark → light → dark; confirm text and cards remain readable.
- [ ] Click all social cards and confirm they open the intended destinations.
- [ ] Click each email address and confirm its `mailto:` destination.
- [ ] Test both copy-email controls on HTTPS or localhost.
- [ ] Click the phone card on a device with a phone handler.
- [ ] Test back-to-top, scroll progress, and active navigation highlight.
- [ ] Type `POURIA` (without a focused input) and confirm the harmless animation appears.
- [ ] Check the layout around 360px, 390px, 768px, 1024px, and desktop width.
- [ ] Check keyboard navigation and visible focus outlines.
- [ ] Enable reduced motion in the operating system and confirm animations are minimized.
- [ ] Open the live site in a private/incognito window and confirm CSS, JavaScript, and image paths load.

## Notes

- This is a static website. It has no server-side forms, analytics, tracking scripts, external JavaScript libraries, or API credentials.
- Contact details are shown because they were supplied for this public portfolio. Review them before keeping the repository public.
