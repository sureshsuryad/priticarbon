"use client";

import { useRef, useState, type FormEvent } from "react";
import { firstIndication, QUESTIONS, type Result } from "@/lib/project-check";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button, ButtonLink } from "../ui/button";

/** Five questions answered on the page. Nothing is saved or sent. */
export function ProjectCheck() {
  const [result, setResult] = useState<Result | null>(null);
  const [missing, setMissing] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);

  function check(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const answers = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const unanswered = QUESTIONS.filter((q) => !answers[q.id]).map((q) => q.id);
    setMissing(unanswered);
    setResult(firstIndication(answers));
    // Go to the first question left open, or to the result.
    if (unanswered.length) e.currentTarget.querySelector<HTMLInputElement>(`[name="${unanswered[0]}"]`)?.focus();
    else requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <form
      noValidate
      onSubmit={check}
      // A changed answer makes the old result wrong, so it goes away.
      onChange={(e) => {
        const { name } = e.target as unknown as HTMLInputElement;
        setResult(null);
        setMissing((m) => m.filter((id) => id !== name));
      }}
      className="space-y-12"
    >
      {QUESTIONS.map((q, i) => {
        const open = missing.includes(q.id);
        return (
          <fieldset key={q.id} role="radiogroup" aria-required aria-invalid={open || undefined} aria-describedby={cnIds(q.hint && `${q.id}-hint`, open && `${q.id}-error`)}>
            <legend className="font-display text-row font-medium text-primary">
              <span className="text-secondary">{i + 1}.</span> {q.ask}
            </legend>
            {q.hint && <p id={`${q.id}-hint`} className="mt-2 text-muted">{q.hint}</p>}
            <div className="mt-5 grid gap-3">
              {q.answers.map((a) => (
                <label key={a.value} className="flex min-h-12 cursor-pointer items-center gap-4 rounded-lg border border-[#7f9388] bg-white px-4 py-3 text-ink hover:border-secondary has-checked:border-secondary has-checked:bg-sage-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary">
                  <input type="radio" name={q.id} value={a.value} className="size-5 shrink-0 accent-secondary outline-none" />
                  {a.label}
                </label>
              ))}
            </div>
            {open && <p id={`${q.id}-error`} className="mt-3 text-sm font-medium text-danger">Choose the answer that fits best.</p>}
          </fieldset>
        );
      })}

      <Button type="submit" size="lg">See my first indication</Button>
      <p role="status" className="sr-only">{missing.length > 0 && `${missing.length} of ${QUESTIONS.length} questions still need an answer.`}</p>

      {result && (
        <section aria-labelledby="check-result" className="border-t-2 border-secondary bg-sage-soft p-6 sm:p-10">
          <h2 id="check-result" ref={heading} tabIndex={-1} className="text-heading outline-none">{result.title}</h2>
          <p className="mt-5 text-lead text-ink/90">{result.text}</p>
          {result.points.length > 0 && (
            <ul className="mt-8 divide-y divide-primary/15 border-y border-primary/15 leading-7">
              {result.points.map((point) => <li key={point} className="py-4">{point}</li>)}
            </ul>
          )}
          <p className="mt-8 text-sm leading-6 text-muted">
            This is a first indication from five answers. It is not a decision on eligibility, and it does not mean that credits will be issued. The programme and independent bodies decide that.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/services/carbon-project-development#enquiry-form" size="lg">Submit your project</ButtonLink>
            {site.whatsapp && (
              <ButtonLink href={whatsappUrl(`Hello ${site.name}, I used the project check and would like to talk about my project.`)} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">Ask on WhatsApp</ButtonLink>
            )}
          </div>
        </section>
      )}
    </form>
  );
}

const cnIds = (...ids: (string | false | undefined)[]) => ids.filter(Boolean).join(" ") || undefined;
