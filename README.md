# Soundarya D — Portfolio

Personal portfolio website built with **React**, **Vite**, and plain **CSS**.

Live URL (once deployed via GitHub Pages): `https://soundaryad1123.github.io/portfolio/`

## Edit Content

All personal details, education, contact links, skills, and projects are stored in [`src/data.js`](src/data.js).

- **Profile, education, and contact links:** Update `profile` (set any contact link to `null` to hide it).
- **Skills:** Update `skillGroups`.
- **Add a project:** Append a new object to the `projects` array:

```js
{
  id: "project-slug",
  title: "Project Name",
  subtitle: "Short Type Label",
  description: "Concise description of what the project does.",
  portals: [], // optional short badges
  features: ["Feature one", "Feature two"],
  techStack: ["React", "FastAPI"],
  github: "https://github.com/soundaryad1123/repo-name",
  liveDemo: null, // add a URL to show the Live Demo button
}
```

- **Accent colour:** Change `--accent` (and `--accent-soft` / `--accent-border`) in [`src/styles.css`](src/styles.css).

## Run Locally

```bash
npm install
npm run dev
```

*(On Windows PowerShell, if scripts are restricted, run `npm.cmd install` and `npm.cmd run dev`.)*

## Build for Production

```bash
npm run build
```

Output is generated in `dist/` with the Vite base path `/portfolio/` (configured in [`vite.config.js`](vite.config.js)).

## Redeploy

Every push to the `main` branch automatically triggers the GitHub Actions workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and publishes the updated site to GitHub Pages.

1. Edit `src/data.js` (or styles/components).
2. Test locally with `npm run build`.
3. Commit and push to `main`:

```bash
git add .
git commit -m "Update portfolio content"
git push
```
