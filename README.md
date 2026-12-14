# Pouria Nouri — Personal Portfolio

A Persian-first, bilingual (Persian / English), responsive portfolio built with **HTML5, CSS3, and vanilla JavaScript**. It is designed for static hosting on GitHub Pages and requires no backend or build step.

## Live website

https://nouripouria9-arch.github.io/pouria-nouri-portfolio/

Repository: https://github.com/nouripouria9-arch/pouria-nouri-portfolio

## Profile summary

The content on this website is based on the Persian and English résumé files provided by Pouria Nouri.

- **Academic status:** B.Sc. in Computer Engineering, Islamic Azad University, Shahr-e Qods Branch — currently enrolled.
- **Professional focus:** AI, Python development, computer vision, data analysis, and deep learning.
- **Languages:** Persian (Native), English (Intermediate).
- **Career objective:** Internship, entry-level, or project-based opportunities in Python development, computer vision, data analysis, and artificial intelligence.

Personal details that are not useful for a public professional portfolio (such as age and marital status) are intentionally not displayed.

## Featured and personal projects

- **RetailVision Pro** — computer-vision project in development for retail shelf-image analysis. Target capabilities include product detection and shelf-level visual insights. The workflow evaluates public image datasets such as SKU110K and is designed around reproducible Jupyter Notebook work and CPU-friendly execution.
- **Weather App** — Python / Tkinter desktop weather app using Open-Meteo geocoding and weather APIs, with a Persian interface.
- **Generate QR Code App** — Python / PySide6 QR generator with preview, PNG/JPEG export, clipboard support, browser launching, and recent URL history.
- **Gemini AI Chat** — Python desktop chat application with Gemini, light/dark themes, Markdown-style responses, session history, and background API handling.
- **Sanjesh App** — beta desktop application for university entrance-exam candidate and score management, statistical analysis, visualization, reporting, CSV/Excel/JSON exchange, and SQLite storage.
- **YouTube / Instagram Downloader** — Python / PySide6 application using yt-dlp for accessible video URLs, with metadata and thumbnail retrieval, quality selection, progress, and cancellation.

Project repository links are not invented. Add a link to a project card only after its public repository URL is available.

## Skills and academic foundations

- **Programming:** Python, C++, C#, Java.
- **Web:** HTML, CSS, JavaScript.
- **Data and machine learning:** Data analysis, machine learning, deep learning.
- **Computer vision:** Computer vision and digital image processing.
- **AI study areas:** Deep learning, natural language processing (NLP), and large language models (LLMs).
- **Academic foundations:** Introduction to programming, Python programming, data analysis, machine learning, computer vision, digital image processing, and deep learning.

The skill list reflects the areas stated in the résumé. No proficiency percentages or unsupported expertise claims are used.

## Features

- Persian RTL and English LTR modes.
- Dark / light theme toggle with saved preferences.
- Responsive navigation and mobile menu.
- Personal portrait: a sharper WebP version is assembled from four small Base64 asset files at page load; the original JPEG remains the fallback. The portrait can be clicked to open the larger image.
- Education, academic foundations, technical skills, projects, career objective, languages, and contact sections.
- Clickable Instagram, GitHub, LinkedIn, Telegram, YouTube, email, and telephone links.
- Copy-to-clipboard controls for both email addresses, with a browser fallback.
- Floating back-to-top button and scroll-triggered section reveal effects.
- Active navigation highlighting and scroll progress bar.
- Harmless keyboard Easter egg: type `POURIA` outside an editable field.
- SEO description, Open Graph metadata, favicon, focus-visible states, and reduced-motion support.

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

Open `index.html` in a modern browser. Or start a local static server from the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Customize

- Update contact details and social destinations in `index.html`.
- Replace `assets/images/pouria-nouri.jpg` to change the portrait fallback. To change the sharper WebP portrait, regenerate the four `profile-photo-*.b64` payload files from a WebP image and keep their order unchanged.
- Edit the corresponding `data-fa` and `data-en` attributes to change Persian and English text together.
- Add a project repository link only when a real public URL is available.
- Update SEO title, description, canonical URL, and Open Graph metadata in `index.html` if the site address changes.

## GitHub Pages deployment

The website files are stored in the repository root on the `main` branch.

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and `/(root)`.
4. Save the settings.
5. Check the **Actions** tab for the Pages build and deployment workflow.
6. When the deployment succeeds, open the live website URL shown in the Pages settings.

Expected project-site URL:

```text
https://nouripouria9-arch.github.io/pouria-nouri-portfolio/
```

## Final testing checklist

- [ ] Confirm the home page and portrait load on the published URL.
- [ ] Switch Persian → English → Persian and verify RTL/LTR direction.
- [ ] Switch dark → light → dark and check text contrast.
- [ ] Test all navigation links on desktop and mobile.
- [ ] Test every social, mailto, and tel destination.
- [ ] Confirm the project descriptions and project status labels.
- [ ] Check responsive layouts at 360px, 390px, 768px, 1024px, and desktop widths.
- [ ] Navigate the website using only a keyboard and confirm visible focus indicators.
- [ ] Enable reduced motion in the operating system and verify that animation is minimized.
- [ ] Test in a private/incognito browser window.

## Privacy and security

- This is a static website. It has no server-side forms, analytics, tracking scripts, or API keys.
- The Gemini project is described without exposing any API credential.
- The public portfolio includes only contact details intentionally provided for professional contact. Review them periodically.
