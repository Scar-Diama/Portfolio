# Shea Turner — Portfolio

Personal portfolio for Shea Turner, a games programmer and software developer. The site is a static, multi-page website built with HTML, CSS, JavaScript, and [Vite](https://vite.dev/).

**Live site:** [scar-diama.github.io/Portfolio](https://scar-diama.github.io/Portfolio/)

## Getting started

Use Node.js **24.15 or later** (22.22.2 or later within Node 22, or Node 26 and later, also works).

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173/Portfolio/`.

## Commands

| Command                | Description                                                              |
| ---------------------- | ------------------------------------------------------------------------ |
| `npm run dev`          | Start the development server with hot reloading.                         |
| `npm run build`        | Create the production site in `dist/` and verify local links and assets. |
| `npm run preview`      | Serve the production build locally. Run `npm run build` first.           |
| `npm run lint`         | Check JavaScript and HTML with ESLint and CSS with Stylelint.            |
| `npm run format`       | Format the project with Prettier.                                        |
| `npm run format:check` | Check formatting without changing files.                                 |
| `npm run check`        | Run linting, formatting checks, and the production build.                |

## Project structure

```text
.
├── .github/workflows/deploy.yml   # Continuous integration and GitHub Pages deployment
├── index.html                     # Home page
├── TRM.html                       # Modding and community work
├── project-un-tyneley-demise.html # An Un-tyne-ly Demise escape room
├── public/
│   └── favicon.svg                # Files copied directly to the site root
├── scripts/
│   ├── check-build.js             # Verify links, assets, and unique IDs in the build
│   └── html-partials.js           # Insert shared HTML during development and builds
├── src/
│   ├── assets/
│   │   ├── documents/             # CV
│   │   ├── images/                # Project screenshots
│   │   └── videos/                # Project demos
│   ├── partials/                  # Shared page head, project navigation, and footer
│   ├── scripts/                   # Entry point and expandable project panels
│   └── styles/main.css            # Shared stylesheet
├── eslint.config.js
├── stylelint.config.js
└── vite.config.js
```

The existing HTML page filenames are retained so that published links and bookmarks continue to work.

## Editing content

- Edit page content directly in the corresponding root HTML file.
- Edit shared elements in `src/partials/`. Pages insert these fragments with `{{ include:shared-head }}`, `{{ include:project-nav }}`, and `{{ include:site-footer }}`.
- Add media to the appropriate directory under `src/assets/` and reference it with a root-relative path, such as `/src/assets/images/factor-5.png`. Vite bundles referenced files and adds the deployment base path automatically.
- To add another page, create an HTML entry in the project root and register it in `build.rollupOptions.input` in `vite.config.js`.

## Deployment

The site is published as a GitHub Pages project site at `/Portfolio/`, which is the default `base` in `vite.config.js`. There is no custom domain.

1. In the GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push changes to the `main` branch.

The [deployment workflow](.github/workflows/deploy.yml) installs the locked dependencies, runs linting and formatting checks, builds the site, and deploys `dist/`. Pull requests run the same checks without deploying. The workflow can also be started manually from the **Actions** tab.

If an existing repository previously served the static site directly, remove the obsolete root files (`style.css`, `screenshots/`, `movies/`, `CV/`, and any tracked `.vs/` files) when committing this version. `dist/` should remain untracked.

### Hosting at a different path

For a custom domain or a root-hosted site, set the base path to `/`:

```bash
VITE_BASE_PATH=/ npm run build
```

In Windows PowerShell:

```powershell
$env:VITE_BASE_PATH = "/"
npm run build
```

Set the same environment variable for the build step in the deployment workflow when changing the production host.
