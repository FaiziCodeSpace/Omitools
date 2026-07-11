import Link from "next/link";

export default function Footer() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "Universal Format Converter";
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">{siteName}</p>
          <p className="footer-tagline">Every file, converted in your browser. Nothing ever leaves your device.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer-links">
            <li>
              <Link href="/converter">Converter</Link>
            </li>
            <li>
              <Link href="/formats">Supported formats</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/about">About &amp; privacy</Link>
            </li>
          </ul>
        </nav>

        <p className="footer-copyright">
          © {year} {siteName}. All conversions run locally in your browser.
        </p>
      </div>
    </footer>
  );
}
