# Vapor Egg — Garrett Troyer

A pixel-art Austin portfolio built with Vite, React, TypeScript, Tailwind and shadcn/ui. Twelve eggs lead to public projects. Hints start after eight seconds of active exploration and finish within 45 seconds. The project archive is always available. Reduced motion lights all eggs immediately. Optional sound uses Web Audio; progress stays in the browser.

## Run locally

With Node 22.18+ and npm:

```bash
npm ci
npm run dev
```

Open the address Vite prints. No environment variables or backend required.

```bash
npm test
npm run lint
npm run build
npm run preview
```

## GitHub Pages

The `docs/` folder is the deployable site for `https://fruityvegetables.github.io/vapor-egg/`. In [Settings → Pages](https://github.com/fruityvegetables/vapor-egg/settings/pages), select **Deploy from a branch**, **main**, **/docs**, then **Save**.

After editing the source, run `npm run build:pages` and commit the updated `docs/` together with your source changes. Do not edit the generated files directly. The normal `npm run build` instead produces `dist/` for hosting at a domain root.

## Editing

- `src/projects.ts` contains the public project text and repository slugs. Entries match the positions in `src/Skyline.tsx` in order. Egg coordinates use the 800 × 480 `public/afterglow.png` artwork.
- `src/discovery.ts` controls the reveal schedule. Use **How to play → Restart hunt** to clear collected eggs.
- `src/Skills.tsx` and `src/App.tsx` contain the skills, education and experience.
