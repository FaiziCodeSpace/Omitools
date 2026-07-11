import type { Metadata } from "next";
import BlogCard from "@/components/blog/BlogCard";
import BlogSidebarAd from "@/components/blog/BlogSidebarAd";
import AdSlot from "@/components/ads/AdSlot";
import { buildMetadata } from "@/lib/seo/metadata";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Guides on file formats, conversion, and getting the most out of your images, video, audio and documents.",
  path: "/blog",
  keywords: ["file format guides", "conversion tips", "file format blog"],
});

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="container" style={{ paddingTop: "var(--space-5)", paddingBottom: "var(--space-5)" }}>
      <div className="section-heading">
        <h1>Blog</h1>
        <p>Practical guides on file formats and conversion.</p>
      </div>

      <div className="blog-layout">
        <div className="blog-list">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <BlogSidebarAd />
      </div>

      <AdSlot slotId={process.env.NEXT_PUBLIC_AD_SLOT_BLOG_FOOTER} className="ad-slot-blog-footer" />
    </div>
  );
}
