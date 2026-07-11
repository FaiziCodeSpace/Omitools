import Link from "next/link";

export default function BlogCard({ post }: { post: BlogPostSummary }) {
  return (
    <article className="blog-card">
      <p className="blog-card-date">
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </time>
      </p>
      <h2 className="blog-card-title">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="blog-card-excerpt">{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`} className="blog-card-link">
        Read more →
      </Link>
    </article>
  );
}

export interface BlogPostSummary {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
}
