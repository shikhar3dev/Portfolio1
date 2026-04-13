# Shikhar Portfolio

Production-ready React + Vite portfolio with modular sections, 3D scene rendering, cinematic interactions, and a centralized content system.

## Quick Start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Single Source Of Truth Content

All user-facing content lives in:

- `src/config/siteContent.js`

This includes:

- personal and hero text
- navigation labels and story chapters
- about content
- skills lists
- projects list
- contact content
- loading screen text
- chatbot copy and responses

### Add A New Project

Only edit `src/config/siteContent.js`:

1. Add one object under `projects.items`.
2. Set `name`, `short`, `details`, `image`, `githubUrl`, `liveUrl`, `stack`, `status`.
3. Save. No component changes needed.

## Config Architecture

- `src/config/siteContent.js`: editable portfolio content
- `src/config/iconRegistry.js`: icon key to icon component map
- `src/config/portfolioData.js`: normalized runtime data used by UI

## Folder Structure

```text
src/
	components/
		scene/
		sections/
		ui/
	config/
		siteContent.js
		iconRegistry.js
		portfolioData.js
	hooks/
	App.jsx
	index.css
	main.jsx
public/
	models/
	project-previews/
vercel.json
```

## Vercel Deployment

This project is preconfigured for Vercel:

- `vercel.json` includes SPA rewrite to `index.html`
- static asset caching headers are configured for `/assets/*`
- `vercel-build` script is available in `package.json`

Deploy flow:

1. Push to GitHub.
2. Import repository in Vercel.
3. Framework preset: `Vite`.
4. Build command: `npm run build` (or `npm run vercel-build`).
5. Output directory: `dist`.
