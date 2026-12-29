import { ScrollFx } from "@/components/motion/scroll-fx";

/** Re-mounts on every navigation, so each page sets up its own scroll animations. */
export default function WebsiteTemplate({ children }: { children: React.ReactNode }) {
  return <ScrollFx>{children}</ScrollFx>;
}
