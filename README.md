# BigAds

BigAds is a responsive, one-page editorial demo built with HTML, CSS and JavaScript. The page presents an English article about the International Space Station and shows a fullscreen promotional interstitial after a short delay.

## Features

- Responsive desktop and mobile layout
- English editorial article about the International Space Station
- Fullscreen advertisement overlay 10 seconds after page load
- Random selection from the images in `images/`
- 10-second advertisement duration
- Large `PETS` badge and neon caption
- Close button available 5 seconds after the advertisement appears
- Advertisement shown again on every page reload
- Demo analytics events logged to the browser console
- Reading-progress indicator and mobile navigation

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
├── README.md
└── images/
    ├── 3.jpg
    ├── 4.jpg
    ├── 6.jpg
    └── 8.jpg
```

## Run locally

Serve the project through a local HTTP server:

```bash
cd E:\BigAds
python -m http.server 8765
```

Then open `http://localhost:8765`.

Opening `index.html` directly can work in some browsers, but using a local server is recommended.

## Advertisement behavior

On page load, the interstitial is scheduled for 10 seconds later. It remains visible for 10 seconds and closes automatically. The close button becomes available after 5 seconds. Reloading the page schedules another advertisement.

A random image is selected from `images/3.jpg`, `images/4.jpg`, `images/6.jpg`, and `images/8.jpg` for each advertisement.

The following demo events are written to `console.log`:

- `ad_impression`
- `ad_viewable`
- `ad_dismiss`
- `ad_timer_complete`

## Publishing

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml` that deploys the site to GitHub Pages.

After pushing this workflow to `main`, open the repository on GitHub:

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Open **Actions** and run `Deploy BigAds to GitHub Pages` once if needed.
4. The live URL will be shown on the workflow run and in **Settings → Pages**.

The workflow runs automatically for every push to `main` and can also be started manually.

## Media and rights

The photographs under `images/` are local demo assets. Before public or commercial distribution, verify that you have the necessary rights or licenses for them.
