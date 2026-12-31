import { photos, collections, type Shot } from "./portfolio";
import type { Coverage } from "./plans";

export type Session = {
  name: string;
  shoot: string;
  coverage: Coverage;
  image: Shot;
  notes: [string, string, string];
};

export type Category = { slug: string; name: string; sessions: Session[] };

// These are suggested briefs. Scope, delivery and price are agreed with the client.
export const categories: Category[] = [
  {
    slug: "portraits", name: "Portraits",
    sessions: [
      { name: "The headshot", shoot: "Portrait", coverage: "Photography", image: photos.onyx,
        notes: ["One look and a simple backdrop", "Close and half-length portraits", "Crops for profiles and press"] },
      { name: "Personal portrait", shoot: "Portrait", coverage: "Photography", image: photos.teal,
        notes: ["Two looks in one location", "Guided poses and candid frames", "A selection for print and social"] },
      { name: "Portrait in motion", shoot: "Portrait", coverage: "Both", image: collections[1].shots[1],
        notes: ["Directed and candid portraits", "A sequence in your own setting", "A short introduction film"] },
    ],
  },
  {
    slug: "fashion", name: "Fashion",
    sessions: [
      { name: "Lookbook", shoot: "Lookbook", coverage: "Photography", image: photos.indigo,
        notes: ["One consistent lighting setup", "Front, side and back views", "Fabric and stitching close-ups"] },
      { name: "Editorial campaign", shoot: "Fashion campaign", coverage: "Photography", image: photos.saffron,
        notes: ["A visual direction for the collection", "Styled portraits on location", "Wide hero shots and vertical crops"] },
      { name: "Collection launch", shoot: "Fashion campaign", coverage: "Both", image: photos.scarlet,
        notes: ["Key looks and garment details", "Movement sequences for film", "Campaign photos and a launch reel"] },
    ],
  },
  {
    slug: "products", name: "Products",
    sessions: [
      { name: "Catalogue", shoot: "Product", coverage: "Photography", image: collections[2].shots[0],
        notes: ["A clean, consistent background", "Front and angled product views", "A matching set for your online shop"] },
      { name: "Styled still life", shoot: "Product", coverage: "Photography", image: photos.portrait,
        notes: ["A palette and prop direction", "A hero composition for the product", "Close-ups of texture and finish"] },
      { name: "Product in use", shoot: "Product", coverage: "Both", image: photos.flowers,
        notes: ["Lifestyle photographs in context", "A close-up product demonstration", "A vertical edit for social channels"] },
    ],
  },
  {
    slug: "films", name: "Films",
    sessions: [
      { name: "Social reel", shoot: "Brand film", coverage: "Film", image: photos.rose,
        notes: ["One idea and a short shot list", "Portrait framing for mobile", "A tightly edited vertical reel"] },
      { name: "Brand story", shoot: "Brand film", coverage: "Film", image: photos.onyx,
        notes: ["A story outline and interview prompts", "Scenes of your team or product", "A main film for your website"] },
      { name: "Campaign series", shoot: "Brand film", coverage: "Both", image: photos.indigo,
        notes: ["A shared concept for film and stills", "A hero film with shorter edits", "Cover images and campaign stills"] },
    ],
  },
  {
    slug: "events", name: "Events & weddings",
    sessions: [
      { name: "Family gathering", shoot: "Family celebration", coverage: "Photography", image: photos.family,
        notes: ["One celebration at one venue", "Family portraits and candid moments", "A selection of detail photographs"] },
      { name: "Wedding story", shoot: "Wedding", coverage: "Both", image: photos.veil,
        notes: ["A timeline for your chosen events", "Couple, family and guest portraits", "An edited gallery and highlight film"] },
      { name: "Corporate event", shoot: "Corporate event", coverage: "Both", image: photos.celebration,
        notes: ["Venue, branding and speaker coverage", "Team and guest interactions", "Event photographs and a recap film"] },
    ],
  },
];

export const categoryURL = (slug: string) => slug === "portraits" ? "/plans" : "/plans/" + slug;