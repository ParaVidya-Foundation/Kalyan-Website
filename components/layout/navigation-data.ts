import {
  BookOpen,
  CalendarDays,
  Calculator,
  Cloud,
  Compass,
  FileText,
  Gem,
  GraduationCap,
  Hand,
  Heart,
  Image,
  Languages,
  Library,
  Newspaper,
  Orbit,
  ScrollText,
  ScanFace,
  Sparkles,
  ShoppingBag,
  Stars,
  Telescope,
  Waypoints,
  CalendarRange,
  FileDown,
  Flower2,
  Grid3x3,
  Hash,
  History,
  Route,
  SprayCan,
  Sun,
  createLucideIcon,
  type LucideIcon,
} from "lucide-react";

// Two signs Lucide doesn't have, drawn on its 24px grid.
const YinYang = createLucideIcon("yin-yang", [
  ["circle", { cx: "12", cy: "12", r: "9", key: "ring" }],
  ["path", { d: "M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9", key: "wave" }],
  ["path", { d: "M12 7.5h.01", key: "top" }],
  ["path", { d: "M12 16.5h.01", key: "bottom" }],
]);
const KundaliChart = createLucideIcon("kundali-chart", [
  ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "1.5", key: "frame" }],
  ["path", { d: "m3.5 3.5 17 17", key: "down" }],
  ["path", { d: "m20.5 3.5-17 17", key: "up" }],
  ["path", { d: "m12 3 9 9-9 9-9-9z", key: "diamond" }],
]);

export type NavigationLink = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  image?: string;
  category?: string;
};

export type NavigationGroup = {
  id: string;
  label: string;
  eyebrow: string;
  description: string;
  links: NavigationLink[];
};

