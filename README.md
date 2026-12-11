# Hack Club Medals

A fan-made medal shelf for Hack Club. Built with Vite + TypeScript.

## Run it

This is a Vite project, so it needs the Vite dev server (or a production build).
Opening `index.html` with VS Code Live Server will **not** work: the raw TypeScript
entry can't run in the browser, and `/brand/*` / `/fonts/*` live inside `public/`,
which only Vite maps to the site root.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually <http://localhost:5173>).

## Production preview

```bash
npm run build
npm run preview
```

`npm run build` writes a self-contained site to `dist/`. Any static server works
when `dist/` is the document root, for example:

```bash
cd dist && python3 -m http.server 5500
```

## Live Server

The included `.vscode/settings.json` points Live Server at `dist/`.
Run `npm run build` first, then start Live Server. For live editing, use
`npm run dev` instead.
