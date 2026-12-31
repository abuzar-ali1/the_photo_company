import { photos, type Shot } from "./portfolio";
import testimonials from "./testimonials.json";

type Story = { text: string; byline: string; shot: Shot };

// A filled quote replaces the samples. Leave the name empty for anonymous feedback.
const approved: Story[] = testimonials
  .filter(entry => entry.quote.trim())
  .map(({ quote, name, service, photo }) => ({
    text: quote.trim(),
    byline: [name.trim(), service.trim()].filter(Boolean).join(" · ") || "Studio client",
    shot: Object.hasOwn(photos, photo) ? photos[photo as keyof typeof photos] : photos.onyx,
  }));

const samples: Story[] = process.env.NODE_ENV === "development" ? [
  {
    text: "We wanted people to see how the fabric moved. The shot of the scarf catching the light became the opening frame of our campaign.",
    byline: "Fashion campaign", shot: photos.scarlet,
  },
  {
    text: "I never know what to do with my hands. Abdul gave me one small direction at a time, and by the third shot I’d forgotten about the camera.",
    byline: "Portrait session", shot: photos.teal,
  },
  {
    text: "The photograph we framed was taken between the family portraits. My sisters had just made me laugh, and there we all were.",
    byline: "Family celebration", shot: photos.family,
  },
] : [];

// In production, show observations about the work until approved reviews are available.
const studioNotes: Story[] = [
  {
    text: "A flash of red against the stone arches. The dupatta sweeps across the frame, showing the fabric in motion.",
    byline: "Fashion", shot: photos.scarlet,
  },
  {
    text: "In a softly lit courtyard, the silver choker picks up the light against layers of black embroidery.",
    byline: "Portraits", shot: photos.onyx,
  },
  {
    text: "Three faces, one expression. A moment between family members at a Mehndi, framed tightly around the laughter.",
    byline: "Weddings", shot: photos.family,
  },
];

export const isSample = !approved.length && !!samples.length;
export const hasReviews = !!approved.length || isSample;
export const stories = approved.length ? approved : isSample ? samples : studioNotes;