/* Emits one JSON-LD block. Server-rendered, so it is present in the HTML
   Google receives — not injected later by the browser. */
export default function Schema({ data }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
