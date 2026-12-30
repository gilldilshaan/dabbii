# Dabbi's Little World 🐾

> *Small enough to fit in your arms, big enough to fill your entire heart.*

A handcrafted, pastel kawaii digital scrapbook and storybook dedicated to **Dabbi** (also known as **Dabbu**) — made with love for **Japji**, his favourite human.

Always remembered · **18 November 2026** ♡

---

## ✨ What's Inside

Every section has its own soft pastel storybook world connected by scalloped paper-cut edges and dashed stitching:

| Section | Description |
| --- | --- |
| **Welcome to Dabbi's Little World** | Pastel sky hero featuring Dabbi's sunlit bench portrait (`dabbi-126.jpeg`) in an organic flower-framed cutout with a hanging *"goodest boy"* collar tag, floating clouds, bones, and interactive mascot. |
| **Meet Dabbi!** | Mint scrapbook spread with his matching spotted-plushie Polaroid (`dabbi-30.jpeg`), Official Puppy Card, and Dabbi curled on his favourite rug. |
| **Treat & Belly-Rub Bowl** | Butter-yellow interactive snack corner with a ceramic `DABBI` bowl, bouncy buttons for *chicken, bread, pizza, paneer, burger, cake/ladoo/barfi*, and *belly rubs* — plus a wiggling **Offer Roti** refusal button and a hoverable *"Dabbi approved"* chicken mascot. |
| **Things Only Dabbi Would Do** | Lavender sheet of **11 collectible die-cut flip stickers** — *The Chicken King*, *The Kitchen Stare*, *Little Escape Artist*, *His Favourite Rug*, *The Roll-Over Champion*, *Sunbeams & Neeni*, *Legs in the Air*, *Midnight Requests*, *His Favourite Human*, *The Shower Truce*, and *"Dabbu, Papa Aa Gaye!"* — plus a clickable roll-over Dabbi mascot. |
| **Growing Up Adorable (Throwback)** | Sky-blue scrapbook highlights featuring younger throwback Dabbi, blue aviator sunglasses, curtain hide-and-seek, his boop-able snoot, courtyard milk break, and *"He scared so he w me"*. |
| **A Day in Dabbi's Life** | Pink storybook timeline tracing Dabbi's real daily routine — morning sunbeam *neeni*, lunch kitchen stare at Mumma, rug patrol, bath truce → *mitti*, *"Dabbu, papa aa gaye!"*, and midnight doorbell. |
| **Japji, Dabbi & Family** | Cream keepsake gallery celebrating the framed family portrait, floor naps and hugs, head pats by the gate, and warm family evenings together. |
| **Baby Dabbi & New Little Clips** | Butter-yellow floral storybook spotlight featuring baby puppy Dabbi (`dabbi-128.jpeg`) surrounded by orange blossoms alongside playable video clips (`dabbi-v50`–`v52`). |
| **Dabbi's Stories** | Interactive lavender 6-chapter illustrated storybook covering everything we know about Dabbi (*The Flower-Garden Puppy*, *The Great Roti Refusal*, *The Sunbeam & Neeni Club*, *The Bath-Time Great Escape*, *"Dabbu, Papa Aa Gaye!"*, and *Always Beside Japji*) plus the 5 newest video clips (`dabbi-v53`–`v57`). |
| **Photo & Video Album** | Baby-pink hanging clothesline Polaroid gallery holding **135 unique real photos** and **57 unique real videos** with **Favourites**, **All photos**, and **Videos** tabs, progressive loading, and a full-screen keyboard-accessible photo & video lightbox (`←`, `→`, `Escape`). |
| **How Well Do You REALLY Know Dabbi?** | Playful 10-question pastel puppy personality quiz with paw progress dots, instant feedback, confetti celebration, and a `Certified Japji Score!`. |
| **Midnight Adventures** | Dreamy lavender-periwinkle twilight illustration with crescent moon, twinkling stars, and an interactive 3D swinging door that opens onto a moonlit garden with animated paw prints. |
| **If Dabbi Could Tell You One More Thing…** | Cream airmail envelope addressed **"For Japji"** with a puffy paw wax seal that opens into a tender, lined diary letter signed *Dabbi (Dabbu)*. |
| **Need a Dabbi Moment?** | Stacked butter-yellow deck of non-repeating folded smile notes drawn from his real habits. |
| **Dabbi's Keepsake Jar** | Mint interactive love-note jar (saved locally in the browser) where Japji can leave sweet memories anytime, seeded with notes from Japji, Papa & Mumma. |
| **Storybook Ending** | Forehead-to-forehead closing portrait (`dabbi-01.jpeg`) surrounded by daisies, hearts, stars, and a gentle keepsake line remembering **18 November 2026**. |

