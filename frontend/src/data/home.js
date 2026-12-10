export const TICKER = [
  "Made to order",
  "Small batches",
  "Delivery in 10–15 working days",
  "Packaged with care",
  "One of a kind",
];

export const KINDS = [
  {
    name: "Wear",
    line: "bags, hats & charms",
    to: "/shop?category=Wear",
    fallback: "/images/heliant-hero-bag.jpg",
    tone: "rose",
  },
  {
    name: "Home",
    line: "soft things for rooms",
    to: "/shop?category=Home",
    fallback: "/images/crochet-cushion.jpg",
    tone: "sage",
  },
  {
    name: "Baby",
    line: "small stitches",
    to: "/shop?category=Baby",
    fallback: "",
    tone: "sky",
  },
  {
    name: "Custom",
    line: "made around you",
    to: "/custom",
    fallback: "/images/crochet-studio.jpg",
    tone: "butter",
  },
];

// Real customer notes, shown on the home page. Add only messages the customer
// agreed to share. While this list is empty, the section stays hidden in production.
export const REVIEWS = [];

// Development-only stand-ins so the layout can be reviewed before real notes arrive.
export const PREVIEW_REVIEWS = [
  { quote: "The bag is even softer in person. Packed like a little gift.", name: "A.", place: "Lahore" },
  { quote: "Colors were exactly what I asked for. My sister loved it.", name: "S.", place: "Karachi" },
  { quote: "Worth the wait. You can tell every stitch was done by hand.", name: "M.", place: "Islamabad" },
  { quote: "Ordering a second one already, this time in lilac.", name: "H.", place: "Multan" },
];

export const STUDIO_REEL = [
  { image: "/images/crochet-studio.jpg", caption: "on the hook today", href: "" },
  { image: "/images/heliant-hero-bag.jpg", caption: "the floral day bag", href: "" },
  { image: "/images/crochet-bucket-hat.jpg", caption: "petal bucket hat", href: "" },
  { image: "/images/crochet-cushion.jpg", caption: "flower patch cushion", href: "" },
];

export const PROMISES = [
  { title: "Packaged with care", text: "Every order wrapped like a little gift.", tone: "peach" },
  { title: "Small batches", text: "A few pieces at a time, never rushed.", tone: "sage" },
  { title: "Made for you", text: "Your colors, your size, your corner.", tone: "sky" },
  { title: "A message away", text: "Questions? We write back within two days.", tone: "butter" },
];
