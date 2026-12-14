export interface Treatment {
  id: string;
  slug: string;
  name: string;
  category: "Massage" | "Body Care" | "Couples";
  duration: string;
  price: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  image: string;
  alt: string;
}

export interface SpaPackage {
  id: string;
  name: string;
  subtitle: string;
  duration: string;
  price: string;
  savingsLabel?: string;
  featured?: boolean;
  includes: string[];
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Treatment Suites" | "Botanicals & Oils" | "Hydrotherapy & Lounge";
  caption: string;
  image: string;
  alt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  treatment: string;
  dateLabel: string;
  quote: string;
  rating: number;
  verified?: boolean;
}

export const SITE_CONFIG = {
  brandName: "Aurelia Wellness & Spa",
  brandShort: "Aurelia",
  tagline: "Sanctuary of Holistic Calm",
  announcementOffer:
    "Weekday Sanctuary Privilege: Enjoy 15% off morning rituals (Mon–Thu, 9 AM – 2 PM)",
  // Editable contact placeholders — replace with your actual business details
  phoneDisplay: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsappNumber: "910000000000", // Country code + number without '+'
  email: "concierge@yourspabrand.com",
  addressLine1: "[Your Spa Street Address, Suite 100]",
  addressLine2: "[Your City, State / PIN Code]",
  landmark: "[Near Landmark / Main Avenue]",
  openingHours: [
    { days: "Monday – Friday", hours: "9:00 AM – 9:00 PM" },
    { days: "Saturday – Sunday", hours: "8:30 AM – 9:30 PM" },
  ],
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
};

export function getWhatsAppBookingUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SPA_IMAGES = {
  hero: "/images/spa-hero.webp",
  about: "/images/spa-suite.webp",
  swedish: "/images/spa-massage.webp",
  deepTissue: "/images/spa-deep-tissue.webp",
  aromatherapy: "/images/spa-aromatherapy.webp",
  hotStone: "/images/spa-hot-stone.webp",
  bodyScrub: "/images/spa-body-scrub.webp",
  coupleSpa: "/images/spa-couple.webp",
  lounge: "/images/spa-lounge.webp",
  promo: "/images/spa-promo.webp",
};

