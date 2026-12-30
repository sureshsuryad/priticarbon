import type { PhotoSource } from "@/content/photos";
import { cn } from "@/lib/utils";

/**
 * Photo that fills its positioned parent. Decorative unless it has an `alt`. Loads straight away rather than
 * lazily, at low priority, so fast scrolling never reaches an empty frame. A green
 * tone sits behind it until it arrives.
 */
export function Photo({ photo, sizes, className, priority, alt = "" }: { photo: PhotoSource; sizes: string; alt?: string; className?: string; priority?: boolean }) {
  return (
    <picture>
      <source type="image/avif" srcSet={photo.avif} sizes={sizes} />
      <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} alt={alt} decoding="async" fetchPriority={priority ? "high" : "low"} className={cn("absolute inset-0 h-full w-full bg-[#5c7758] object-cover", className)} />
    </picture>
  );
}
