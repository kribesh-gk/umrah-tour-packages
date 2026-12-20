# Al-Manar Umrah — Umrah Packages from Dubai Landing Page

All-inclusive 5-night Umrah packages from Dubai & the UAE covering 2 nights in Madinah, 3 nights in Makkah, Haramain High-Speed Train, Umrah visa, and guided Ziyarat.

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

To refresh the pre-built GitHub Pages folder (`docs/`):

```bash
npm run build:pages
```

## Deploying to GitHub Pages (Choose One)

### Option A — Deploy from `/docs` (Instant, No Build Needed)
1. Push/sync this repository to GitHub.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, pick **Deploy from a branch**.
4. Select branch **`main`** (or your default branch) and folder **`/docs`** (do **not** pick `/ (root)` — `/ (root)` serves raw `/src/main.tsx` which always shows a blank page).
5. Click **Save**.

### Option B — Deploy via GitHub Actions
1. Open **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment → Source**, pick **GitHub Actions**.
3. Open the **Actions** tab and verify **Deploy to GitHub Pages** finishes green.
