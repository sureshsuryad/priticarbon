import { Photo } from "@/components/ui/photo";
import { photos } from "@/content/photos";
import { PROJECT_STATUS_MEANINGS } from "@/lib/constants";

/** Every figure here is made up to explain the stages. Keep the label above the list, and never present this as a client. */
const stages = [
  {
    name: "Potential",
    meaning: PROJECT_STATUS_MEANINGS.potential,
    happens: "The group asks whether its idea could become a project. An early estimate, based on the area and typical savings, comes to 4,000 tonnes a year.",
    figure: "4,000 t",
    note: "estimated",
    stop: "No approved method fits, or the farmers were going to change anyway.",
  },
  {
    name: "Validated",
    meaning: PROJECT_STATUS_MEANINGS.validated,
    happens: "The design is written down: which fields, what they did before, and how water levels will be recorded. An independent body checks it.",
    figure: "4,000 t",
    note: "still an estimate",
    stop: "Land rights are unclear, or there are no records of how the fields were farmed before.",
  },
  {
    name: "Registered",
    meaning: PROJECT_STATUS_MEANINGS.registered,
    happens: "The programme accepts the project. It still has no credits.",
    figure: "0",
    note: "credits so far",
    stop: "The programme asks for changes the group can't make.",
  },
  {
    name: "Verified",
    meaning: PROJECT_STATUS_MEANINGS.verified,
    happens: "After the first year an independent body checks the results. Some fields stayed flooded and some records are missing, so the total is lower than the estimate.",
    figure: "3,200 t",
    note: "confirmed",
    stop: "Records are too thin to prove what happened.",
  },
  {
    name: "Issued",
    meaning: PROJECT_STATUS_MEANINGS.credits_issued,
    happens: "The programme issues one credit for each confirmed tonne. Only now is there something to sell.",
    figure: "3,200",
    note: "credits issued",
    stop: "Open questions from the check are not answered.",
  },
  {
    name: "Retired",
    meaning: PROJECT_STATUS_MEANINGS.retired,
    happens: "A buyer uses 1,000 credits towards its own climate claim. They are retired in the registry, so nobody can use them again.",
    figure: "1,000",
    note: "credits retired",
  },
];

/** One invented farm project followed through the six stages of a credit. */
export function WorkedExample() {
  return (
    <>
      <div className="split lg:items-end">
        <div>
          <p className="font-semibold text-secondary">Illustration, not a client</p>
          <h2 className="mt-3 text-heading">One farm project, from idea to credits</h2>
          <p className="mt-6 text-lead text-muted">
          A group of rice farmers with 2,000 hectares stops keeping its fields flooded all season and drains them at set times. Less standing water means less methane. All figures are examples, chosen to show how an estimate changes on the way to a credit.
          </p>
        </div>
        <div className="relative aspect-[3/2]">
          <Photo photo={photos.ricePlanting} sizes="(min-width: 64rem) 55vw, 100vw" alt="Women bending to plant rice by hand in a bright green field" />
        </div>
      </div>
      <ol className="mt-stack border-t border-primary/20">
        {stages.map((s) => (
          <li key={s.name} className="grid gap-x-8 gap-y-3 border-b border-primary/20 py-8 lg:grid-cols-12 lg:py-10">
            <div className="lg:col-span-3">
              <h3 className="text-row">{s.name}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{s.meaning}</p>
            </div>
            <p className="flex items-baseline gap-2 lg:col-span-2 lg:block">
              <span className="font-display text-row font-medium tabular text-secondary">{s.figure}</span>{" "}
              <span className="text-sm text-muted lg:block">{s.note}</span>
            </p>
            <div className="space-y-3 leading-7 text-ink/90 lg:col-span-7">
              <p>{s.happens}</p>
              {s.stop && <p className="text-muted"><span className="font-semibold text-primary">It could stop here if:</span> {s.stop[0].toLowerCase() + s.stop.slice(1)}</p>}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-[40rem] leading-7 text-muted">
        Real projects differ in size, time, cost and results, and many stop before any credits are issued.
      </p>
    </>
  );
}
