# Dabbi's Photographs

Place Dabbi's real photographs in this folder so they appear everywhere across the website permanently (including when deployed to Vercel):

- `dabbi-1.jpg` — Primary portrait (used in the hero Polaroid, the album, and the closing portrait)
- `dabbi-2.jpg` — Second photograph (used in Meet Dabbi and the album)

You can also use `.png` or `.webp` — just update the `src` field in `src/data/dabbi.ts`.

To add more photos later:
1. Drop `dabbi-3.jpg`, `dabbi-4.jpg`, etc. into this folder (`public/images/`).
2. Add a matching entry to `DABBI_PHOTOS` in `src/data/dabbi.ts`.
3. Every new photo automatically appears in the Polaroid scrapbook album and lightbox!