export const TREATMENTS: Treatment[] = [
  {
    id: "swedish-massage",
    slug: "swedish-massage",
    name: "Swedish Massage",
    category: "Massage",
    duration: "60 / 90 min",
    price: "₹3,200",
    shortDesc:
      "Long, flowing rhythmic strokes with warm botanical oil to quiet the nervous system and restore effortless calm.",
    fullDesc:
      "Our signature relaxation therapy uses gentle effleurage, kneading, and soothing palmar pressure to release everyday stress, improve peripheral circulation, and encourage restorative sleep.",
    benefits: [
      "Eases physical & mental fatigue",
      "Boosts circulation & lymphatic flow",
      "Warm sweet-almond & chamomile blend",
    ],
    image: SPA_IMAGES.swedish,
    alt: "Therapist performing serene Swedish relaxation massage in softly lit luxury suite",
  },
  {
    id: "deep-tissue-massage",
    slug: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    category: "Massage",
    duration: "60 / 90 min",
    price: "₹3,800",
    shortDesc:
      "Slow, focused myofascial release targeting chronic muscle knots, posture strain, and deep athletic tension.",
    fullDesc:
      "Designed for stiff shoulders, lower-back tightness, and post-training recovery. Our senior therapists apply measured forearm and thumb pressure along muscle fibers to restore mobility.",
    benefits: [
      "Unlocks stubborn neck & back knots",
      "Improves joint range of motion",
      "Infused arnica & wintergreen relief oil",
    ],
    image: SPA_IMAGES.deepTissue,
    alt: "Deep tissue therapeutic back and shoulder massage in warm spa sanctuary",
  },
  {
    id: "aromatherapy",
    slug: "aromatherapy",
    name: "Aromatherapy",
    category: "Massage",
    duration: "60 / 90 min",
    price: "₹3,500",
    shortDesc:
      "Bespoke essential oil blends—sandalwood, vetiver, neroli, or lavender—paired with gentle lymphatic massage.",
    fullDesc:
      "Begin with a sensory inhalation consultation to select your bespoke pure botanical elixir. Feather-light rhythmic strokes harmonize emotional balance, clarity, and deep sensory serenity.",
    benefits: [
      "100% steam-distilled pure essential oils",
      "Balances mood, clarity & sleep quality",
      "Includes warm aromatic steam towel wrap",
    ],
    image: SPA_IMAGES.aromatherapy,
    alt: "Amber glass essential oil apothecary bottles with eucalyptus and warm candles",
  },
  {
    id: "hot-stone-massage",
    slug: "hot-stone-massage",
    name: "Hot Stone Massage",
    category: "Massage",
    duration: "75 min",
    price: "₹4,200",
    shortDesc:
      "Smooth, hand-selected heated basalt stones glide over tense muscles to melt away deep-seated stiffness.",
    fullDesc:
      "Penetrating radiant warmth from volcanic basalt stones relaxes tight fascia before skilled hand strokes lengthen muscle tissue—leaving you grounded and weightless.",
    benefits: [
      "Deep radiant heat melts muscle guarding",
      "Calms nervous tension within minutes",
      "Chakra stone placement along the spine",
    ],
    image: SPA_IMAGES.hotStone,
    alt: "Smooth heated black basalt spa stones arranged with warm orchid petals and linen",
  },
  {
    id: "body-scrub",
    slug: "body-scrub",
    name: "Body Scrub",
    category: "Body Care",
    duration: "60 min",
    price: "₹3,400",
    shortDesc:
      "Mineral sea-salt, crushed botanicals, and raw shea butter exfoliation for luminous, velvet-soft skin.",
    fullDesc:
      "A gentle full-body polish using finely milled Himalayan pink salt, saffron, and cold-pressed botanical oils, finished with a warm rain shower and hydrating rose-milk emulsion.",
    benefits: [
      "Refines texture & natural skin radiance",
      "Stimulates micro-circulation & detox",
      "Finished with rich botanical body butter",
    ],
    image: SPA_IMAGES.bodyScrub,
    alt: "Artisanal mineral sea salt and botanical body scrub in ceramic bowl with wooden spoon",
  },
  {
    id: "couple-spa",
    slug: "couple-spa",
    name: "Couple Spa",
    category: "Couples",
    duration: "120 min",
    price: "₹8,900",
    shortDesc:
      "Private candlelit double suite featuring a floral foot ritual, synchronized massage, and herbal tea lounge.",
    fullDesc:
      "Share unhurried tranquility together inside our secluded Couple Sanctuary Suite. Includes a warm rose-petal foot soak, synchronized 75-minute signature massage, and private lounge time.",
    benefits: [
      "Dedicated private double suite with bath",
      "Synchronized two-therapist treatment",
      "Complimentary saffron-rose herbal infusion",
    ],
    image: SPA_IMAGES.coupleSpa,
    alt: "Private luxury couple spa suite with two side-by-side massage beds and candlelight",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Master Holistic Therapists",
    desc: "Every practitioner completes 600+ hours of anatomical and Eastern-Western modality training.",
  },
  {
    title: "Pure Cold-Pressed Botanicals",
    desc: "Zero parabens, mineral oils, or synthetic fragrance—only small-batch apothecary blends.",
  },
  {
    title: "Sound-Insulated Private Suites",
    desc: "Heated linen tables, private rain showers, and acoustic stillness in every room.",
  },
  {
    title: "Tailored Pressure & Pace",
    desc: "Each visit starts with a personal sensory consultation so your ritual fits your body that day.",
  },
];

