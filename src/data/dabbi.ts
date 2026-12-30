import { DABBI_IMAGE_FILES, DABBI_VIDEO_FILES } from './dabbiMedia'

export interface DabbiPhoto {
  id: string
  /** Key used for local preview uploads (matches filename stem like 'dabbi-1') */
  slotKey: string
  /** Path under /public/images/ — drop the real file there for permanent deployment */
  src: string
  alt: string
  caption: string
  note: string
  tag: 'portrait' | 'moment' | 'detail'
  /** CSS object-position to keep Dabbi's eyes & ears framed nicely */
  objectPosition?: string
  /** Optional zoom crop for close-up scrapbook detail frames derived from an authentic photo */
  scale?: number
  rotation: number
  tapeColor: 'blush' | 'sage' | 'lavender' | 'peach'
  aspect?: string
  isDetailCrop?: boolean
  dateHint?: string
  featured?: boolean
}

export interface DabbiVideo {
  id: string
  src: string
  caption: string
  note: string
  rotation: number
  tapeColor: 'blush' | 'sage' | 'lavender' | 'peach'
}

const TAPE_CYCLE: DabbiPhoto['tapeColor'][] = ['blush', 'sage', 'lavender', 'peach']
const ROTATION_CYCLE = [-2.4, 2.0, -1.6, 2.5, -2.1, 1.5, -1.9, 2.2]

const FEATURED_META: Record<
  string,
  { caption: string; note: string; objectPosition: string; tag: DabbiPhoto['tag']; label: string }
