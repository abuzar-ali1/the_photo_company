import { photos, type Shot } from "./portfolio";

export type Article = {
  slug: string;
  title: string;
  category: string;
  plans: string;
  cover: Shot;
  detail: Shot;
  intro: string;
  sections: [string, string][];
  takeaway: string;
};

export const articles: Article[] = [
  {
    slug: "what-to-wear-for-portraits",
    title: "What to wear for a portrait session",
    category: "Portraits", plans: "/plans",
    cover: photos.onyx, detail: photos.teal,
    intro: "Start with the photograph you want to keep. A jacket that feels right for a work profile might stay in the car for a softer portrait at home.",
    sections: [
      ["Pick the first look from your own wardrobe",
        "Think of the shirt or kurta you reach for when you want to feel like yourself. Start there. Put it on, sit down and lean forward slightly. Check how the collar sits and whether the sleeves ride up. A good first outfit lets you forget about the clothes once we start shooting."],
      ["Give the second look a different job",
        "If your first look is a dark, structured jacket, pack a lighter shirt or a soft knit. We can keep the framing almost identical and still make two very different portraits. A change of neckline or texture often does more for a close portrait than a full outfit change."],
      ["Decide where the eye should go",
        "A silver choker against a black neckline can frame the face beautifully. Add a printed scarf and large earrings, and the three details start competing. Take a quick phone picture in window light. Look at it as a thumbnail. The first thing you notice should be the detail you meant to feature."],
      ["Pack for the last five minutes",
        "Bring a lint roller, a comb and a hanger for the second look. If you wear glasses every day, bring them. We can adjust the angle of the light to keep your eyes visible."],
    ],
    takeaway: "Send two outfit photos with your enquiry and tell the studio where the finished portrait will appear.",
  },
  {
    slug: "fashion-lookbook-shot-list",
    title: "A practical shot list for a fashion lookbook",
    category: "Fashion", plans: "/plans/fashion",
    cover: photos.indigo, detail: photos.saffron,
    intro: "A customer scrolling through a collection wants to see the cut, the finish and the way the fabric falls. A small repeatable shot list keeps those details consistent from one look to the next.",
    sections: [
      ["Set a reference on the first look",
        "Choose an outfit that represents the collection. Make one full-length photograph, check the space around the shoes and head, then mark the standing position. Keep that frame nearby while you shoot the next pieces. The resulting images will sit together naturally on a shop page."],
      ["Give each garment a sequence",
        "Photograph the front, a three-quarter angle and the back. Add one movement frame if the shape changes when the model walks. For a long kameez, for example, a sideways step can show the slit, lining and trouser length in one frame."],
      ["Flag the detail that sells the piece",
        "Write one line beside each item code before the shoot. It might be the finish on a cuff, the weave of a dupatta or the fastening at the back. Use that note for the close-up while the model is still wearing the look."],
      ["Check the collection before packing up",
        "Scan the thumbnails in outfit order. A missing back view is easy to catch when every row has the same rhythm. Set aside two favourite looks for wider campaign photographs once the catalogue frames are complete."],
    ],
    takeaway: "Bring a list with the item code, styling reference and one must-have detail for every outfit.",
  },
  {
    slug: "planning-a-product-shoot",
    title: "How to brief a product photographer",
    category: "Products", plans: "/plans/products",
    cover: photos.portrait, detail: photos.flowers,
    intro: "A useful product brief can fit on one page. Start with the places the images will be used, then work backwards to the frames you need.",
    sections: [
      ["Show the space the picture has to fill",
        "Send a screenshot of your shop page, packaging layout or launch post. If the designer needs room for a headline on the left, we can place the product on the right while shooting. A centred catalogue picture may need a completely different setup."],
      ["Count variations as well as products",
        "Five products in three colours can mean fifteen separate items on set. Write down which variations need every angle and which only need a matching front view. This one decision makes the scope of the quote much clearer."],
      ["Tell us what is difficult to see",
        "A shallow engraving, a translucent edge or the weave of a handmade piece may disappear in flat light. Circle the detail on a phone photo. We can plan a separate close-up with the light coming across the surface."],
      ["Prepare the actual samples",
        "Check for fingerprints, scratches and crooked labels. Pack each item with its code, plus spare packaging where possible. If the product opens or pours, bring a second sample so we can make a clean frame before filming it in use."],
    ],
    takeaway: "Include the number of products, colours, required views and final image sizes in your brief.",
  },
  {
    slug: "planning-photos-and-film-together",
    title: "Getting stills and film from one shoot",
    category: "Films", plans: "/plans/films",
    cover: photos.scarlet, detail: photos.rose,
    intro: "A turning head, a moving shadow or a scarf lifting into the air can connect a photograph to a short film. The trick is to plan both versions before the first take.",
    sections: [
      ["Choose one action worth repeating",
        "For a clothing campaign, ask the model to walk into the light, turn once and come to rest. The photographer can use the turn for a still. The filmmaker needs the approach, the turn and a few seconds afterwards to give the editor options."],
      ["Plan the frame for each screen",
        "A wide website banner leaves room around the subject. A vertical reel may need a tighter composition and clean space near the edges for captions. Mark which shots belong in both formats so the team can change position while the scene is ready."],
      ["Keep track of small changes",
        "Take a phone picture of the styling before moving from stills to motion. The side a scarf falls on, the position of a sleeve or the hand holding the product can change between takes. Matching these details makes it easier to cut between the two."],
      ["Reserve a few quiet seconds",
        "Once the main action is done, hold the camera on the detail that matters. A still hand on a sleeve or the last movement of fabric can make a clean ending for a reel and leave room for a logo."],
    ],
    takeaway: "List the main film, shorter cuts, still images and screen formats separately when requesting a quote.",
  },
  {
    slug: "wedding-portraits-without-the-rush",
    title: "Making time for wedding portraits",
    category: "Weddings", plans: "/plans/events",
    cover: photos.family, detail: photos.lights,
    intro: "The most useful thing on a wedding timeline is often a small pocket of space. A few unhurried minutes can make a family portrait feel like a real gathering.",
    sections: [
      ["Start with the people",
        "Write the names of the people you most want in a photograph together. Ask one person from each side of the family to help find them. A guest who knows everyone can gather the next group while the current one is being photographed."],
      ["Choose a meeting point",
        "Look for a spot close to the celebration with enough space for a group to gather. A quieter corner by a window or a sheltered part of the courtyard can work beautifully. Tell your family where to meet before the event begins."],
      ["Make the first group the largest",
        "When everyone is together, take the wider family portrait first. Let older relatives and young children return to their seats, then work down to smaller combinations. Leave a moment between photographs for the conversations and laughter that follow."],
      ["Leave space for the two of you",
        "Choose one short break away from the busiest part of the evening. A walk between the entrance and the main hall can be enough. If the schedule changes, tell your photographer which moments matter most so the plan can move with you."],
    ],
    takeaway: "Send event dates, venues, key timings and your family group list with the names of two helpers.",
  },
];

export const articleURL = (post: Article) => "/blog/" + post.slug;
export const readingTime = (post: Article) => Math.ceil(
  [post.intro, ...post.sections.flat(), post.takeaway].join(" ").split(/\s+/).length / 200
) + " min read";