export const SPA_PACKAGES: SpaPackage[] = [
  {
    id: "half-day-escape",
    name: "The Sanctuary Half-Day Escape",
    subtitle: "Complete head-to-toe restoration for solo replenishment",
    duration: "150 Min",
    price: "₹6,800",
    savingsLabel: "Save 15%",
    includes: [
      "Aromatic Floral Foot Welcome Ritual",
      "60-Min Botanical Body Scrub Polish",
      "75-Min Swedish or Aromatherapy Massage",
      "Private Steam Lounge & Herbal Tea Service",
    ],
    image: SPA_IMAGES.lounge,
    alt: "Serene luxury spa relaxation lounge with oak loungers and warm stone walls",
  },
  {
    id: "royal-couple-retreat",
    name: "Royal Couple's Candlelit Retreat",
    subtitle: "An intimate sanctuary experience curated for two",
    duration: "180 Min",
    price: "₹11,500",
    savingsLabel: "Most Requested",
    featured: true,
    includes: [
      "Private Candlelit Couple Suite for Two",
      "90-Min Synchronized Hot Stone or Signature Massage",
      "30-Min Rose-Petal & Milk Soaking Bath",
      "Organic Artisanal Refreshments & Herbal Tea",
    ],
    image: SPA_IMAGES.coupleSpa,
    alt: "Romantic candlelit couple sanctuary suite prepared with rose petals and soft linens",
  },
  {
    id: "deep-renewal-ritual",
    name: "Deep Renewal & Glow Ritual",
    subtitle: "Targeted muscle recovery paired with skin radiance",
    duration: "120 Min",
    price: "₹5,900",
    savingsLabel: "Best Seller",
    includes: [
      "60-Min Deep Tissue Myofascial Massage",
      "30-Min Heated Basalt Back & Neck Stone Focus",
      "30-Min Express Sea-Salt Radiance Polish",
      "Warm Ginger & Tulsi Recovery Elixir",
    ],
    image: SPA_IMAGES.hotStone,
    alt: "Hot stone and deep renewal treatment setup with basalt stones and warm oils",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Thermal Reflection Sanctuary",
    category: "Hydrotherapy & Lounge",
    caption: "Warm travertine stonework and tranquil heated water features.",
    image: SPA_IMAGES.hero,
    alt: "Luxury spa hydrotherapy pool and warm stone sanctuary",
  },
  {
    id: "gal-2",
    title: "Private Treatment Suite",
    category: "Treatment Suites",
    caption: "Heated organic linen beds bathed in soft amber light.",
    image: SPA_IMAGES.about,
    alt: "Private luxury spa treatment suite with warm oak and soft towels",
  },
  {
    id: "gal-3",
    title: "Apothecary Essential Elixirs",
    category: "Botanicals & Oils",
    caption: "Small-batch sandalwood, vetiver, and wild lavender infusions.",
    image: SPA_IMAGES.aromatherapy,
    alt: "Luxury spa essential oil dropper bottles and fresh eucalyptus",
  },
  {
    id: "gal-4",
    title: "Volcanic Basalt Stone Ritual",
    category: "Treatment Suites",
    caption: "Hand-warmed smooth stones for deep muscular release.",
    image: SPA_IMAGES.hotStone,
    alt: "Heated basalt stones for hot stone massage",
  },
  {
    id: "gal-5",
    title: "Mineral Botanical Polish",
    category: "Botanicals & Oils",
    caption: "Finely milled sea salts and cold-pressed botanicals.",
    image: SPA_IMAGES.bodyScrub,
    alt: "Natural sea salt body scrub in handcrafted bowl",
  },
  {
    id: "gal-6",
    title: "Silent Tea & Rest Lounge",
    category: "Hydrotherapy & Lounge",
    caption: "Unhurried post-ritual quietude with warm herbal infusions.",
    image: SPA_IMAGES.lounge,
    alt: "Quiet spa relaxation lounge with linen loungers and tea",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Ananya Verma",
    role: "Architectural Consultant",
    treatment: "Hot Stone Massage",
    dateLabel: "2 weeks ago",
    quote:
      "The moment you step past the stone foyer, the city simply disappears. My therapist checked every pressure point, and the heated basalt ritual melted months of desk tension.",
    rating: 5,
    verified: true,
  },
  {
    id: "test-2",
    name: "Rohan & Meera Kapoor",
    role: "Anniversary Guests",
    treatment: "Couple Spa",
    dateLabel: "1 month ago",
    quote:
      "Impeccably private, unhurried, and deeply restorative. The candlelit couple suite, fresh rose-petal soak, and herbal tea afterward felt worthy of a five-star resort.",
    rating: 5,
    verified: true,
  },
  {
    id: "test-3",
    name: "Dr. Siddharth Nair",
    role: "Orthopedic Surgeon",
    treatment: "Deep Tissue Massage",
    dateLabel: "3 weeks ago",
    quote:
      "Rarely do you find therapists with genuine anatomical precision combined with such calm hospitality. It has become my essential monthly reset.",
    rating: 5,
    verified: true,
  },
  {
    id: "test-4",
    name: "Kavita Deshmukh",
    role: "Creative Director",
    treatment: "Aromatherapy",
    dateLabel: "1 month ago",
    quote:
      "Choosing my warm sandalwood and vetiver blend before the massage set the tone immediately. I walked out feeling lighter and slept deeply for days.",
    rating: 5,
    verified: true,
  },
  {
    id: "test-5",
    name: "Arjun Malhotra",
    role: "Marathon Runner",
    treatment: "Swedish Massage",
    dateLabel: "5 weeks ago",
    quote:
      "Warm linen tables, zero rush, and rhythmic long strokes that eased my legs and lower back without discomfort. Truly serene atmosphere.",
    rating: 5,
    verified: true,
  },
  {
    id: "test-6",
    name: "Neha & Kabir Bedi",
    role: "Weekend Wellness Guests",
    treatment: "Body Scrub",
    dateLabel: "6 weeks ago",
    quote:
      "The Himalayan mineral polish left our skin glowing and soft without harsh abrasives. Pairing it with the silent tea lounge made our whole afternoon.",
    rating: 5,
    verified: true,
  },
];

export const BOOKING_TIME_SLOTS = [
  "09:30 AM",
  "11:00 AM",
  "12:30 PM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
  "07:00 PM",
];
