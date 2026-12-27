import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

// Rendered inside [lang]/layout. Bilingual because not-found has no params.
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 text-center">
      <Logo sub="Engineering" />
      <p className="tech-label text-forge">Error 404 · त्रुटि 404</p>
      <h1 className="text-display-lg font-bold">This part isn&apos;t in the workshop.</h1>
      <p className="text-muted">यह पेज वर्कशॉप में नहीं मिला।</p>
      <div className="flex gap-3">
        <Link href="/en" className="inline-flex min-h-12 items-center bg-forge px-6 font-mono text-xs font-bold tracking-[0.14em] text-bg uppercase hover:bg-ink">
          Back to home
        </Link>
        <Link href="/hi" className="inline-flex min-h-12 items-center border border-line-strong px-6 text-sm hover:border-ink">
          होम पर जाएँ
        </Link>
      </div>
    </main>
  );
}
