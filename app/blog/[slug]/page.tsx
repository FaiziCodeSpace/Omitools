import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import BlogSidebarAd from "@/components/blog/BlogSidebarAd";
import { buildMetadata, SITE_URL } from "@/lib/seo/metadata";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import type { BlogBlock } from "@/lib/blog";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: "article",
  });
}

function renderBlock(block: BlogBlock, idx: number) {
  if (block.type === "h2") return <h2 key={idx}>{block.text}</h2>;
  if (block.type === "ul") {
    return (
      <ul key={idx}>
        {block.items?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "ol") {
    return (
      <ol key={idx}>
        {block.items?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ol>
    );
  }
  return <p key={idx}>{block.text}</p>;
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
    ],
  };

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    image: `${SITE_URL}/og-image.png`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <div className="container" style={{ paddingTop: "var(--space-5)", paddingBottom: "var(--space-5)" }}>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={blogPostingSchema} />

      <div className="blog-layout">
        <article className="blog-post">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a> / <a href="/blog">Blog</a> / {post.title}
          </nav>

          <header className="blog-post-header">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </time>
            <h1>{post.title}</h1>
          </header>

          <div className="blog-post-body">{post.body.map(renderBlock)}</div>
        </article>

        <BlogSidebarAd />
      </div>
    </div>
  );
}
