import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Modern Shopping.\nCurated For You.",
    description:
      "Everything from home essentials and electronics to beauty, fashion and family favorites in one trusted destination.",
    ctaText: "Explore Store",
    ctaLink: "/shop",
    secondaryCtaText: "View Deals",
    secondaryCtaLink: "/shop?sale=true",
  },
];

export const heroBadge = "New Season Collection";

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free Shipping",
    description: "Free shipping on orders over $50. Most orders arrive in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment details are protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "star",
    title: "Curated Quality",
    description: "Every product is carefully selected for design, performance, and lasting value.",
  },
  {
    id: "4",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
];

export const featuredCollections = [
  {
    id: "1",
    title: "Home Essentials",
    subtitle: "Refined pieces for bright, lived-in spaces",
    href: "/categories/home-kitchen",
    image: "/categories/home-kitchen.jpg",
  },
  {
    id: "2",
    title: "Smart Living",
    subtitle: "Connected tech that feels effortless",
    href: "/categories/electronics",
    image: "/categories/electronics.jpg",
  },
  {
    id: "3",
    title: "Everyday Favorites",
    subtitle: "Beauty, fashion, and lifestyle staples",
    href: "/categories/beauty",
    image: "/categories/beauty.jpg",
  },
];

export const editorialBanner = {
  title: "A brighter way to shop.",
  description:
    "Clean design. Curated finds. Explore collections shaped around how you actually live — not the latest trend cycle.",
  ctaText: "View Collections",
  ctaLink: "/categories",
  image: "/banners/featured.jpg",
};

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "wireless-earbuds",
  "electric-kettle",
  "air-fryer",
  "dog-bed",
  "bath-towel-set",
  "sunglasses-classic",
] as const;

export const homepageTrendingSlugs = [
  "wireless-earbuds",
  "bluetooth-speaker",
  "air-fryer",
  "kids-learning-tablet",
  "yoga-mat",
  "gaming-headset",
  "vitamin-c-serum-set",
  "standing-desk-lamp",
] as const;

export const homepageBestsellerSlugs = [
  "wireless-earbuds",
  "bluetooth-speaker",
  "bath-towel-set",
  "yoga-mat",
  "kids-learning-tablet",
  "coffee-grinder",
  "dog-bed",
  "electric-kettle",
] as const;

export const homepageFeaturedSlugs = [
  "wireless-earbuds",
  "electric-kettle",
  "bath-towel-set",
  "kids-learning-tablet",
  "standing-desk-lamp",
  "air-fryer",
  "yoga-mat",
  "dog-bed",
  "coffee-grinder",
  "bluetooth-speaker",
] as const;

export const homepageNewArrivalSlugs = [
  "stem-robot-kit",
  "vitamin-c-serum-set",
  "baby-monitor",
  "foam-roller",
  "rgb-gaming-keyboard",
  "controller-charging-dock",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Everything You Need.\nOne Beautiful Shopping Experience.",
  description: "",
  buttonText: "Start Shopping",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const featuredCollection = {
  title: "Featured Products",
  description:
    "Hand-selected pieces across electronics, home, beauty, and more — curated for modern living.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "electronics",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Kitchen", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Sports", slug: "sports-outdoors" },
];

export const newsletter = {
  title: "Never Miss A Great Deal.",
  description:
    "Join our newsletter for exclusive launches, seasonal promotions and member-only discounts.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const aboutSection = {
  title: "Shopping That Fits Your Lifestyle.",
  description:
    "CJOY STORE LLC brings together the essentials that make everyday life feel smoother — home comforts, smart gadgets, beauty favorites, and family finds. Browse with clarity, shop with confidence, and discover products designed around how you actually live.",
  checklist: [
    "Editorially curated across every category",
    "Quality-first selection for everyday living",
    "Bright, effortless shopping experience",
    "Trusted finds for every room and routine",
  ],
  buttonText: "Browse Collection",
  buttonLink: "/categories",
  image: "/banners/about.jpg",
};

export const homepageCategorySlugs = [
  "electronics",
  "home-kitchen",
  "bathroom",
  "beauty",
  "fashion-accessories",
  "gaming",
  "sports-outdoors",
  "office-supplies",
  "baby-products",
  "pet-supplies",
  "health-wellness",
  "toys-games",
] as const;
