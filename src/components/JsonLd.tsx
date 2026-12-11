/**
 * Structured data (Schema.org) that helps Google understand the page:
 * who the plumber is, where he works, and what services he offers.
 * Test it at: https://search.google.com/test/rich-results
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape `<` to prevent XSS
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
