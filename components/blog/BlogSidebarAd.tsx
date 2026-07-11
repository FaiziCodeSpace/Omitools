import AdSlot from "@/components/ads/AdSlot";

export default function BlogSidebarAd() {
  return (
    <aside className="blog-sidebar" aria-label="Sponsored">
      <AdSlot slotId={process.env.NEXT_PUBLIC_AD_SLOT_BLOG_SIDEBAR} className="ad-slot-sidebar" format="vertical" />
    </aside>
  );
}
