import { collections, photos, type Shot } from "./portfolio";

export const subjects = {
  Fashion: {
    title: "Fashion", service: "Fashion campaign", image: photos.scarlet,
    stills: ["A full-length look from the front and side", "A close-up of stitching, jewellery or texture"],
    motion: ["A walk towards the camera with a turn", "A match cut between two different looks"],
    prep: "Steam each outfit and put the looks in order. Keep a photo of the styling with each hanger.",
  },
  Portraits: {
    title: "Portraits", service: "Portrait", image: photos.teal,
    stills: ["A close headshot with a direct gaze", "A wider seated portrait with relaxed hands"],
    motion: ["A slow turn from profile into the light", "A short sequence doing something that feels familiar"],
    prep: "Bring two outfits in different tones. Try each one sitting down as well as standing up.",
  },
  "Still life": {
    title: "Products", service: "Product", image: collections[2].shots[0],
    stills: ["A clean front view with the label visible", "A three-quarter view showing shape and finish"],
    motion: ["A slow reveal of the packaging", "A close-up showing how the product is used"],
    prep: "Pack a spotless sample and a spare. Check labels and list any details that must appear in the final frame.",
  },
  Weddings: {
    title: "Weddings", service: "Wedding", image: photos.veil,
    stills: ["A portrait together before the guests arrive", "Family groups with the people closest to you"],
    motion: ["A wide shot of the entrance and the family’s reactions", "A quiet exchange between the two of you"],
    prep: "List the family groups and name one person to gather them. Allow a little extra time between events.",
  },
} as const;

export const looks = {
  Natural: {
    description: "Soft light and candid moments",
    direction: "Work in open shade or by a large window. Keep the background simple and the colours true to life.",
    detail: "A relaxed moment in soft, natural light",
    product: "A lifestyle setup in window light",
    image: photos.indigo,
  },
  Editorial: {
    description: "Clean lines and precise styling",
    direction: "Choose a single colour palette and a backdrop with strong lines. Leave space for a headline or caption.",
    detail: "A composed frame against a bold architectural line",
    product: "A graphic overhead arrangement with space for copy",
    image: photos.onyx,
  },
  Cinematic: {
    description: "Rich shadows and movement",
    direction: "Use light from one side and a darker background. Pair one wide scene with a tight detail to tell the story.",
    detail: "A backlit silhouette against the surroundings",
    product: "A rim-lit detail that outlines the product",
    image: photos.scarlet,
  },
} as const;

export const formats = ["Photography", "Film", "Both"] as const;
export type Coverage = (typeof formats)[number];
export type Subject = keyof typeof subjects;
export type Look = keyof typeof looks;
export type Plan = { subject: Subject; look: Look; coverage: Coverage; reference?: Shot };

export const coverageLabel = (format: Coverage) => format === "Both" ? "Photography and film" : format;

export function buildPlan(plan: Plan) {
  const subject = subjects[plan.subject];
  const look = looks[plan.look];
  const ideas = [
    ...(plan.coverage !== "Film" ? subject.stills : []),
    ...(plan.coverage !== "Photography" ? subject.motion : []),
    plan.subject === "Still life" ? look.product : look.detail,
  ];

  return {
    title: subject.title,
    service: subject.service,
    direction: look.direction,
    ideas,
    prep: subject.prep,
    summary: [subject.title, plan.look, coverageLabel(plan.coverage)].join(" · "),
  };
}
