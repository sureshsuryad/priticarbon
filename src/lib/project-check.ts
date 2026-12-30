/**
 * The "Is my project suitable?" check. General points that carbon programmes commonly look at, not the rules of
 * any one of them. It never says a project is eligible, and never gives a number of credits.
 */
type Answer = { value: string; label: string; /** What to sort out. Missing when the answer raises no question. */ point?: string; /** Can stop a project on its own. */ serious?: true };
export type Question = { id: string; ask: string; hint?: string; answers: Answer[] };

export const QUESTIONS: Question[] = [
  {
    id: "activity",
    ask: "What would the project do?",
    answers: [
      { value: "land", label: "Change how land is farmed, planted or restored" },
      { value: "energy", label: "Make clean energy, or use less energy" },
      { value: "waste", label: "Cut emissions from waste or an industrial process" },
      { value: "other", label: "Something else, or I'm not sure", point: "Find an approved method for your activity. Without one, a programme has no way to count the reductions." },
    ],
  },
  {
    id: "started",
    ask: "Has it started?",
    answers: [
      { value: "no", label: "Not yet" },
      { value: "recent", label: "Yes, recently", point: "Check the start date rules. Programmes limit how far back a project can begin, and some want early notice." },
      { value: "long", label: "Yes, it has been running for years", point: "Expect the start date to be a problem. Many programmes don't accept activities that have been running for years.", serious: true },
    ],
  },
  {
    id: "income",
    ask: "Would it go ahead without money from carbon credits?",
    hint: "Programmes ask this to see whether credits make a real difference.",
    answers: [
      { value: "no", label: "No, it needs that income" },
      { value: "unsure", label: "I'm not sure", point: "Work out what the project costs and earns without credits. You will need to show that credits make a real difference." },
      { value: "yes", label: "Yes, it would happen anyway", point: "Expect a hard question here. If the activity would happen anyway, or the law already requires it, most programmes won't credit it.", serious: true },
    ],
  },
  {
    id: "rights",
    ask: "Who has the rights to the land or facility?",
    answers: [
      { value: "clear", label: "We do, in writing" },
      { value: "shared", label: "Several owners or farmers", point: "Agree in writing with every owner who takes part, including who holds the credits and how income is shared." },
      { value: "unclear", label: "It isn't settled yet", point: "Settle ownership first. A project can't go forward while the rights are in doubt.", serious: true },
    ],
  },
  {
    id: "records",
    ask: "Can you measure what changes?",
    hint: "For example fuel bills, meter readings, field records or surveys.",
    answers: [
      { value: "have", label: "Yes, we already keep records" },
      { value: "can", label: "Not yet, but we could start", point: "Start keeping records now, before anything changes. They show what the situation was at the beginning." },
      { value: "unsure", label: "I don't know how", point: "Decide what to measure and who will do it. Results that can't be measured can't be verified." },
    ],
  },
];

export type Result = { level: "promising" | "settle" | "difficult"; title: string; text: string; points: string[] };

/** The first indication for a full set of answers, or null while one is missing. */
export function firstIndication(answers: Record<string, string>): Result | null {
  const chosen = QUESTIONS.map((q) => q.answers.find((a) => a.value === answers[q.id]));
  if (chosen.some((a) => !a)) return null;
  const points = chosen.flatMap((a) => a!.point ?? []);
  if (chosen.some((a) => a!.serious))
    return { level: "difficult", title: "This could be difficult as it stands", text: "At least one answer is a common reason for projects to stop. It may still be worth a conversation, because the details matter.", points };
  if (points.length)
    return { level: "settle", title: "Worth a closer look, with some points to settle", text: "Nothing here rules the idea out. Sort these out early, because a programme will ask about them.", points };
  return { level: "promising", title: "Worth a closer look", text: "Your answers raise no early warning signs. The next step is to test the idea against the rules of a specific programme.", points };
}