> = {
  '/images/dabbi-135.jpeg': {
    caption: 'Safe inside Japji’s arms',
    note: 'Japji smiling warmly with both arms wrapped around her little boy and Dabbi right beside her.',
    objectPosition: 'center 30%',
    tag: 'moment',
    label: 'Pure love',
  },
  '/images/dabbi-131.jpeg': {
    caption: 'Hanging out with the whole gang',
    note: 'Dabbi claiming the white coffee table like the boss right in front of Japji and the kids.',
    objectPosition: 'center 38%',
    tag: 'moment',
    label: 'Family',
  },
  '/images/dabbi-129.jpeg': {
    caption: 'Courtyard buddy & red blooms',
    note: 'Mid-wag tail on a breezy evening stroll beside the little one in the blue jacket.',
    objectPosition: 'center 42%',
    tag: 'moment',
    label: 'Sweet day',
  },
  '/images/dabbi-128.jpeg': {
    caption: 'Baby Dabbi in the flowers',
    note: 'Look at those giant bunny-sized black ears, chunky spotted puppy paws, and the happiest pink tongue in the garden!',
    objectPosition: 'center top',
    tag: 'portrait',
    label: 'Baby Dabbi',
  },
  '/images/dabbi-126.jpeg': {
    caption: 'Little prince on his bench',
    note: 'Both big black ears up, spotted paws crossed gracefully over the edge — pure Dabbi perfection.',
    objectPosition: 'center 32%',
    tag: 'portrait',
    label: 'Hero portrait',
  },
  '/images/dabbi-24.jpeg': {
    caption: 'Sunlit golden boy',
    note: 'His white coat with black spots, those big alert black ears, and the gentlest brown eyes soaking up the sunshine.',
    objectPosition: 'center 55%',
    tag: 'portrait',
    label: 'Golden hour',
  },
  '/images/dabbi-30.jpeg': {
    caption: 'Twin with his spotted plushie',
    note: 'Soft morning light, amber eyes, and his tiny look-alike black-and-white stuffed toy right under his paws.',
    objectPosition: 'center top',
    tag: 'portrait',
    label: 'Favourite',
  },
  '/images/dabbi-127.jpeg': {
    caption: '3 years ago — little Dabbi!',
    note: 'A throwback memory of our little boy peeking over the ledge with those giant ears.',
    objectPosition: 'center 42%',
    tag: 'moment',
    label: 'Throwback',
  },
  '/images/dabbi-118.jpeg': {
    caption: 'Coolest boy in blue shades',
    note: 'Too cool for roti — Dabbu rocking his sunglasses like a tiny superstar.',
    objectPosition: 'center 35%',
    tag: 'moment',
    label: 'Superstar',
  },
  '/images/dabbi-125.jpeg': {
    caption: 'Floor naps & tightest hugs',
    note: 'Sleeping peacefully tucked right inside Japji’s arm on the floor.',
    objectPosition: 'center 42%',
    tag: 'moment',
    label: 'Pure love',
  },
  '/images/dabbi-110.jpeg': {
    caption: 'Our framed family portrait',
    note: 'Dabbi standing proudly right beside Japji in a real framed keepsake.',
    objectPosition: 'center 35%',
    tag: 'moment',
    label: 'Family',
  },
  '/images/dabbi-104.jpeg': {
    caption: 'The ultimate boop-able snoot!',
    note: 'That unforgettable big nose and sweet amber-brown eyes saying hello up close.',
    objectPosition: 'center 42%',
    tag: 'detail',
    label: 'Close-up',
  },
  '/images/dabbi-108.jpeg': {
    caption: 'Safe right next to Japji',
    note: '“He scared so he w me” — whenever he felt shy, he came straight to his safe place.',
    objectPosition: 'center 32%',
    tag: 'moment',
    label: 'Safe place',
  },
  '/images/dabbi-100.jpeg': {
    caption: 'Little printed Polaroid',
    note: 'A tiny real printed keepsake surrounded by little paw prints and flowers.',
    objectPosition: 'center 52%',
    tag: 'detail',
    label: 'Keepsake',
  },
  '/images/dabbi-01.jpeg': {
    caption: 'Forehead to forehead, forever',
    note: 'His favourite place wasn’t just a room — it was right beside Japji, holding her hand.',
    objectPosition: 'center 42%',
    tag: 'moment',
    label: 'Pure love',
  },
  '/images/dabbi-40.jpeg': {
    caption: 'Quiet afternoon with Japji',
    note: 'Sitting calmly beside his favourite human, ears up, heart full.',
    objectPosition: 'center 40%',
    tag: 'moment',
    label: 'Favourite',
  },
  '/images/dabbi-20.jpeg': {
    caption: 'Sunset explorer by the water',
    note: 'Watching pastel skies reflect on the water — always curious about the whole wide world.',
    objectPosition: 'center 68%',
    tag: 'moment',
    label: 'Adventure',
  },
  '/images/dabbi-35.jpeg': {
    caption: 'Midnight side-eye!',
    note: 'The classic “can we stay outside a little longer?” look under the night sky.',
    objectPosition: 'center 45%',
    tag: 'moment',
    label: 'Night owl',
  },
  '/images/dabbi-14.jpeg': {
    caption: 'King of the mitti hill',
    note: 'Naturally drawn straight to the mitti — ears standing tall against the blue sky.',
    objectPosition: 'center 30%',
    tag: 'moment',
    label: 'Mitti king',
  },
  '/images/dabbi-06.jpeg': {
    caption: 'Smiles & yellow blossoms',
    note: 'Happy little tongue out, black spots gleaming, wandering through bright yellow petals.',
    objectPosition: 'center 42%',
    tag: 'moment',
    label: 'Sunny day',
  },
  '/images/dabbi-03.jpeg': {
    caption: 'On his patterned rug',
    note: 'Tail mid-wag right on his cosy corner.',
    objectPosition: 'center 52%',
    tag: 'moment',
    label: 'Home',
  },
  '/images/dabbi-05.jpeg': {
    caption: 'Legs up, big happy grin',
    note: 'Zero dignity, 100% pure grass bliss and tiny teef.',
    objectPosition: 'center 50%',
    tag: 'moment',
    label: 'Classic Dabbi',
  },
}

const FEATURED_ORDER = Object.keys(FEATURED_META)
const REMAINING_IMAGES = DABBI_IMAGE_FILES.filter((src) => !FEATURED_META[src])
const ORDERED_IMAGES = [
  ...FEATURED_ORDER.filter((src) => DABBI_IMAGE_FILES.includes(src)),
  ...REMAINING_IMAGES,
]

