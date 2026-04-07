import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-cobalt pt-28 min-h-screen">
      <div className="section-wrapper text-center">
        <h1 className="heading-lordish text-6xl mb-4">404</h1>
        <p className="text-pink/50 text-sm font-built tracking-widest uppercase mb-8">
          Post not found
        </p>
        <Link href="/blog" className="link-pill">
          Back to Monologues
        </Link>
      </div>
    </div>
  );
}