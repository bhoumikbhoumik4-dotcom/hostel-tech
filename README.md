# Hostel Tech

A responsive, installable static directory for open-source games, developer tools and AI coding agents.

## Features
- Responsive layout for Android, tablets and desktop
- Search across project names, categories and descriptions
- Category filters and saved/favourite resources
- Light/dark theme preference
- GitHub links open safely in a new tab
- PWA manifest and service worker for install/offline shell
- No backend, account, API key or paid service required to run the directory

## Run locally
The simplest option is to open `index.html` in a browser. For service-worker/PWA testing, serve it over localhost:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy free with GitHub Pages
1. Create a GitHub repository named `hostel-tech`.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, select **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

GitHub Pages guide: https://docs.github.com/en/pages/getting-started-with-github-pages

## Android install
After deploying to HTTPS, open the site in Chrome on Android. Use the browser menu and choose **Install app** or **Add to Home screen** (wording varies by browser). The service worker caches the app shell after the first successful visit.

## Add or edit resources
Open `app.js` and add an object to the `resources` array:

```js
{
  id: "unique-id",
  name: "Project name",
  category: "games", // games | tools | agents
  icon: "✦",
  tag: "SHORT LABEL",
  description: "A short, accurate description.",
  license: "Check repository",
  url: "https://github.com/owner/repository"
}
```

Only add projects after checking their official repository, current license, platform support and whether hosting/model usage costs extra.

## Important notes
- This site is a curated directory, not the owner or maintainer of the linked projects.
- “Open source” does not automatically mean every hosted service, model, add-on or deployment is free.
- AI coding agents may need a model provider, API credits, compatible hardware or a server. Confirm costs and requirements on each official project page.
- Review each repository's current license before copying, modifying or distributing code.
- Saved resources and theme are stored in the browser's local storage on that device.

## Project structure
```
hostel-tech/
├── index.html
├── styles.css
├── app.js
├── manifest.webmanifest
├── sw.js
├── README.md
└── assets/
    └── logo.svg
```

## Curated starting points
- Godot: https://github.com/godotengine/godot
- Luanti: https://github.com/luanti-org/luanti
- Blender: https://github.com/blender/blender
- OpenHands: https://github.com/OpenHands/OpenHands
- Aider: https://github.com/Aider-AI/aider
- Continue: https://github.com/continuedev/continue
