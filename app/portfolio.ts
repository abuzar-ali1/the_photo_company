export const instagram = "https://www.instagram.com/thephotocompany.pk/";
export type Shot = {
  image: string;
  name: string;
  alt: string;
  category: "Fashion" | "Portraits" | "Still life" | "Weddings";
  source?: string;
  focus: string;
};

export const photos = {
  veil: {
    name: "The bridal veil", category: "Weddings", image: "veil",
    alt: "A bride in a gold-edged dupatta and orange dress looking back at the camera",
    source: "p/Day-bQqCGqB", focus: "55% 30%",
  },
  family: {
    name: "Between the three of us", category: "Weddings", image: "family",
    alt: "Two women kissing a smiling family member on the cheek at a Mehndi",
    source: "p/Day96LeiPGX", focus: "49% 40%",
  },
  flowers: {
    name: "Flowers at her wrists", category: "Still life", image: "flowers",
    alt: "Close-up of pink and white floral bracelets against orange and gold embroidery",
    source: "p/Day9UUyCNXh", focus: "53% 55%",
  },
  dance: {
    name: "A moment on the dance floor", category: "Weddings", image: "dance",
    alt: "A woman smiling at her friends in the warm light of the Mehndi dance floor",
    source: "p/Day_YoUiJ0H", focus: "46% 40%",
  },
  portrait: {
    name: "The matka", category: "Still life", image: "portrait",
    alt: "An intricately decorated gold and pink clay pot against teal fabric",
    source: "p/Day-bQqCGqB/?img_index=2", focus: "50% 57%",
  },
  lights: {
    name: "Under the chandelier", category: "Weddings", image: "lights",
    alt: "Golden lights behind a bride wearing floral jewellery",
    source: "p/Dat470hiNQK", focus: "53% 40%",
  },
  celebration: {
    name: "Cousins on the dance floor", category: "Weddings", image: "celebration",
    alt: "Wedding guests in black and red embroidered dresses dancing together",
    source: "p/Dat7un9CENS", focus: "49% 40%",
  },
  sofa: {
    name: "Before the music", category: "Weddings", image: "sofa",
    alt: "A seated bride turns towards the camera in front of a gold sofa",
    source: "p/Day-7DRCOIh", focus: "52% 45%",
  },
  saffron: {
    name: "Summer in saffron", category: "Fashion", image: "saffron",
    alt: "A model in a mustard-yellow embroidered kurta with gold earrings",
    source: "reel/Dbhs3tKTsre", focus: "50% 28%",
  },
  indigo: {
    name: "Indigo & rose", category: "Fashion", image: "indigo",
    alt: "A blue floral outfit and deep red dupatta against white lattice screens",
    source: "reel/DbL2FkAt45p", focus: "50% 33%",
  },
  scarlet: {
    name: "A flash of red", category: "Fashion", image: "scarlet",
    alt: "A red dupatta lifts in front of a carved archway",
    source: "reel/DbgnRs9TxC6", focus: "50% 39%",
  },
  rose: {
    name: "Rose petals", category: "Fashion", image: "rose",
    alt: "A fashion portrait with a tray of rose petals and white geometric screens",
    source: "reel/DdqcLL-tC8B", focus: "47% 43%",
  },
  onyx: {
    name: "After light", category: "Portraits", image: "onyx",
    alt: "Black embroidery and a silver choker in a softly lit courtyard",
    source: "reel/DbJ5Bodgert", focus: "53% 42%",
  },
  teal: {
    name: "The lawn edit", category: "Portraits", image: "teal",
    alt: "A teal embroidered lawn outfit and pearl necklace in daylight",
    source: "reel/DbIjm-yNgRQ", focus: "50% 30%",
  },
} satisfies Record<string, Shot>;

// The two art direction studies are kept separate from commissioned work.
const concepts = {
  portrait: {
    image: "male", name: "In profile", category: "Portraits",
    alt: "Monochrome close-up of a model in dark sunglasses and a leather jacket",
    focus: "50% 36%",
  },
  product: {
    image: "product", name: "Chrome & amber", category: "Still life",
    alt: "A glass perfume bottle with a mirrored cap suspended against vermilion",
    focus: "50% 50%",
  },
} satisfies Record<string, Shot>;

const p = photos;
export const collections = [
  { name: "Fashion", shots: [p.saffron, p.scarlet, p.indigo, p.rose] },
  { name: "Portraits", shots: [p.onyx, concepts.portrait, p.teal] },
  { name: "Still life", shots: [concepts.product, p.portrait, p.flowers] },
  { name: "Weddings", shots: [p.veil, p.dance, p.family, p.lights, p.celebration, p.sofa] },
] satisfies { name: Shot["category"]; shots: Shot[] }[];

export const films = {
  Fashion: [p.scarlet, p.onyx, p.indigo],
  Weddings: [
    { name: "Mehndi night", image: "duet", source: "reel/DaifwNgtRzm", focus: "50% 38%" },
    { name: "Walima moves", image: "walima", source: "reel/Dao7XR9Mt0C", focus: "50% 45%" },
  ],
};

export const studioPost = (source: string) =>
  instagram + source + (source.includes("?") ? "" : "/");
export const photoURL = (name: string) =>
  "/photos/" + name + (name === "male" || name === "product" ? ".webp" : ".jpg");
export const number = (value: number) => String(value).padStart(2, "0");
