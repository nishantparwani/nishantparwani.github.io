# [Nishant Parwani](https://nishantparwani.com)

I study computer engineering and business at NMIMS Mumbai. This is where I share my work in fintech, machine learning and data science.

[Highlights](https://nishantparwani.com/#work) · [Projects](https://nishantparwani.com/projects.html) · [Research](https://nishantparwani.com/#research) · [About](https://nishantparwani.com/#about)

[![Nishant Parwani’s portfolio in dark mode with an interactive torus knot](docs/desktop.png)](https://nishantparwani.com)

## Two experiments to try

- **[Would you ship this forecast?](https://nishantparwani.com/#lab)** Inspect 11 walk-forward tests on Indian equity funds. A ranking based on past excess returns beat gradient boosting in nine of them. See why I left forecasts out of Alpha.
- **[How many warnings would be false alarms?](https://nishantparwani.com/phishlens.html#demo)** Change the share of phishing links in a sample and watch the counts change. PhishLens detected 83.4% of phishing links in a test of 19,303 URLs from previously unseen sites.

## Around the site

| [Highlights](https://nishantparwani.com/#work) | [Projects](https://nishantparwani.com/projects.html) |
| --- | --- |
| [![PhishLens selected in the six-project showcase](docs/highlights.png)](https://nishantparwani.com/#work) | [![Project gallery with illustrated case study covers](docs/projects.png)](https://nishantparwani.com/projects.html) |

The six case studies cover [PhishLens](https://nishantparwani.com/phishlens.html), [FinTech Intelligence OS](https://nishantparwani.com/fintech.html), [Kairos](https://nishantparwani.com/kairos.html), [Global Supply Chain](https://nishantparwani.com/global-supply-chain.html), [CraterScope](https://nishantparwani.com/craterscope.html) and [Donna](https://nishantparwani.com/donna.html). The searchable list below them shows 14 selected projects. The GitHub total counts all 22 public repositories.

| [About me](https://nishantparwani.com/#about) | Mobile |
| --- | --- |
| <img src="docs/about.png" alt="About me with a note on Bloomberg Terminal, Python and R" width="640"> | <img src="docs/mobile.png" alt="The portfolio home page on a phone" width="190"> |

I’m a polyglot and a sports fan. I’ve participated in hackathons and ideathons and helped organise them. [Campus life](https://nishantparwani.com/campus.html) covers my work with the 4C Marketing Cell’s PR team, outreach for Taqneeq, research presentations and coursework.

## How it works

The site uses HTML, CSS and JavaScript. GitHub Pages serves the files directly from `main`.

- `knot.js` draws a torus knot on Canvas. Drag to rotate it, switch between Ink, Glass and Dots, or use the arrow keys and Enter.
- `layout.js`, `experience.js` and `stage.js` handle navigation, page content, rotating greetings and interactive experiments.
- `studies.js` holds the case studies. `projects.js` supplies project notes and screenshot references. `app.js` filters the public GitHub response for the project list and uses `public.js` when GitHub is unavailable.
- `campus.js` powers the experience and achievements page, linked from the home page and About.

## Run locally

```sh
git clone https://github.com/nishantparwani/nishantparwani.github.io.git
cd nishantparwani.github.io
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000). The checked-in HTML is ready to serve.

## Search and sharing

The ten pages include readable HTML, canonical links, individual descriptions, structured data and social cards. The [sitemap](https://nishantparwani.com/sitemap.xml) lists the canonical pages. The [crawler rules](https://nishantparwani.com/robots.txt) allow named search engines and link previews and ask other automated crawlers to stay out. Public content remains accessible to clients that ignore these rules.

After editing the shared page templates, project data or metadata, run `node build-search.cjs` and commit the regenerated HTML and sitemap. The script uses Node’s built-in modules. Share images live in `assets/share/` and use a 1200 × 630 canvas.
