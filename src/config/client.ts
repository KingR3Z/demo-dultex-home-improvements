export const client = {
  // Business Details
  name: "Dultex Home Improvements",
  tagline: "Landscaping | Property Maintenance | Fencing | Paving",
  description: "Professional home improvements services in Exeter, Devon.",
  category: "Home Improvements",
  yearEstablished: "2018",

  // Contact
  phone: "0800 696 5401",
  email: "info@dultexhomeimprovements.co.uk",
  website: "",

  // Location
  address: "Exeter",
  city: "Exeter",
  county: "Devon",
  postcode: "",
  basedIn: "Exeter, Devon",

  // People
  founderName: "Charles",
  founderSurname: "Doherty",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "9",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Property Maintenance", description: "Reliable property maintenance, repairs and improvements.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio & Fencing" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder (extract real reviews via Chrome MCP separately)
  reviews: [
    { name: "Luca Martin", rating: 5, text: "The driveway looks absolutely stunning! The paving was laid perfectly, and the finish is smooth and even. The workers were polite, worked efficiently, and cleaned up thoroughly after finishing. It has completely changed the appearance of my home.", date: "October 2025" },
    { name: "Jesus Pavez Molina", rating: 5, text: "Absolutely delighted with the driveway installation. The whole process was smooth, communication was clear, and the end result looks amazing. The paving is neat, durable, and really boosts the overall look of the property.", date: "October 2025" },
    { name: "Victoria Montecinos", rating: 5, text: "From the initial consultation to the completed driveway, the service was exceptional. The paving work is flawless and adds great curb appeal to my home. The team was tidy, respectful, and kept me updated throughout the project.", date: "October 2025" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Dultex Home Improvements | Home Improvements in Exeter",
    description: "Professional home improvements in Exeter, Devon. 5-star rated with 9 Google reviews. Call for a free quote.",
  },
};
