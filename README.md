# parkside-react-ts

A small React + TypeScript project built with [Vite](https://vite.dev), used for the React section of class.

It renders three `TestButton` components in different colors and counts how many times they've been clicked.

## Getting started

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173. The page reloads in the browser when you save a file.

## Scripts

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Start the dev server                                 |
| `npm run typecheck` | Check the TypeScript types without building          |
| `npm run lint`      | Lint the code with oxlint                            |
| `npm run build`     | Type-check and build a production bundle in `dist/`  |
| `npm run preview`   | Serve the production bundle locally                  |

## Where things are

- `src/main.tsx`: mounts the React app onto the page
- `src/App.tsx`: the top-level component; holds the click count
- `src/components/TestButton.tsx`: a reusable button with typed props

## JavaScript vs. TypeScript

This project started out in JavaScript. The last JS version is tagged `js-version`, so you can see exactly what changed in the conversion:

```bash
git diff js-version -- src
```
