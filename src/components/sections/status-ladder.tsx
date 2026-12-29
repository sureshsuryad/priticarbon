import { PROJECT_STATUSES, PROJECT_STATUS_LABELS, PROJECT_STATUS_MEANINGS } from "@/lib/constants";

/** The project status ladder from the blueprint: each stage means something different. A line climbs it on scroll. */
export function StatusLadder() {
  return (
    <div className="relative">
      <div aria-hidden className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-primary/15">
        <div data-anim="progress" data-axis="y" className="h-full w-full bg-secondary" />
      </div>
      <ol className="relative">
        {PROJECT_STATUSES.map((status, i) => (
          <li key={status} className="grid grid-cols-[2.75rem_1fr] items-start gap-x-5 gap-y-1 border-b border-primary/10 py-5 last:border-0 sm:grid-cols-[2.75rem_15rem_1fr]">
            <span className="display tabular relative flex size-11 items-center justify-center rounded-full border border-primary/20 bg-offwhite text-lg text-primary">{i + 1}</span>
            <span className="self-center font-display text-xl font-bold leading-tight text-primary [font-stretch:86%]">{PROJECT_STATUS_LABELS[status]}</span>
            <span className="col-start-2 self-center leading-7 text-muted sm:col-start-3">{PROJECT_STATUS_MEANINGS[status]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
