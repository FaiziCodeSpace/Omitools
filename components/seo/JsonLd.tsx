// A tiny presentational component: it just serializes whatever schema.org
// object it's given into a <script type="application/ld+json"> tag. Keeping
// this generic means every page (home, converter, blog posts, formats) can
// share one implementation instead of hand-rolling <script> tags.
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
