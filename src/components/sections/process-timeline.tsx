import { cn } from "@/lib/utils";

/** Numbered steps on a line that fills as the section scrolls past (horizontal on desktop, vertical on phones). */
export function ProcessTimeline({
  steps,
  className,
}: {
  steps: { title: string; description: string }[];
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div aria-hidden className="absolute bottom-3 left-[0.6875rem] top-3 w-px bg-primary/15 lg:hidden">
        <div data-anim="progress" data-axis="y" className="h-full w-full bg-secondary" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-[0.6875rem] hidden h-px bg-primary/15 lg:block">
        <div data-anim="progress" className="h-full w-full bg-secondary" />
      </div>
      <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-10">
        {steps.map((step, i) => (
          <li key={step.title} data-anim="batch" data-reveal className="relative pl-12 lg:pl-0 lg:pt-14">
            <span aria-hidden className="absolute left-0 top-0 size-[1.375rem] rounded-full border-2 border-secondary bg-offwhite [.on-dark_&]:bg-primary" />
            <span className="display tabular block text-6xl text-primary/15 [.on-dark_&]:text-white/20">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-xl leading-snug [font-stretch:86%]">{step.title}</h3>
            <p className="mt-2 leading-7 text-muted [.on-dark_&]:text-white/70">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