const CASUAL_CAPTIONS = [
  'Another sweet Dabbi moment',
  'Our tiny spotted boy',
  'Big ears, bigger heart',
  'Caught being adorable again',
  'Precious memory kept forever',
  'Dabbu on his daily rounds',
  'Thinking about chicken, probably',
  'Sunny day with our goodest boy',
  'Always ready for an adventure',
  'Pure puppy joy',
]

/**
 * All unique real photographs from C:\Users\gilld\Music\Dabbi
 * (featured portraits curated first, exact duplicates automatically removed).
 */
export const DABBI_PHOTOS: DabbiPhoto[] = ORDERED_IMAGES.map((src, index) => {
  const meta = FEATURED_META[src]
  const stem = src.split('/').pop()?.replace(/\.[^.]+$/, '') ?? `dabbi-${index + 1}`
  return {
    id: stem,
    slotKey: stem,
    src,
    alt: meta?.caption
      ? `Dabbi — ${meta.caption}`
      : `Real photograph #${index + 1} of Dabbi, a white dog with black spots and big black ears`,
    caption: meta?.caption ?? CASUAL_CAPTIONS[index % CASUAL_CAPTIONS.length],
    note:
      meta?.note ??
      'A real treasured memory from Dabbi’s photo collection — preserved forever in his little world.',
    tag: meta?.tag ?? 'moment',
    objectPosition: meta?.objectPosition ?? 'center 38%',
    rotation: ROTATION_CYCLE[index % ROTATION_CYCLE.length],
    tapeColor: TAPE_CYCLE[index % TAPE_CYCLE.length],
    aspect:
      src === '/images/dabbi-30.jpeg' || src === '/images/dabbi-128.jpeg'
        ? 'aspect-[3/4]'
        : index % 3 === 0
          ? 'aspect-[4/4.5]'
          : 'aspect-[4/4.1]',
    dateHint: meta?.label ?? `Memory #${index + 1}`,
    featured: Boolean(meta),
  }
})

export const HERO_PHOTO: DabbiPhoto =
  DABBI_PHOTOS.find((p) => p.src === '/images/dabbi-126.jpeg') ??
  DABBI_PHOTOS.find((p) => p.src === '/images/dabbi-24.jpeg') ??
  DABBI_PHOTOS[0]

export const MEET_PHOTO: DabbiPhoto =
  DABBI_PHOTOS.find((p) => p.src === '/images/dabbi-30.jpeg') ?? DABBI_PHOTOS[1] ?? DABBI_PHOTOS[0]

export const CLOSING_PHOTO: DabbiPhoto =
  DABBI_PHOTOS.find((p) => p.src === '/images/dabbi-01.jpeg') ?? DABBI_PHOTOS[0]

/** All unique real videos from C:\Users\gilld\Music\Dabbi */
export const DABBI_VIDEOS: DabbiVideo[] = DABBI_VIDEO_FILES.map((src, index) => ({
  id: `video-${index + 1}`,
  src,
  caption: `Dabbi clip #${index + 1}`,
  note: 'A real video memory of Dabbi — hit play to watch him move, wag, and bring the room to life.',
  rotation: ROTATION_CYCLE[(index + 1) % ROTATION_CYCLE.length],
  tapeColor: TAPE_CYCLE[(index + 2) % TAPE_CYCLE.length],
}))

