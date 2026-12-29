import { DrawLine } from "@/components/motion/scrub";
import { cn } from "@/lib/utils";

/** Numbered steps on a line that draws as the section scrolls past (horizontal on desktop, vertical on phones). */
export function ProcessTimeline({
  steps,
  className,
}: {
  steps: { title: string; description: string }[];
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div aria-hidden className="absolute bottom-3 left-[0.625rem] top-3 w-0.5 bg-primary/15 lg:hidden">
        <DrawLine axis="y" className="h-full w-full bg-secondary" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-[0.625rem] hidden h-0.5 bg-primary/15 lg:block">
        <DrawLine className="h-full w-full bg-secondary" />
      </div>
      <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-10">
        {steps.map((step, i) => (
          <li key={step.title} className="relative pl-12 lg:pl-0 lg:pt-14">
            <span aria-hidden className="absolute left-0 top-0 size-[1.375rem] rounded-full border-2 border-secondary bg-offwhite" />
            <span className="display tabular block text-5xl text-secondary/60">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-xl leading-snug [font-stretch:86%]">{step.title}</h3>
            <p className="mt-2 leading-7 text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
