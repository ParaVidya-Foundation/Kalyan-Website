export type ServicePageEntry = {
  slug: string;
  name: string;
  category: "Astrology Systems" | "Tools & Analysis" | "Accessibility";
  summary: string;
  introduction: string;
  overview: string;
  concepts: string[];
  explore: string[];
  image: string;
  imageAlt: string;
  related: string[];
};

export const servicePageCatalog: ServicePageEntry[] = [
  {
    slug: "parashari-jyotish", name: "Parashari Jyotish", category: "Astrology Systems",
    summary: "Explore grahas, houses, dashas, and yogas in the classical Jyotish tradition.",
    introduction: "A clear introduction to the classical framework that connects a birth chart with the changing chapters of life.",
    overview: "Parashari Jyotish is a widely studied school of Indian astrology associated with the Brihat Parashara Hora Shastra. It brings planetary placements, house meanings, timing systems, and combinations into one interpretive framework.",
    concepts: ["Grahas and their roles", "The twelve bhavas", "Vimshottari dasha periods"],
    explore: ["How chart factors are read together", "The purpose of planetary periods", "Traditional yogas and their context"],
    image: "/books/Vedic-Astrology-Fundamentals-of-Jyotish.webp", imageAlt: "Vedic Astrology Fundamentals book", related: ["jaimini-astrology", "divisional-charts", "transit-analysis"],
  },
  {
    slug: "jaimini-astrology", name: "Jaimini Astrology", category: "Astrology Systems",
    summary: "Learn about chara karakas, rashi dashas, and Jaimini’s distinctive approach.",
    introduction: "Discover a complementary Jyotish tradition that uses sign-based methods and its own set of interpretive tools.",
    overview: "Jaimini astrology is a classical Indian system known for chara karakas, rashi dashas, and sign aspects. Its methods offer a distinct way to organize questions about life themes and timing.",
    concepts: ["Chara karakas", "Rashi drishti", "Chara dasha"],
    explore: ["How Jaimini indicators differ", "Sign-based timing concepts", "Ways the system complements Parashari study"],
    image: "/books/Vedic-Astrology-Textbook-Narsimha-Rao.webp", imageAlt: "Vedic astrology textbook", related: ["parashari-jyotish", "divisional-charts", "nadi-astrology"],
  },
  {
    slug: "kp-astrology", name: "KP Astrology", category: "Astrology Systems",
    summary: "An introduction to cusps, nakshatras, sub-lords, and event-oriented analysis.",
    introduction: "Explore the structured vocabulary of Krishnamurti Paddhati and the questions it is designed to examine.",
    overview: "KP Astrology is a modern Indian system that emphasizes house cusps, nakshatra lords, and sub-lords. Practitioners use a defined significator framework when considering focused questions.",
    concepts: ["Cusp sub-lords", "House significators", "Nakshatra-based interpretation"],
    explore: ["The role of cuspal sub-lords", "How houses become significators", "The system’s approach to specific questions"],
    image: "/Certification/Kp-Astrology-Basic-advance.webp", imageAlt: "KP Astrology learning material", related: ["parashari-jyotish", "transit-analysis", "pdf-reports"],
  },
  {
    slug: "nadi-astrology", name: "Nadi Astrology", category: "Astrology Systems",
    summary: "Understand Nadi traditions, their historical context, and responsible study.",
    introduction: "A grounded guide to the diverse Nadi traditions and the care needed when approaching their claims.",
    overview: "Nadi astrology refers to several South Indian traditions connected with palm-leaf manuscripts and lineage-based interpretation. Traditions vary, and historical or predictive claims should be considered thoughtfully rather than treated as guarantees.",
    concepts: ["Palm-leaf manuscript traditions", "Lineage and interpretation", "Historical context and variation"],
    explore: ["What the term Nadi can refer to", "How traditions differ by source", "Questions to ask when evaluating claims"],
    image: "/books/Jyotish-Book.png", imageAlt: "Jyotish reference book", related: ["jaimini-astrology", "parashari-jyotish", "multilingual"],
  },
  {
    slug: "tajika-astrology", name: "Tajika Astrology", category: "Astrology Systems",
    summary: "Explore annual charts, solar returns, and Tajika aspects in Indian astrology.",
    introduction: "Learn how Tajika techniques are used to study a particular year through an annual chart.",
    overview: "Tajika is a branch of Indian astrology with historical Persian and Arabic influences. Its annual horoscope methods include solar return charts and specialized aspects and yogas.",
    concepts: ["Varshaphala annual charts", "Muntha and yearly themes", "Tajika aspects and yogas"],
    explore: ["How an annual chart is framed", "The role of Muntha", "Common Tajika terms and their context"],
    image: "/Service/Reports/Life.webp", imageAlt: "Astrology report illustration for annual chart study", related: ["parashari-jyotish", "transit-analysis", "pdf-reports"],
  },
  {
    slug: "lal-kitab", name: "Lal Kitab", category: "Astrology Systems",
    summary: "Study Lal Kitab’s distinctive language of houses, planets, and traditional remedies.",
    introduction: "Get oriented to Lal Kitab as a distinct body of astrological writing, with attention to context and responsible practice.",
    overview: "Lal Kitab is a group of twentieth-century works known for their own terminology, house-based interpretations, and traditional remedial suggestions. Remedies are cultural practices, not a substitute for professional advice or guaranteed outcomes.",
    concepts: ["Lal Kitab kundli terminology", "House and planet interpretations", "Traditional upaya references"],
    explore: ["How Lal Kitab differs from other Jyotish schools", "Its distinctive vocabulary", "How to approach remedy claims carefully"],
    image: "/Certification/Advance-Lal-Kitab-(grammervarshfalremedies).webp", imageAlt: "Lal Kitab course material", related: ["parashari-jyotish", "jaimini-astrology", "pdf-reports"],
  },
  {
    slug: "western-astrology", name: "Western Astrology", category: "Astrology Systems",
    summary: "Explore tropical zodiac signs, aspects, houses, and chart interpretation.",
    introduction: "A practical starting point for the symbols and relationships used in Western natal astrology.",
    overview: "Western astrology includes several traditions and techniques. A common contemporary approach reads a natal chart through the tropical zodiac, planetary placements, houses, and aspects.",
    concepts: ["Tropical zodiac and signs", "Planetary aspects", "Natal houses and angles"],
    explore: ["How chart placements are combined", "The difference between signs and houses", "Major aspects and their interpretive role"],
    image: "/placement.webp", imageAlt: "Astrology chart placement illustration", related: ["chinese-astrology", "transit-analysis", "divisional-charts"],
  },
  {
    slug: "vedic-astrology", name: "Vedic Astrology", category: "Astrology Systems",
    summary: "A guide to Jyotish foundations, birth charts, dashas, and traditional context.",
    introduction: "Explore Jyotish as a living knowledge tradition through its chart language, timing systems, and interpretive schools.",
    overview: "Vedic astrology, often called Jyotish, encompasses multiple Indian astrological traditions. Common topics include the sidereal zodiac, grahas, rashis, bhavas, nakshatras, and planetary periods.",
    concepts: ["Rashi and bhava foundations", "Nakshatras and grahas", "Dashas and gochara"],
    explore: ["How birth-chart elements relate", "The role of timing systems", "Differences among Jyotish schools"],
    image: "/books/Vedic-Astrology-Textbook-Narsimha-Rao.webp", imageAlt: "Vedic astrology textbook", related: ["parashari-jyotish", "jaimini-astrology", "divisional-charts"],
  },
  {
    slug: "chinese-astrology", name: "Chinese Astrology", category: "Astrology Systems",
    summary: "Discover the zodiac animals, five elements, and cycles in Chinese astrology.",
    introduction: "Explore a calendar-based tradition through its animal signs, elemental cycles, and cultural history.",
    overview: "Chinese astrology covers several systems tied to lunisolar calendars and traditional cosmology. The twelve zodiac animals and five-phase cycle are among its best-known frameworks; interpretations depend on the particular school and birth data used.",
    concepts: ["Twelve zodiac animals", "Heavenly stems and earthly branches", "Five phases and cycles"],
    explore: ["How the calendar informs a sign", "The role of elemental cycles", "The cultural setting of common interpretations"],
    image: "/jupiterproduct.webp", imageAlt: "Jupiter illustration", related: ["western-astrology", "numerology", "multilingual"],
  },
  {
    slug: "pdf-reports", name: "PDF Reports", category: "Tools & Analysis",
    summary: "Learn about organized, shareable astrology report formats and their contents.",
    introduction: "See how a well-structured report can bring chart notes, explanations, and reference material together.",
    overview: "KALYAN’s report pages describe planned ways to present astrology information in a readable, downloadable format. Report availability and included calculations depend on the relevant service and are being developed.",
    concepts: ["Readable sections and summaries", "Chart and timing references", "Responsible interpretation notes"],
    explore: ["Possible report sections", "How to read a chart summary", "What is planned for future report access"],
    image: "/Service/Reports/General.webp", imageAlt: "Sample astrology report page", related: ["transit-analysis", "divisional-charts", "parashari-jyotish"],
  },
  {
    slug: "transit-analysis", name: "Transit Analysis", category: "Tools & Analysis",
    summary: "Understand transits as a changing layer alongside a natal chart.",
    introduction: "Follow the movement of planets and learn how transit interpretation is framed within a larger chart context.",
    overview: "Transit analysis compares current planetary positions with natal placements and chart houses. Interpretations vary by astrological tradition and should be understood as reflective guidance rather than certain forecasts.",
    concepts: ["Current planetary positions", "Transit to natal placements", "Slow-moving and personal planets"],
    explore: ["How a transit is compared to a birth chart", "Why context and timing matter", "Common transit terminology"],
    image: "/saturnproduct.webp", imageAlt: "Saturn illustration", related: ["parashari-jyotish", "tajika-astrology", "pdf-reports"],
  },
  {
    slug: "divisional-charts", name: "Divisional Charts", category: "Tools & Analysis",
    summary: "An introduction to varga charts and their role in Jyotish study.",
    introduction: "Learn why Jyotish practitioners examine divisional charts alongside the main birth chart.",
    overview: "Varga or divisional charts are derived from a birth chart using specific divisions of the zodiac. Each has traditional areas of application, and their interpretation relies on accurate birth data and a broader chart reading.",
    concepts: ["Varga chart divisions", "Navamsha and Dashamsha", "Birth-time sensitivity"],
    explore: ["Why divisional charts are consulted", "How vargas complement the rashi chart", "Limits of interpretation when birth time is uncertain"],
    image: "/Certification/study.webp", imageAlt: "Astrology study illustration", related: ["parashari-jyotish", "jaimini-astrology", "pdf-reports"],
  },
  {
    slug: "numerology", name: "Numerology", category: "Tools & Analysis",
    summary: "Explore number symbolism, calculation traditions, and interpretive context.",
    introduction: "A thoughtful overview of how numerology traditions assign symbolic meaning to numbers.",
    overview: "Numerology is a family of symbolic practices that interpret numbers derived from dates or names. Methods differ across traditions, and their readings are best approached as cultural or personal reflection rather than verified prediction.",
    concepts: ["Birth-date number methods", "Name-based systems", "Number symbolism and cycles"],
    explore: ["How methods vary between schools", "What common number terms mean", "How KALYAN plans to present guided number explorations"],
    image: "/numerology.webp", imageAlt: "Numerology themed illustration", related: ["lo-shu-grid", "chinese-astrology", "multilingual"],
  },
  {
    slug: "palmistry", name: "Palmistry", category: "Tools & Analysis",
    summary: "Learn the traditional vocabulary of hand shape, mounts, and palm lines.",
    introduction: "Explore palmistry as a historical interpretive practice, with clear boundaries around what it can establish.",
    overview: "Palmistry studies the shapes and lines of the hand within varied cultural traditions. It is not a scientifically validated way to diagnose health or determine a person’s future; KALYAN’s planned educational experience will keep that distinction clear.",
    concepts: ["Hand shape and flexibility", "Major line terminology", "Mounts and traditional schools"],
    explore: ["How palmistry vocabularies differ", "What lines and mounts traditionally represent", "Responsible use and interpretation limits"],
    image: "/palmistry.webp", imageAlt: "Palmistry themed illustration", related: ["numerology", "vedic-astrology", "multilingual"],
  },
  {
    slug: "vastu-shastra", name: "Vastu Shastra", category: "Tools & Analysis",
    summary: "Explore Vastu concepts for orientation, space, and traditional design.",
    introduction: "Understand the language of Vastu Shastra and how traditional spatial ideas are discussed today.",
    overview: "Vastu Shastra is a body of Indian architectural and spatial traditions. Its principles include orientation, proportion, and relationships between spaces. This page is educational and does not replace building, safety, or accessibility advice.",
    concepts: ["Directions and orientation", "Zones and spatial planning", "Traditional elements and proportions"],
    explore: ["Common Vastu terms", "How floor plans are discussed in the tradition", "The status of KALYAN’s planned guided tools"],
    image: "/vastu.webp", imageAlt: "Vastu themed illustration", related: ["lo-shu-grid", "vedic-astrology", "multilingual"],
  },
  {
    slug: "lo-shu-grid", name: "Lo Shu Grid", category: "Tools & Analysis",
    summary: "Discover the Lo Shu square and its use in some numerology traditions.",
    introduction: "A concise introduction to the three-by-three Lo Shu arrangement and its later symbolic interpretations.",
    overview: "The Lo Shu is a traditional three-by-three magic square associated with Chinese culture. Contemporary numerology practices adapt the grid in different ways; these interpretations are symbolic and are not a scientific assessment.",
    concepts: ["The three-by-three arrangement", "Number placement and repetition", "Interpretations across numerology schools"],
    explore: ["The grid’s historical association", "How numerology adaptations are formed", "Planned KALYAN learning and reflection tools"],
    image: "/numerology.webp", imageAlt: "Numerology themed illustration for the Lo Shu Grid", related: ["numerology", "chinese-astrology", "multilingual"],
  },
  {
    slug: "multilingual", name: "Multilingual Support", category: "Accessibility",
    summary: "KALYAN’s vision for clearer astrology learning across languages.",
    introduction: "Astrology is discussed across languages, regions, and generations. KALYAN aims to make its learning and guidance easier to approach for more people.",
    overview: "Our multilingual vision is to make navigation, educational content, and future guided experiences more accessible in additional languages. Language support is being planned; this page does not promise a launch date or imply that translation features are currently available.",
    concepts: ["Clear language and terminology", "Respect for regional traditions", "Accessible learning across devices"],
    explore: ["How we plan to approach language accessibility", "Why terminology needs cultural context", "How future language support may be introduced"],
    image: "/research.webp", imageAlt: "Research and learning illustration", related: ["vedic-astrology", "chinese-astrology", "nadi-astrology"],
  },
];

export const servicePageBySlug = new Map(servicePageCatalog.map((service) => [service.slug, service]));
