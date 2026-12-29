import { PROJECT_STATUSES, PROJECT_STATUS_LABELS, PROJECT_STATUS_MEANINGS } from "@/lib/constants";

/** The project status ladder from the blueprint: each stage means something different. */
export function StatusLadder() {
  return (
    <ol className="overflow-hidden rounded-card border border-line bg-white">
      {PROJECT_STATUSES.map((status, i) => (
        <li key={status} className="grid grid-cols-[2.5rem_1fr] items-start gap-4 border-b border-line px-5 py-4 last:border-0 sm:grid-cols-[2.5rem_14rem_1fr]">
          <span className="flex size-8 items-center justify-center rounded-full bg-sage text-xs font-bold text-primary tabular">{i + 1}</span>
          <span className="font-semibold text-primary">{PROJECT_STATUS_LABELS[status]}</span>
          <span className="col-start-2 text-sm leading-6 text-muted sm:col-start-3">{PROJECT_STATUS_MEANINGS[status]}</span>
        </li>
      ))}
    </ol>
  );
}
