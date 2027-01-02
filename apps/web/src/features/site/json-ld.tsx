export const JsonLd = ({ items }: { items: object[] }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": items,
      }).replaceAll("<", "\\u003c"),
    }}
  />
);