### Little Interactive Surprises

- Tap **any photograph** to burst pastel hearts upward.
- Click the **recurring illustrated Dabbi mascot** (inspired by his real white-and-black-spotted coat, tall upright black ears, and eye patch) to make him roll over or share a note.
- Hover over **chicken-holding Dabbi** for *"Dabbi approved 🍗"*.
- Tap the floating **paw button** (bottom-left) anytime for a surprise Dabbi memory.
- Respects `prefers-reduced-motion` across all animations.

---

## 📸 Media Archive

- **135 unique real photographs** in `public/images/` (MD5-deduplicated)
- **57 unique real videos** in `public/videos/` (MD5-deduplicated, optimized with `ffmpeg` to max 720p H.264 + `+faststart` for fast mobile streaming)
- Auto-registered in [`src/data/dabbiMedia.ts`](src/data/dabbiMedia.ts)

### Adding More Photos or Videos Later

1. Drop new images into `public/images/` (e.g. `dabbi-136.jpeg`) or videos into `public/videos/` (e.g. `dabbi-v58.mp4`).
2. Add the path (`"/images/dabbi-136.jpeg"` or `"/videos/dabbi-v58.mp4"`) to `DABBI_IMAGE_FILES` or `DABBI_VIDEO_FILES` in [`src/data/dabbiMedia.ts`](src/data/dabbiMedia.ts).
3. Run `npm run build` — they automatically appear in the album and lightbox.

You can also click **Photos** in the bottom-right corner of the live website to preview local files right in the browser before committing them.

---

## 🛠️ Tech Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS v4**
- **Framer Motion** (smooth spring animations & reduced-motion support)
- **Lucide React** icons
- **Google Fonts:** `Fredoka` (display), `Nunito` (body), `Caveat` (handwritten notes)

---

## 🗂️ Project Structure

```text
dabbi-little-world/
├── public/
│   ├── favicon.svg              # Pastel pink paw favicon
│   ├── images/                  # 127 unique real photographs of Dabbi
│   └── videos/                  # 49 unique optimized videos of Dabbi
├── src/
│   ├── components/
│   │   ├── AmbientEffects.tsx   # Scroll paw trail & desktop click paw stamps
│   │   ├── ClosingSection.tsx   # Storybook ending & 18 Nov 2026 keepsake
│   │   ├── DabbiMascot.tsx      # Recurring illustrated Dabbi companion (6 poses)
│   │   ├── DabbiPhoto.tsx       # Photo renderer with click heart bursts
│   │   ├── Doodles.tsx          # Hand-drawn SVG bones, clouds, daisies, tape, scallops
│   │   ├── HeroSection.tsx      # Pastel sky hero opening
│   │   ├── LetterSection.tsx    # Airmail envelope & love letter for Japji
│   │   ├── LittleDabbi.tsx      # Throwback & silly days highlight section
│   │   ├── MeetDabbi.tsx        # Intro spread & Official Puppy Card
│   │   ├── MemoryCards.tsx      # 11 collectible die-cut flip stickers
│   │   ├── MemoryGenerator.tsx  # Random Dabbi moment slip deck
│   │   ├── MidnightDoor.tsx     # Dreamy twilight swinging door diorama
│   │   ├── PersonalityQuiz.tsx  # 10-question puppy quiz with confetti
│   │   ├── PhotoAlbum.tsx       # Full 127-photo / 49-video album & lightbox
│   │   ├── PhotoTray.tsx        # Local drag-and-drop photo preview drawer
│   │   ├── ScrapbookNav.tsx     # Floating pastel section nav pill
│   │   ├── SurpriseToast.tsx    # Bottom-left paw surprise memory button
│   │   ├── TogetherMoments.tsx  # Japji, Dabbi & family keepsake wall
│   │   └── TreatJar.tsx         # Interactive treat bowl & Roti refusal
│   ├── context/
│   │   └── PhotoContext.tsx     # Client-side photo preview state
│   ├── data/
│   │   ├── dabbi.ts             # Copy, traits, stickers, quiz, moments & letter
│   │   └── dabbiMedia.ts        # Auto-registered image & video lists
│   ├── App.tsx
│   ├── index.css                # Pastel theme tokens & scrapbook utilities
│   └── main.tsx
├── vercel.json                  # Ready for one-click Vercel deployment
└── package.json
```

---

## 💻 Local Development

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run build
npm run lint
```

---

## 🚀 Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import this repository.
2. Keep the default Vite settings (already configured in [`vercel.json`](vercel.json)) and click **Deploy**.
3. No backend, database, or environment variables required.

---

*Made with all our love for **Japji**, Dabbi's favourite human. Forever our little Dabbi.* ♡
