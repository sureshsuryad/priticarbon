import type { PhotoSource } from "@/content/photos";
import { cn } from "@/lib/utils";

/**
 * Decorative photo that fills its positioned parent. Loads straight away rather than
 * lazily, at low priority, so fast scrolling never reaches an empty frame. A green
 * tone sits behind it until it arrives.
 */
export function Photo({ photo, sizes, className, priority }: { photo: PhotoSource; sizes: string; className?: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} alt="" decoding="async" fetchPriority={priority ? "high" : "low"} className={cn("absolute inset-0 h-full w-full bg-[#5c7758] object-cover", className)} />
  );
}
