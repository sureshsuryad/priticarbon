import { Fragment } from "react";

/**
 * Splits a title into word spans on the server, so scroll animations never
 * rewrite text in the browser (which would break hydration). With `mask`,
 * each word sits in a clipping box so it can rise into view.
 */
export function SplitWords({ text, mask = true }: { text: string; mask?: boolean }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          {mask ? (
            <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
              <span data-w className="inline-block">{w}</span>
            </span>
          ) : (
            <span data-w>{w}</span>
          )}
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </>
  );
}