export const navigationGroups: NavigationGroup[] = [
  {
    id: "research",
    label: "Research",
    eyebrow: "Knowledge & perspectives",
    description: "Explore thoughtful writing, research, and ideas from the KALYAN community.",
    links: [
      { href: "/research/research-papers", label: "Research Papers", description: "Studies and long-form astrology research.", icon: BookOpen },
      { href: "/research/blogs", label: "Astrology Blogs", description: "Guides and perspectives on Vedic astrology.", icon: Newspaper },
      { href: "/research/aiblogs", label: "AI Blogs", description: "Articles exploring astrology and AI.", icon: Sparkles },
    ],
  },
  {
    id: "services",
    label: "Services",
    eyebrow: "Personal guidance",
    description: "Find a KALYAN service for your questions, practice, and everyday rituals.",
    links: [
      { href: "/services/match-making", label: "Match Making", description: "Explore compatibility through astrology.", icon: Heart, category: "KALYAN services" },
      { href: "/services/perfume", label: "Perfume", description: "Discover astrology-inspired fragrances.", icon: SprayCan, category: "KALYAN services" },
      { href: "/services/poster", label: "Poster", description: "Browse personalized astrology posters.", icon: Image, category: "KALYAN services" },
      { href: "/services/gems", label: "Gems", description: "Explore gemstones and their traditions.", icon: Gem, category: "KALYAN services" },
      { href: "/services/accessories", label: "Accessories", description: "Shop astrology and pooja essentials.", icon: ShoppingBag, category: "KALYAN services" },
      { href: "/services/reports", label: "Reports", description: "Browse detailed astrology reports.", icon: FileText, category: "KALYAN services" },
      { href: "/services/rectification", label: "Rectification", description: "Learn about birth-time rectification.", icon: History, category: "KALYAN services" },
      { href: "/services/cloud", label: "Cloud", description: "Access your astrology tools and records.", icon: Cloud, category: "KALYAN services" },
      { href: "/services/panchang", label: "Panchang", description: "Check tithi, nakshatra, and daily timings.", icon: CalendarDays, category: "KALYAN services" },
      { href: "/services/multilingual", label: "Multilingual Support", description: "Our vision for astrology learning across languages.", icon: Languages, category: "Access & Learning" },
      { href: "/services/parashari-jyotish", label: "Parashari Jyotish", description: "Explore grahas, houses, dashas, and yogas.", icon: Orbit, category: "Astrology Systems" },
      { href: "/services/jaimini-astrology", label: "Jaimini Astrology", description: "Learn about chara karakas and rashi dashas.", icon: Waypoints, category: "Astrology Systems" },
      { href: "/services/kp-astrology", label: "KP Astrology", description: "Explore cusps, nakshatras, and sub-lords.", icon: Telescope, category: "Astrology Systems" },
      { href: "/services/nadi-astrology", label: "Nadi Astrology", description: "Discover the context of Nadi traditions.", icon: ScrollText, category: "Astrology Systems" },
      { href: "/services/tajika-astrology", label: "Tajika Astrology", description: "Learn about annual charts and Tajika methods.", icon: CalendarRange, category: "Astrology Systems" },
      { href: "/services/lal-kitab", label: "Lal Kitab", description: "Study its distinct planetary and house language.", icon: BookOpen, category: "Astrology Systems" },
      { href: "/services/western-astrology", label: "Western Astrology", description: "Explore signs, aspects, houses, and chart reading.", icon: Sun, category: "Astrology Systems" },
      { href: "/services/vedic-astrology", label: "Vedic Astrology", description: "A guide to Jyotish foundations and schools.", icon: Flower2, category: "Astrology Systems" },
      { href: "/services/chinese-astrology", label: "Chinese Astrology", description: "Discover zodiac animals and elemental cycles.", icon: YinYang, category: "Astrology Systems" },
      { href: "/services/pdf-reports", label: "PDF Reports", description: "Learn about organized, shareable chart reports.", icon: FileDown, category: "Tools & Analysis" },
      { href: "/services/transit-analysis", label: "Transit Analysis", description: "Understand planetary movement in chart context.", icon: Route, category: "Tools & Analysis" },
      { href: "/services/divisional-charts", label: "Divisional Charts", description: "An introduction to varga charts in Jyotish.", icon: KundaliChart, category: "Tools & Analysis" },
      { href: "/services/numerology", label: "Numerology", description: "Explore number symbolism and traditions.", icon: Hash, category: "Tools & Analysis" },
      { href: "/services/palmistry", label: "Palmistry", description: "Learn traditional hand and line terminology.", icon: Hand, category: "Tools & Analysis" },
      { href: "/services/vastu-shastra", label: "Vastu Shastra", description: "Explore traditional ideas about space and design.", icon: Compass, category: "Tools & Analysis" },
      { href: "/services/lo-shu-grid", label: "Lo Shu Grid", description: "Discover the three-by-three symbolic square.", icon: Grid3x3, category: "Tools & Analysis" },
    ],
  },
  {
    id: "ai-features",
    label: "AI Features",
    eyebrow: "Explore with KALYAN AI",
    description: "Try guided tools for exploring different traditions and perspectives.",
    links: [
      { href: "/AIFeature/Vastu", label: "Vastu AI", description: "Explore Vastu ideas for your space.", icon: Compass, image: "/vastu.webp" },
      { href: "/AIFeature/Face", label: "Face Reading", description: "Explore traditional face-reading insights.", icon: ScanFace, image: "/AI/Face/hero.webp" },
      { href: "/AIFeature/LifePrediction", label: "Life Prediction", description: "Reflect on an astrology-based life outlook.", icon: Stars, image: "/Life.webp" },
      { href: "/AIFeature/Numerology", label: "Numerology", description: "Explore the meaning of numbers.", icon: Calculator, image: "/numerology.webp" },
      { href: "/AIFeature/Palmistry", label: "Palmistry", description: "Explore traditional palmistry insights.", icon: Hand, image: "/palmistry.webp" },
      { href: "/AIFeature/AuraCheck", label: "Aura Check", description: "Explore an AI-guided aura reading.", icon: Sparkles, image: "/aura.webp" },
    ],
  },
  {
    id: "education",
    label: "Education",
    eyebrow: "Learn at your pace",
    description: "Build your understanding with learning resources and assessments.",
    links: [
      { href: "/education/certification", label: "Certification", description: "Explore structured astrology learning.", icon: GraduationCap },
      { href: "/education/test", label: "Knowledge Tests", description: "Check your understanding with quizzes.", icon: Calculator },
      { href: "/education/Books", label: "Books & Resources", description: "Browse books and learning materials.", icon: Library },
      { href: "/education/library", label: "Knowledge Library", description: "Explore astrology books, classical texts, research materials and references.", icon: Library },
    ],
  },
];
