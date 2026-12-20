# Md Moshiur Rahman — Developer Portfolio

Personal portfolio website for **Md Moshiur Rahman** (`Flutter Developer | Software Developer`), built with plain HTML, modular CSS, and vanilla JavaScript and hosted on GitHub Pages at [moshiurr4766.github.io/Portfolio](https://moshiurr4766.github.io/Portfolio/).

## Project Structure

```text
Portfolio/
├── index.html
├── README.md
├── css/
│   ├── base.css          # Theme tokens (light default + dark mode), reset, typography
│   ├── layout.css        # Sticky navbar, grids, responsive breakpoints, footer
│   └── components.css    # Buttons, hero, app/project cards, timeline, skill badges, modal
├── js/
│   ├── data.js           # PUBLISHED_APPS and PROJECTS data arrays
│   └── main.js           # Renders cards, navbar toggle, active links, theme toggle, modal
└── assets/
    ├── images/           # profile-cutout.png, profile.jpg, ach.jpg
    ├── projects/         # Project screenshots
    ├── icons/            # favicon.svg
    └── cv/               # Md_Moshiur_Rahman_CV_NATURO_Flutter_Developer.pdf
```

## Adding a New Project

Open `js/data.js` and add one object to the `projects` array:

```js
{
  title: "Project Name",
  tag: "Project Type, Year",
  description: "Short summary of what it does.",
  stack: ["Flutter", "Dart"],
  live: "https://...",
  github: "https://github.com/...",
  image: "assets/projects/screenshot.png"
}
```

## Run Locally

Start any static HTTP server from the project root:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy to GitHub Pages

1. Commit and push changes to the `main` branch:
   ```bash
   git add .
   git commit -m "Update portfolio"
   git push origin main
   ```
2. In GitHub **Settings → Pages**, set Source to **Deploy from a branch** (`main` / `(root)`).
3. GitHub Pages automatically builds and serves the site at `https://moshiurr4766.github.io/Portfolio/`.
