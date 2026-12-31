# Our Little Universe ♡

A romantic New Year 2027 website for **Pgl Admi 🥰** and **Sweetheart 😊**.

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP.
3. Open the extracted folder in VS Code.
4. Open terminal and run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite.

## Publish on GitHub Pages
1. Create a new GitHub repository and upload the extracted project files (not the ZIP itself).
2. In the repository, open **Settings → Pages**.
3. Choose **GitHub Actions** as the build and deployment source.
4. Add the workflow below as `.github/workflows/deploy.yml`.
5. Push/commit the files. The live URL will appear under Settings → Pages.

### `.github/workflows/deploy.yml`
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## Personalize it
- Replace the demo memory card in `src/App.jsx` with your own photo when you're ready.
- The date and time dedication is intentionally **“Puri Zindagi”**.
- Music starts only after the visitor presses the music button. Add your own licensed MP3 as `public/music.mp3` if desired. This starter does not bundle copyrighted songs.
- The two characters are represented as a couple silhouette/illustration, not real people. Add a real photo only if both people are comfortable sharing it.

## Notes
This is a polished front-end experience. Real accounts, private messages shared between devices, and cloud photo uploads need a backend such as Supabase; those are not enabled in this static demo.


## Final version features
- 50 categorized Love Letter Jar messages, drawn randomly without repeats until all 50 have appeared.
- An “Open when you miss me” comfort note.
- A clickable secret star message in Our Little Universe.
- The story is written honestly as an online connection; it does not imply an in-person meeting.

The soundtrack toggle is a placeholder: add your own licensed audio file and wire it up if you want real background music. This project is frontend-only; accounts, cloud storage, and live messaging need a backend.