export const DABBI_ID_TRAITS = [
  { label: 'Also called', value: 'Dabbu (especially when Papa arrived!)' },
  { label: 'Favourite human', value: 'Japji — always & forever' },
  { label: 'Coat', value: 'White with black spots' },
  { label: 'Signature ears', value: 'Large & unmistakably black' },
  { label: 'Eye patch', value: 'One prominent black patch' },
  { label: 'Eyes', value: 'Warm, gentle brown' },
  { label: 'Size', value: 'Small, mini, pocket-sized heart' },
  { label: 'Top menu', value: 'Chicken, bread, pizza, burgers & paneer' },
  { label: 'Sweet tooth', value: 'Cakes, ladoo, barfi & lots of sweets' },
  { label: 'Hungry tactic', value: 'Stare at Mumma by the kitchen' },
  { label: 'Favourite nap', value: 'Neeni in the sun, legs up in the air' },
  { label: 'Shower verdict', value: 'Hated it → stood quiet → ran to mitti' },
  { label: 'Strictly refused', value: 'Rotis. No exceptions.' },
]

export interface MemoryCardItem {
  id: string
  title: string
  quote: string
  backNote: string
  icon:
    | 'chicken'
    | 'door'
    | 'rug'
    | 'rollover'
    | 'moon'
    | 'heart'
    | 'sun'
    | 'neeni'
    | 'bread'
    | 'water'
    | 'papa'
  tint: 'peach' | 'sage' | 'cream' | 'lavender' | 'blush' | 'ivory'
  tape: 'blush' | 'sage' | 'lavender' | 'peach'
  rotation: number
  tag: string
}

export const DABBI_MEMORIES: MemoryCardItem[] = [
  {
    id: 'chicken-lover',
    title: 'THE CHICKEN KING',
    quote:
      'Chicken was his love language — plus bread, pizza, burgers, paneer, cakes, ladoo & barfi! Roti? Absolutely not.',
    backNote:
      'Such a tiny dog with a truly royal menu. He had a legendary sweet tooth — cakes, ladoo, barfi, basically any sweet in sight — alongside chicken, bread, pizza, burgers and paneer. Plain roti? Politely declined every single time.',
    icon: 'chicken',
    tint: 'peach',
    tape: 'peach',
    rotation: -2.2,
    tag: 'Royal foodie',
  },
  {
    id: 'kitchen-stare',
    title: 'THE KITCHEN STARE',
    quote:
      'Whenever he was really hungry, he wandered near the kitchen and stared right at Mumma. Bonus smiles for bread!',
    backNote:
      'No words needed at all — just a tiny spotted boy stationed by the kitchen doorway, big brown eyes locked gently onto Mumma, patiently reminding everyone that bread or snacks were overdue.',
    icon: 'bread',
    tint: 'ivory',
    tape: 'blush',
    rotation: 2.0,
    tag: 'Quiet persuasion',
  },
  {
    id: 'little-explorer',
    title: 'LITTLE ESCAPE ARTIST',
    quote: 'Always looking for the next adventure outside!',
    backNote:
      'An open door was never just a door to Dabbi — it was an invitation. Tiny paws, curious nose, big ambitions for whatever lay just past the doorway.',
    icon: 'door',
    tint: 'sage',
    tape: 'sage',
    rotation: -1.8,
    tag: 'Explorer mode',
  },
  {
    id: 'famous-rug',
    title: 'HIS FAVOURITE RUG',
    quote: 'His special little throne in the whole house.',
    backNote:
      'In a whole house full of floors and corners, that one rug belonged strictly to Dabbi. Reserved seating, permanently held for the smallest member of the family.',
    icon: 'rug',
    tint: 'cream',
    tape: 'blush',
    rotation: 1.7,
    tag: 'VIP seating',
  },
  {
    id: 'roll-over',
    title: 'THE ROLL-OVER CHAMPION',
    quote: 'One roll and everyone’s attention was instantly his!',
    backNote:
      'Big ears flopping, spots turning upside down — his signature little move that could make the whole room smile in half a second.',
    icon: 'rollover',
    tint: 'lavender',
    tape: 'lavender',
    rotation: -2.1,
    tag: 'Signature move',
  },
  {
    id: 'sunbeams-neeni',
    title: 'SUNBEAMS & NEENI',
    quote:
      'Laying in the warmest patch of sun for the coziest little neeni naps.',
    backNote:
      'Find the warmest sunbeam on the floor, curl up or stretch right out, close those sweet brown eyes, and enjoy a proper afternoon neeni. Pure Dabbi bliss.',
    icon: 'sun',
    tint: 'cream',
    tape: 'peach',
    rotation: 2.2,
    tag: 'Nap connoisseur',
  },
  {
    id: 'legs-in-the-air',
    title: 'LEGS IN THE AIR',
    quote:
      'His signature sleep pose: completely relaxed, belly up, little legs straight up in the air!',
    backNote:
      'When Dabbi felt truly safe and happy, he slept with zero dignity and maximum adorableness — flat on his back, big ears flopped, little paws floating in the sky.',
    icon: 'neeni',
    tint: 'lavender',
    tape: 'lavender',
    rotation: -1.7,
    tag: 'Signature sleep',
  },
  {
    id: 'midnight-doorbell',
    title: 'MIDNIGHT REQUESTS',
    quote:
      '“Ummm… can someone open the door? Dabbi wants to go outside!”',
    backNote:
      'No bell, no knock, just a tiny unmistakable whine from the quiet of her room — Dabbi gently reminding everyone that night-time adventures waited beyond the door.',
    icon: 'moon',
    tint: 'lavender',
    tape: 'sage',
    rotation: 1.9,
    tag: 'Night owl',
  },
  {
    id: 'favourite-human',
    title: 'HIS FAVOURITE HUMAN',
    quote: 'Japji — his favourite person in the whole wide world.',
    backNote:
      'He might have loved sneaking outside to explore, yet his heart always knew exactly who it belonged to. Japji was his home.',
    icon: 'heart',
    tint: 'blush',
    tape: 'blush',
    rotation: -1.5,
    tag: 'No. 1 always',
  },
]

