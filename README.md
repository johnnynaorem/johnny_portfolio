# Johnny Naorem — Portfolio

Personal portfolio of **Johnny Naorem**, a Full Stack Software Engineer working with React.js, Nest.js, Node.js and TypeScript.

The site is a single-page React app with scroll-driven animations. All of its content (bio, skills, experience, projects, education, photos) comes from one data file, so updating the portfolio never requires touching component code.

## Features

- **Hero** with a typewriter role animation, profile photo, social links and a resume button
- **Resume viewer**: recruiters can read the resume in a full-screen viewer on the page and download it from there; on browsers that can't preview PDFs inline (most phones), it shows Open and Download actions instead
- **About** with animated stat counters; "Years in IT" is calculated from the career start date, so it stays current
- **Skills** grouped into tabs with animated progress rings and a scrolling marquee
- **Experience** timeline that fills in as you scroll
- **Projects** grid with category filters, 3D tilt cards, and GitHub / live links
- **Education** and certifications
- **Gallery** with a lightbox (keyboard arrows and swipe supported); hidden until photos are added
- **Contact** section with a form that opens the visitor's email app
- Loading screen, scroll progress bar, active-section highlighting in the navbar, and a mobile menu
- Responsive down to small phones, and respects the operating system's "reduce motion" setting

## Tech stack

| Area | Tools |
|---|---|
| UI | React 19 |
| Animation | Framer Motion |
| Icons | React Icons |
| Build / dev server | Vite |
| Linting | oxlint |
| Styling | Plain CSS (`src/index.css`) |

## Getting started

Requires **Node.js 20.19+** (or 22.12+).

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally to check it |
| `npm run lint` | Lint the source with oxlint |

## Project structure

```
portfolio/
├── index.html                  # Page shell: title, favicon, photo preload
├── public/                     # Served as-is from the site root
│   ├── Johnny_Naorem_Resume.pdf
│   └── images/
│       ├── dp.jpg              # Original photo
│       ├── dp-avatar.jpg       # Square crop used in the hero, navbar and loader
│       └── dp-favicon.png      # Round crop used as the browser tab icon
└── src/
    ├── data/portfolio.js       # ← ALL site content lives here
    ├── App.jsx                 # Page layout, loading screen, footer
    ├── index.css               # All styles
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── ResumeModal.jsx     # In-page resume viewer
        ├── About.jsx
        ├── Skills.jsx
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Education.jsx
        ├── Gallery.jsx         # Photo grid + lightbox
        ├── Contact.jsx
        ├── Avatar.jsx          # Profile photo with initials fallback
        └── Section.jsx         # Shared section wrapper and animation presets
```

## Updating the content

Edit **`src/data/portfolio.js`**. Each export feeds one part of the site:

| Export | Used by | Notes |
|---|---|---|
| `personal` | Hero, Navbar, Contact, footer, page title | Name, roles, tagline, contact details, social links, `resumeUrl`, `photo` |
| `about` | About | Paragraphs and stat counters |
| `skills` | Skills | Each category becomes a tab; `level` (0–100) drives the ring |
| `experience` | Experience | `about` is an optional one-line context shown under the company |
| `projects` | Projects | `category` creates the filter tabs; leave `github` / `live` empty to hide those buttons; `liveLabel` overrides the "Live" button text; `featured: true` adds a badge |
| `education` | Education | `period`, `score` and `details` are optional |
| `gallery` | Gallery | `{ src, caption }` items; the section and its nav link only appear when the list isn't empty |
| `certifications` | Education | Hidden when empty |

### Resume

Replace `public/Johnny_Naorem_Resume.pdf`. If you change the file name, update `personal.resumeUrl`.

### Profile photo

The hero, navbar logo and loading screen all use `personal.photo` (`/images/dp-avatar.jpg`). Use a square image with the face roughly centred, because the hero frame is a moving blob shape that crops the edges. If the image is missing, the initials are shown instead.

The browser tab icon is a separate file, `public/images/dp-favicon.png`, set in `index.html`.

### Gallery photos

1. Copy the photos into `public/images/`. Resize them to about 1600px wide first, since phone photos are often several MB each.
2. List them in `src/data/portfolio.js`:

   ```js
   export const gallery = [
     { src: "/images/office.jpg", caption: "Team day at Celsior" },
     { src: "/images/dp.jpg", caption: "Out on the road" },
   ];
   ```

A photo that fails to load is hidden automatically.

> **Note:** everything in `public/` is publicly downloadable once deployed. Don't put files there that you don't want shared.

## Deployment

The site builds to static files, so it can be hosted on any static host.

```bash
npm run build      # outputs to dist/
```

- **Vercel / Netlify:** import the repository. Build command `npm run build`, output directory `dist`. Both detect Vite automatically.
- **GitHub Pages:** if the site is served from a sub-path (e.g. `username.github.io/portfolio/`), set `base: "/portfolio/"` in `vite.config.js` before building.

## Contact

- LinkedIn: [Johnny Naorem](https://www.linkedin.com/in/johnny-naorem-2a353a2aa/)
- GitHub: [@johnnynaorem](https://github.com/johnnynaorem)
- Email: johnnynaorem7@gmail.com

## License

Copyright © Johnny Naorem. All rights reserved.

The code structure may be used as a reference, but the personal content (text, resume, photos) may not be reused without permission.
