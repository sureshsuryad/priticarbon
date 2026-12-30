/**
 * Photographs used as illustration. None of them show Priti Carbon projects, clients or staff.
 * Most are free-licence pictures from Unsplash. The ones in `photoCredits` need their credit shown: /disclaimer lists it.
 * They are stored in public/images. Browsers get the light AVIF copy; the few that can't read it get the original.
 * Each entry names the page it came from.
 */
export type PhotoSource = { src: string; srcSet: string; avif: string };

const avif = (name: string, largest: number) => [800, 1200, largest].map((w) => `/images/avif/${name}-${w}.avif ${w}w`).join(", ");

const stored = (name: string): PhotoSource => ({
  src: `/images/photos/${name}-1600.webp`,
  srcSet: `/images/photos/${name}-800.webp 800w, /images/photos/${name}-1600.webp 1600w`,
  avif: avif(name, 1600),
});

/** Smaller originals (1000 px): for part of the page, never full width. */
const small = (name: string): PhotoSource => ({
  src: `/images/photos/${name}-1000.webp`,
  srcSet: `/images/photos/${name}-640.webp 640w, /images/photos/${name}-1000.webp 1000w`,
  avif: `/images/avif/${name}-640.avif 640w, /images/avif/${name}-1000.avif 1000w`,
});

const local = (name: string, small: number, large: number): PhotoSource => ({
  src: `/images/hero/${name}-${small}.jpg`,
  srcSet: `/images/hero/${name}-${small}.jpg ${small}w, /images/hero/${name}-${large}.jpg ${large}w`,
  avif: avif(name, large),
});

export const photos = {
  // Homepage: every section has its own.
  munnar: stored("munnar"), // unsplash.com/photos/JS_ohjocm00
  paddy: stored("paddy"), // unsplash.com/photos/6QpvHGaXFhg
  ghatsFields: small("ghats-fields"), // credited below
  terraces: stored("terraces"), // unsplash.com/photos/VF2zHlf2-vk
  windField: stored("wind-field"), // unsplash.com/photos/baXCV2qg9Ew
  solarRows: stored("solar-rows"), // unsplash.com/photos/PNX3H9jkT4c
  mangroveRoots: stored("mangrove-roots"), // unsplash.com/photos/i0unmp0u-KM
  teaRows: stored("tea-rows"), // unsplash.com/photos/nPUPi2FKfGI
  mistyForest: local("misty-forest", 900, 1800),
  mangroveCoast: stored("mangrove-coast"), // unsplash.com/photos/ry1N8T-Lbyc
  cropRows: local("crop-rows", 900, 1800),
  windDusk: stored("wind-dusk"), // unsplash.com/photos/eIBTh5DXW9w

  // Inside other pages.
  ricePlanting: small("rice-planting"), // credited below
  fieldWorkers: small("field-workers"), // credited below

  // Inner page headers.
  hills: local("green-hills", 1200, 2400),
  canopy: stored("canopy"), // unsplash.com/photos/-7BNyQPM0PI
  greenFactory: stored("green-factory"), // unsplash.com/photos/ceIrXAEZj4U
  mangroveRiver: stored("mangrove-river"), // unsplash.com/photos/yQJfvo_9eBs
  windClouds: stored("wind-clouds"), // unsplash.com/photos/B09tL5bSQJk
  solarFarm: stored("solar-farm"), // unsplash.com/photos/i_mY2Y62vh0
  pipes: stored("pipes"), // unsplash.com/photos/Af0Kzbi5DL0
  mistyTea: stored("misty-tea"), // unsplash.com/photos/ySQXoZLAsmc
  teaLeaves: stored("tea-leaves"), // unsplash.com/photos/SXXBKjcTd2w
  windSunset: stored("wind-sunset"), // unsplash.com/photos/0w-uTa0Xz7w
} as const;

/** Creative Commons Attribution 2.0 pictures from Flickr. The licence asks for the title, the name, both links and any change made. */
export const photoCredits = [
  { title: "India - Sights & Culture - Planting Rice Paddy 7", by: "mckaysavage", page: "https://www.flickr.com/photos/56796376@N00/3245015364" },
  { title: "Fields of green... Keralam", by: "spisharam", page: "https://www.flickr.com/photos/11510574@N02/2250618968" },
  { title: "western ghats", by: "aloshbennett", page: "https://www.flickr.com/photos/13203757@N00/267042779" },
];