export const DABBI_BONUS_MEMORIES: MemoryCardItem[] = [
  {
    id: 'shower-truce',
    title: 'THE SHOWER TRUCE',
    quote:
      'Hated showers — stood totally quiet once water touched him — then shook it off, ran to grass or mitti & rolled right away in it!',
    backNote:
      'Step 1: protest the shower. Step 2: stand quietly like a tiny soggy gentleman once wet. Step 3: shake water everywhere, run straight to the grass or mitti, and roll away to undo the whole bath in three glorious seconds.',
    icon: 'water',
    tint: 'sage',
    tape: 'lavender',
    rotation: -1.2,
    tag: 'Soggy gentleman',
  },
  {
    id: 'papa-aa-gaye',
    title: 'DABBU, PAPA AA GAYE!',
    quote:
      'Jumped right up, sprinted to Papa, leaped onto him, chased behind him & playfully tang-ed Papa by nipping his feet!',
    backNote:
      'No greeting committee on earth could match Dabbu in full welcome mode — ears flying, paws bouncing, one big leap straight onto Papa, and a cheeky game of chasing his feet all through the house.',
    icon: 'papa',
    tint: 'peach',
    tape: 'peach',
    rotation: 1.2,
    tag: 'Welcome crew',
  },
]

export interface QuizQuestion {
  id: string
  question: string
  options: { id: string; text: string }[]
  correctId: string
  correctFeedback: string
  wrongFeedback: string
}

