# ClipherForge Exchange — Legal Hub (React + Vite)

A responsive React web application featuring **separate pages** for:
- **Privacy Policy** (`/#/privacy-policy`)
- **Terms of Service** (`/#/terms-of-service`)

Styled with Tailwind CSS using the ClipherForge Exchange brand palette (`#06133d`, `#0055ff`, `#ff5500 → #ffaa00`) and includes the official logo in `public/logo.png`.

## Local Development
```bash
npm install
npm run dev
```

## Build for GitHub Pages
```bash
npm run build
```
The production build will be generated in the `dist/` folder with relative asset paths (`base: './'`) and hash routing (`HashRouter`), so both pages work seamlessly on GitHub Pages without 404 errors.
