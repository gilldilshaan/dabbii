# Dabbi — A Little World That Will Always Be His

A warm, handcrafted digital scrapbook celebrating **Dabbi** — built with React, TypeScript, Tailwind CSS v4, and Framer Motion, ready for Vercel deployment.

## Adding Dabbi's Authentic Photographs

1. Copy Dabbi's two real photos into `public/images/` as:
   - `public/images/dabbi-1.jpg` (used in the Hero Polaroid, Album, and Closing portrait)
   - `public/images/dabbi-2.jpg` (used in Meet Dabbi and the Album)
2. To add even more photos later:
   - Drop `dabbi-3.jpg`, `dabbi-4.jpg`, etc. into `public/images/`.
   - Add an entry to `DABBI_PHOTOS` in `src/data/dabbi.ts`.
   - New photos automatically appear in the Polaroid scrapbook album and lightbox.

You can also click **Add Dabbi's photos** (bottom-right corner of the running site) to preview local image files right away in the browser before committing them to `public/images/`.

## Editing Memories, Quiz & Random Moments

All scrapbook content lives in one clean file: `src/data/dabbi.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

The project includes `vercel.json` and builds cleanly to `dist/` with:

```bash
npm run build
```

Push the repository to GitHub (with Dabbi's photos inside `public/images/`) and import it in Vercel — no backend, database, or environment variables required.
