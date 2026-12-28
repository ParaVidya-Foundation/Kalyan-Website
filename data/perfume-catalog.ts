export type Perfume = {
  id: number;
  name: string;
  price: number;
  images: [string, string];
};

/** Your 8 products */
export const planetaryPerfumes: Perfume[] = [
  { id: 1, name: "Sun",        price: 15.0, images: ["/Service/Perfume/Planets/sun.webp", "/Service/Perfume/Bottles/saturn.png"] },
  { id: 2, name: "Moon",        price: 22.0, images: ["/Service/Perfume/Planets/moon.webp", "/Service/Perfume/Bottles/saturn.png"] },
  { id: 3, name: "Rahu",        price: 20.0, images: ["/Service/Perfume/Planets/rahu.webp", "/Service/Perfume/Bottles/saturn.png"] },
  { id: 4, name: "Mars",price: 16.0, images: ["/Service/Perfume/Planets/mars.webp", "/Service/Perfume/Bottles/saturn.png"] },
  { id: 5, name: "Mercury",      price: 19.0, images: ["/Service/Perfume/Planets/mercury.webp", "/Service/Perfume/Bottles/saturn.png"] },
  { id: 6, name: "Jupiter",       price: 25.0, images: ["/Service/Perfume/Planets/jupiter.webp", "/Service/Perfume/Bottles/saturn.png"] },
  { id: 7, name: "Venus",   price: 18.0, images: ["/Service/Perfume/Planets/venus.webp", "/Service/Perfume/Bottles/saturn.png"] },
  { id: 8, name: "Saturn",        price: 21.0, images: ["/Service/Perfume/Planets/saturn.webp", "/Service/Perfume/Bottles/saturn.png"] },
];

/** Your 8 products */
export const zodiacPerfumes: Perfume[] = [
  {
    id: 1,
    name: "Aries",
    price: 15.0,
    images: ["/Service/Perfume/Zodiac/aries1.webp", "/Service/Perfume/Zodiac/aries.webp"],
  },
  {
    id: 2,
    name: "Taurus",
    price: 18.0,
    images: ["/Service/Perfume/Zodiac/taurus1.webp", "/Service/Perfume/Zodiac/taurus.webp"],
  },
  {
    id: 3,
    name: "Gemini",
    price: 17.0,
    images: ["/Service/Perfume/Zodiac/gemini1.webp", "/Service/Perfume/Zodiac/gemini.webp"],
  },
  {
    id: 4,
    name: "Cancer",
    price: 19.0,
    images: ["/Service/Perfume/Zodiac/cancer1.webp", "/Service/Perfume/Zodiac/cancer.webp"],
  },
  {
    id: 5,
    name: "Leo",
    price: 20.0,
    images: ["/Service/Perfume/Zodiac/leo1.webp", "/Service/Perfume/Zodiac/leo.webp"],
  },
  {
    id: 6,
    name: "Virgo",
    price: 18.0,
    images: ["/Service/Perfume/Zodiac/virgo1.webp", "/Service/Perfume/Zodiac/virgo.webp"],
  },
  {
    id: 7,
    name: "Libra",
    price: 19.0,
    images: ["/Service/Perfume/Zodiac/libra1.webp", "/Service/Perfume/Zodiac/libra.webp"],
  },
  {
    id: 8,
    name: "Scorpio",
    price: 21.0,
    images: ["/Service/Perfume/Zodiac/scorpio1.webp", "/Service/Perfume/Zodiac/scorpio.webp"],
  },
  {
    id: 9,
    name: "Sagittarius",
    price: 20.0,
    images: ["/Service/Perfume/Zodiac/sagittarius1.webp", "/Service/Perfume/Zodiac/sagittarius.webp"],
  },
  {
    id: 10,
    name: "Capricorn",
    price: 22.0,
    images: ["/Service/Perfume/Zodiac/capricorn1.webp", "/Service/Perfume/Zodiac/capricorn.webp"],
  },
  {
    id: 11,
    name: "Aquarius",
    price: 21.0,
    images: ["/Service/Perfume/Zodiac/aquarius1.webp", "/Service/Perfume/Zodiac/aquarius.webp"],
  },
  {
    id: 12,
    name: "Pisces",
    price: 19.0,
    images: ["/Service/Perfume/Zodiac/pisces1.webp", "/Service/Perfume/Zodiac/pisces.webp"],
  },
];
