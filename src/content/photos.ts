/**
 * Free-licence photographs from Unsplash, used as illustration. None of them show PritiCarbon projects.
 * Each entry links to its Unsplash page. Remote photos come from Unsplash's image CDN, already resized.
 */
export type PhotoSource = { src: string; srcSet: string };

const unsplash = (id: string): PhotoSource => {
  const url = (w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=max&q=70&w=${w}`;
  return { src: url(1200), srcSet: [400, 800, 1200, 1800, 2400].map((w) => `${url(w)} ${w}w`).join(", ") };
};

const local = (name: string, small: number, large: number): PhotoSource => ({
  src: `/images/hero/${name}-${small}.jpg`,
  srcSet: `/images/hero/${name}-${small}.jpg ${small}w, /images/hero/${name}-${large}.jpg ${large}w`,
});

export const photos = {
  // Homepage: every section has its own.
  hills: local("green-hills", 1200, 2400),
  paddy: unsplash("1666545743813-e692fb2b2430"), // unsplash.com/photos/6QpvHGaXFhg
  powerPlant: unsplash("1578776349090-de61da00ff1a"), // unsplash.com/photos/9GwMIek9jnY
  terraces: unsplash("1787058106208-167be4b13351"), // unsplash.com/photos/VF2zHlf2-vk
  windField: unsplash("1675116731363-c17d957f3444"), // unsplash.com/photos/baXCV2qg9Ew
  solarRows: unsplash("1770068511771-7c146210a55b"), // unsplash.com/photos/PNX3H9jkT4c
  offices: unsplash("1758304480494-46137b384e03"), // unsplash.com/photos/Ar7nCBZRW5M
  mangroveRoots: unsplash("1784751449882-c2c28ca2dd78"), // unsplash.com/photos/i0unmp0u-KM
  riverBend: unsplash("1591081658714-f576fb7ea3ed"), // unsplash.com/photos/vkQgb1lZZPQ
  teaRows: unsplash("1674498260932-6f7d8eed6d9f"), // unsplash.com/photos/nPUPi2FKfGI
  mistyForest: local("misty-forest", 900, 1800),
  mangroveCoast: unsplash("1770764171386-5bf604244678"), // unsplash.com/photos/ry1N8T-Lbyc
  cropRows: local("crop-rows", 900, 1800),
  windDusk: unsplash("1508791290064-c27cc1ef7a9a"), // unsplash.com/photos/eIBTh5DXW9w

  // Inner page headers.
  munnar: unsplash("1491497895121-1334fc14d8c9"), // unsplash.com/photos/JS_ohjocm00
  canopy: unsplash("1500175060743-26f55c527c3b"), // unsplash.com/photos/-7BNyQPM0PI
  greenFactory: unsplash("1636747423727-2d39d0aa9796"), // unsplash.com/photos/ceIrXAEZj4U
  mangroveRiver: unsplash("1763688506555-c73c1b944080"), // unsplash.com/photos/yQJfvo_9eBs
  windClouds: unsplash("1452179535021-368bb0edc3a8"), // unsplash.com/photos/B09tL5bSQJk
  solarFarm: unsplash("1792968137263-c2d141fda7b2"), // unsplash.com/photos/i_mY2Y62vh0
  pipes: unsplash("1727870752423-4d51d5b500c7"), // unsplash.com/photos/Af0Kzbi5DL0
  mistyTea: unsplash("1455157823797-3019317cbcf0"), // unsplash.com/photos/ySQXoZLAsmc
  teaLeaves: unsplash("1579765875481-1bc20e5a4a49"), // unsplash.com/photos/SXXBKjcTd2w
  windSunset: unsplash("1466611653911-95081537e5b7"), // unsplash.com/photos/0w-uTa0Xz7w
} as const;