export const DABBI_QUIZ: QuizQuestion[] = [
  {
    id: 'q-food',
    question: "What was Dabbi's dream menu?",
    options: [
      { id: 'a', text: 'Chicken, pizza, burgers, paneer & lots of sweets!' },
      { id: 'b', text: 'Plain cucumber slices' },
      { id: 'c', text: 'A polite bowl of roti' },
      { id: 'd', text: 'Steamed spinach with nothing on it' },
    ],
    correctId: 'a',
    correctFeedback:
      'Spot on! Chicken, pizza, burgers, paneer, cakes, ladoo and barfi — our little boy had impeccable taste.',
    wrongFeedback:
      'Not quite — Dabbi is twitching one big black ear! He only accepted the good stuff: chicken, pizza, burgers, paneer, cakes, ladoo and barfi.',
  },
  {
    id: 'q-refuse',
    question: 'What food did he refuse?',
    options: [
      { id: 'a', text: 'Anything shaped like pizza or a burger' },
      { id: 'b', text: 'Rotis — hard pass' },
      { id: 'c', text: 'Ladoo, barfi & cakes' },
      { id: 'd', text: 'Paneer given with extra love' },
    ],
    correctId: 'b',
    correctFeedback:
      'Correct! Sweets, paneer, chicken, pizza and burgers were always welcome — rotis were strictly declined.',
    wrongFeedback:
      'Ooh, close guess, though Dabbi only truly boycotted one thing: rotis!',
  },
  {
    id: 'q-rug',
    question: 'Where did he love sitting?',
    options: [
      { id: 'a', text: 'Right on top of the dining table' },
      { id: 'b', text: 'Inside the laundry basket' },
      { id: 'c', text: 'His very own special rug' },
      { id: 'd', text: 'The highest bookshelf in the house' },
    ],
    correctId: 'c',
    correctFeedback:
      'Yes! That famous rug was permanently reserved for our little boy.',
    wrongFeedback:
      'Almost! His true throne was his own special rug — no reservations needed.',
  },
  {
    id: 'q-night',
    question: 'What did he want at night?',
    options: [
      { id: 'a', text: 'To read a bedtime novel together' },
      { id: 'b', text: 'Someone to open the door so he could go outside' },
      { id: 'c', text: 'A quiet early bedtime by 8:30 PM' },
      { id: 'd', text: 'A fresh plate of plain rotis' },
    ],
    correctId: 'b',
    correctFeedback:
      'You know him well! Those little whining sounds always meant: open the door, please.',
    wrongFeedback:
      'Haha, Dabbi had very different bedtime plans — he whined softly until someone opened the door!',
  },
  {
    id: 'q-hungry',
    question: 'What did Dabbi do when he was really hungry?',
    options: [
      { id: 'a', text: 'Wrote a polite email to the chef' },
      { id: 'b', text: 'Came near the kitchen and stared right at Mumma' },
      { id: 'c', text: 'Hid peacefully inside the cupboard' },
      { id: 'd', text: 'Served himself a plain roti' },
    ],
    correctId: 'b',
    correctFeedback:
      'Exactly! One quiet kitchen stare aimed right at Mumma — especially if there was bread waiting.',
    wrongFeedback:
      'Oh, you know better — he walked right near the kitchen and stared gently at Mumma until snacks arrived!',
  },
  {
    id: 'q-sleep',
    question: "What was Dabbi's signature sleep pose?",
    options: [
      { id: 'a', text: 'Sitting straight up like a statue' },
      { id: 'b', text: 'Balancing on one paw' },
      { id: 'c', text: 'Fast asleep in the sun with his legs up in the air!' },
      { id: 'd', text: 'Doing push-ups in his sleep' },
    ],
    correctId: 'c',
    correctFeedback:
      'Yes! Legs straight up in the air during a cozy neeni — the purest sight in the world.',
    wrongFeedback:
      'Haha, almost! Dabbi’s legendary neeni style was completely relaxed with his little legs floating up in the air.',
  },
  {
    id: 'q-shower',
    question: 'How did Dabbi handle shower time?',
    options: [
      { id: 'a', text: 'He begged for extra bubble baths every hour' },
      { id: 'b', text: 'He hated it — yet stood quietly once water was put on him' },
      { id: 'c', text: 'He jumped into the bucket by himself' },
      { id: 'd', text: 'He sang a full opera the whole time' },
    ],
    correctId: 'b',
    correctFeedback:
      'So true! Big protest before the bath, then the quietest little gentleman — right up until he ran outside to the mitti.',
    wrongFeedback:
      'Haha, not quite — Dabbi hated showers, though once she put water on him he suddenly stood completely quiet!',
  },
  {
    id: 'q-after-shower',
    question: 'What did Dabbi do right after his shower ended?',
    options: [
      { id: 'a', text: 'Neatly folded his own towel' },
      { id: 'b', text: 'Shook water off, ran to grass or mitti & rolled right away in it' },
      { id: 'c', text: 'Asked for a blow-dry and a cucumber mask' },
      { id: 'd', text: 'Sat completely still until he turned dry' },
    ],
    correctId: 'b',
    correctFeedback:
      'Classic Dabbi! Shake water everywhere, run straight to the grass or mitti, and roll away to undo the whole bath.',
    wrongFeedback:
      'Not a chance — he shook all the water off, ran straight to the grass or mitti, and rolled right away in it!',
  },
  {
    id: 'q-papa',
    question: 'What happened when someone said “Dabbu, papa aa gaye!”?',
    options: [
      { id: 'a', text: 'He stayed fast asleep on the rug' },
      { id: 'b', text: 'He jumped up, leaped onto Papa, chased him & playfully bit his feet!' },
      { id: 'c', text: 'He politely shook hands and left' },
      { id: 'd', text: 'He went straight for a shower' },
    ],
    correctId: 'b',
    correctFeedback:
      'Instant Dabbu zoomies! Full leap onto Papa, running right behind him, and playfully tang-ing his feet.',
    wrongFeedback:
      'Haha, Dabbu never missed a Papa entrance — he’d jump right up, leap onto Papa, run behind him, and playfully tang him by biting his feet!',
  },
  {
    id: 'q-human',
    question: 'Who was his favourite human?',
    options: [
      { id: 'a', text: 'The neighbour’s bicycle' },
      { id: 'b', text: 'Whoever dropped the most rotis' },
      { id: 'c', text: 'Japji — his favourite person in the world' },
      { id: 'd', text: 'The guy who paints the street signs' },
    ],
    correctId: 'c',
    correctFeedback:
      'Always and without question — Japji was his safe place and his home.',
    wrongFeedback:
      'Trick question, honestly — there was only ever one winner: Japji, his favourite human.',
  },
]

