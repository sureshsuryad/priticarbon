import { cn } from "@/lib/utils";

export function ProcessTimeline({
  steps,
  className,
}: {
  steps: { title: string; description: string }[];
  className?: string;
}) {
  return (
    <ol className={cn("grid gap-6 md:grid-cols-2 lg:grid-cols-4", className)}>
      {steps.map((step, i) => (
        <li key={step.title} className="relative rounded-card border border-line bg-white p-6">
          <span className="font-display text-sm font-extrabold text-secondary tabular">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
          <p className="mt-2 text-[0.9375rem] leading-7 text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
