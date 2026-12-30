/** Structured data for search engines. "<" is escaped, so text in it can never close the script. */
export function JsonLd({ data }: { data: object | null }) {
  return data && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