export const DABBI_MOMENTS: { text: string; tag: string; tint: 'blush' | 'sage' | 'lavender' | 'peach' | 'cream' }[] = [
  {
    text: 'Dabbi is currently negotiating for chicken.',
    tag: 'Mealtime',
    tint: 'peach',
  },
  {
    text: 'The rug is reserved. No appointments available.',
    tag: 'House rules',
    tint: 'cream',
  },
  {
    text: 'Roti? No thank you.',
    tag: 'Firm opinion',
    tint: 'blush',
  },
  {
    text: 'Someone please open the door. Dabbi has important adventures.',
    tag: 'Night duty',
    tint: 'lavender',
  },
  {
    text: 'Japji will always have the biggest, safest place in his story.',
    tag: 'Always true',
    tint: 'blush',
  },
  {
    text: 'Big black ears deployed. Sound of chicken detected.',
    tag: 'Alert',
    tint: 'peach',
  },
  {
    text: 'Status update: rolled over, looking unreasonably adorable.',
    tag: 'Signature move',
    tint: 'sage',
  },
  {
    text: 'Bedtime is cancelled. Little whining sounds have begun.',
    tag: 'Midnight doorbell',
    tint: 'lavender',
  },
  {
    text: 'Mini in size, maximum in personality.',
    tag: 'Fun fact',
    tint: 'cream',
  },
  {
    text: 'Front door left slightly ajar — Dabbi has spotted an opportunity.',
    tag: 'Explorer mode',
    tint: 'sage',
  },
  {
    text: 'One prominent black eye patch. Two very sweet brown eyes.',
    tag: 'Portrait note',
    tint: 'cream',
  },
  {
    text: 'Official food critique: five stars for chicken, pizza, paneer & burgers. Zero stars for roti.',
    tag: 'Review',
    tint: 'peach',
  },
  {
    text: 'Did somebody just open a box of ladoo and barfi? Big black ears immediately on alert.',
    tag: 'Sweet tooth',
    tint: 'cream',
  },
  {
    text: 'Dabbi has requested a slice of cake. Actually, make that two.',
    tag: 'Dessert duty',
    tint: 'blush',
  },
  {
    text: 'Pizza night is officially Dabbi night. Same goes for burger night and paneer night.',
    tag: 'VIP menu',
    tint: 'peach',
  },
  {
    text: 'A tiny dog powered almost entirely by love, midnight walks, and a lot of sweets.',
    tag: 'Fun fact',
    tint: 'lavender',
  },
  {
    text: 'Do not disturb: Dabbi has found a warm patch of sun and neeni has officially started.',
    tag: 'Sunbeam club',
    tint: 'cream',
  },
  {
    text: 'Sleep pose status: completely knocked out, all little legs straight up in the air.',
    tag: 'Peak comfort',
    tint: 'lavender',
  },
  {
    text: 'If there is yummy human food on the table, Dabbi believes it should be shared fairly (with him).',
    tag: 'House policy',
    tint: 'peach',
  },
  {
    text: 'Alert from the kitchen doorway: Dabbi is staring at Mumma. Please deliver bread immediately.',
    tag: 'Hungry tactic',
    tint: 'cream',
  },
  {
    text: 'Bread? Yes. Chicken? Yes. Pizza, burger, paneer, cake, ladoo, barfi? YES. Roti? Still no.',
    tag: 'Updated menu',
    tint: 'peach',
  },
  {
    text: 'Sunny afternoon forecast: 100% chance of laying down for a long, happy neeni.',
    tag: 'Weather note',
    tint: 'sage',
  },
  {
    text: 'Before water: absolutely no shower. The second water touches him: standing completely still like a polite little gentleman.',
    tag: 'Bath-time truce',
    tint: 'lavender',
  },
  {
    text: 'Slightly soggy, big black ears drooping — and already plotting his escape to the grass and mitti.',
    tag: 'Shower note',
    tint: 'sage',
  },
  {
    text: 'Bath finished! Time to shake water everywhere, run straight to the grass or mitti, and roll away in it.',
    tag: 'Post-shower ritual',
    tint: 'peach',
  },
  {
    text: 'Magic words detected: “Dabbu, papa aa gaye!” Ears up, paws flying, full leap initiated.',
    tag: 'Welcome mode',
    tint: 'peach',
  },
  {
    text: 'Papa’s feet are officially under tiny playful attack. Dabbu is running right behind him.',
    tag: 'Daily mischief',
    tint: 'cream',
  },
  {
    text: 'Also answers to “Dabbu” — especially if Papa is home, snacks are out, or the door is opening.',
    tag: 'Nickname note',
    tint: 'blush',
  },
  {
    text: 'He may be small, but he claimed the whole house and every heart in it.',
    tag: 'Gentle reminder',
    tint: 'blush',
  },
  {
    text: 'Please knock before sitting near the rug. Actually, just don’t.',
    tag: 'VIP corner',
    tint: 'sage',
  },
  {
    text: 'Curious nose on duty: inspecting every breeze outside the door.',
    tag: 'Field work',
    tint: 'lavender',
  },
  {
    text: 'Of all the places to come back to, her side was always the best one.',
    tag: 'Home',
    tint: 'blush',
  },
]

export const DABBI_LETTER_PARAGRAPHS = [
  'Thank you for loving me with your whole heart — from my big black ears and silly habits to every quiet stare at Mumma by the kitchen when I wanted bread or a bite of yummy human food.',
  'Thank you for spoiling me with chicken, pizza, burgers, paneer, cakes, ladoo, barfi and sweets (while politely accepting that rotis were strictly off the menu), and for laughing every time I rolled over, napped in the sun with my legs up in the air, or leaped onto Papa the moment someone called “Dabbu, papa aa gaye!”.',
  'Even on the nights I stood softly whining at your bedroom door to go outside — or after showers when I stood quietly wet and then ran straight to roll away in the mitti — you were always my gentle, patient home.',
  'You made ordinary days feel like magic just by being beside me. Every memory we share is safe with us, forever loved and never faded.',
]
