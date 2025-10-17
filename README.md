
# Portfolio Site (React-enhanced)

Objective
---------
This is a personal portfolio site for Swayam Panchal. The original site is static HTML/CSS. The `index.html` has been enhanced to demonstrate React integration (via CDN) and provide a small React component structure.

Framework / Technology
----------------------
- React 18 (UMD development build via CDN)
- Babel standalone for inline JSX (development only)
- Plain HTML/CSS for styling (`style.css`)

Key Features Implemented
------------------------
- React integration: `index.html` now mounts a React app and components (Nav, Header, Footer, ProjectInfo).
- Preserved responsive styling via the original `style.css`.
- Documentation and deployment instructions included below.

Hosting
-------
Deploy to any static host. Options:
- GitHub Pages: push repository to GitHub and enable Pages (branch: `main` or `gh-pages`).
- Vercel / Netlify: Connect the repository and deploy — both detect static projects automatically.

Local development (Vite)
------------------------
Install dependencies and run the Vite dev server:

```powershell
cd 'c:\Users\LENOVO\OneDrive\Desktop\Portfolio'
npm install
npm run dev
```

Build for production:

```powershell
npm run build
npm run preview  # to preview the production build locally
```

Next steps
----------
- The project has been migrated to Vite + React. Components and pages live under `src/`.
- Deploy the `dist/` folder to GitHub Pages, Vercel, or Netlify. Vercel/Netlify can deploy directly from the repository and run the build step automatically.
