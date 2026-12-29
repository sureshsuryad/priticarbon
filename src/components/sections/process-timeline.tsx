import { DrawLine } from "@/components/motion/scrub";
import { cn } from "@/lib/utils";

/** Steps down a vertical line that draws as the section scrolls past. Sits on white. */
export function ProcessTimeline({
  steps,
  className,
}: {
  steps: { title: string; description: string }[];
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div aria-hidden className="absolute bottom-0 left-2.5 top-3 w-0.5 bg-primary/15">
        <DrawLine className="h-full w-full bg-secondary" />
      </div>
      <ol className="relative">
        {steps.map((step) => (
          // The last step covers the rest of the line, so it ends at its dot.
          <li key={step.title} className="relative pb-12 pl-14 last:pb-0 last:before:absolute last:before:bottom-0 last:before:left-0 last:before:top-3 last:before:w-6 last:before:bg-white">
            <span aria-hidden className="absolute left-0 top-1.5 size-[1.375rem] rounded-full border-2 border-secondary bg-white" />
            <h3 className="text-2xl leading-snug [font-stretch:84%] sm:text-[1.75rem]">{step.title}</h3>
            <p className="mt-2 max-w-lg text-lg leading-8 text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
