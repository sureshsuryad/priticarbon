import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

/** FAQ accordion built on <details>, so it works without JavaScript and with the keyboard. */
export function Accordion({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-white">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-primary hover:bg-sage-soft [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown aria-hidden className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-5 pb-5 leading-7 text-ink/90">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
