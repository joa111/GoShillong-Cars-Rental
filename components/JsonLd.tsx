export type JsonLdProps = {
  data: Record<string, unknown> | null;
};

/**
 * Render structured JSON-LD safely in a server component.
 */
export function JsonLd({ data }: JsonLdProps) {
  if (!data) {
    return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
