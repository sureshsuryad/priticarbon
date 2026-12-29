import { HeroField } from "@/components/hero/hero-field";

/** Photo: green hills, from Unsplash (free under the Unsplash licence). Illustrative, not a PritiCarbon project. */
const photo = {
  src: "/images/hero/green-hills-1200.jpg",
  srcSet: "/images/hero/green-hills-1200.jpg 1200w, /images/hero/green-hills-2400.jpg 2400w",
  credit: "Illustrative photo · Unsplash",
};

export default function HeroAPreview() {
  return <HeroField photo={photo} />;
}
