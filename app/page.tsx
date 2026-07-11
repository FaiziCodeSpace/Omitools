import Link from "next/link";
import AdSlot from "@/components/ads/AdSlot";
import { TOTAL_FORMAT_COUNT, FORMAT_GROUPS } from "@/lib/formats/formatMap";

const FEATURES = [
  { icon: "🔒", title: "100% private", text: "Every conversion happens in your browser. Files never touch a server." },
  { icon: "⚡", title: "No waiting on uploads", text: "No upload, no queue. Processing starts the instant you drop a file." },
  { icon: "🧩", title: `${TOTAL_FORMAT_COUNT}+ formats`, text: "Images, video, audio, documents, archives, fonts, 3D and more." },
  { icon: "🆓", title: "Free, no signup", text: "No account, no watermark, no per-file limit on the core converter." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>
            Convert any file, <span className="hero-accent">right in your browser</span>
          </h1>
          <p>
            Images, video, audio, and documents across {TOTAL_FORMAT_COUNT}+ formats. Nothing is ever uploaded,
            conversion runs locally on your device.
          </p>
          <div className="hero-actions">
            <Link href="/converter" className="btn btn-primary">
              Start converting
            </Link>
            <Link href="/formats" className="btn btn-ghost">
              Browse supported formats
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <span className="hero-stat-number">{TOTAL_FORMAT_COUNT}+</span>
              <span className="hero-stat-label">Formats</span>
            </div>
            <div>
              <span className="hero-stat-number">{FORMAT_GROUPS.length}</span>
              <span className="hero-stat-label">Categories</span>
            </div>
            <div>
              <span className="hero-stat-number">0</span>
              <span className="hero-stat-label">Files uploaded</span>
            </div>
          </div>
        </div>
      </section>

      <AdSlot slotId={process.env.NEXT_PUBLIC_AD_SLOT_HOME_TOP} className="ad-slot-home-top" />

      <section aria-labelledby="features-heading">
        <div className="container">
          <div className="section-heading">
            <h2 id="features-heading">Why use a browser-based converter</h2>
            <p>No installs, no accounts, and your files stay exactly where they started: on your device.</p>
          </div>
          <div className="feature-grid">
            {FEATURES.map((f) => (
              <div className="feature-card" key={f.title}>
                <span className="feature-icon" aria-hidden="true">
                  {f.icon}
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdSlot slotId={process.env.NEXT_PUBLIC_AD_SLOT_HOME_MIDDLE} className="ad-slot-home-middle" />

      <section aria-labelledby="categories-heading">
        <div className="container">
          <div className="section-heading">
            <h2 id="categories-heading">Every category, one converter</h2>
            <p>From everyday photos and videos to fonts, CAD models, and GIS data.</p>
          </div>
          <div className="feature-grid">
            {FORMAT_GROUPS.map((group) => (
              <Link href="/formats" className="feature-card" key={group.id}>
                <h3>{group.label}</h3>
                <p>{group.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
