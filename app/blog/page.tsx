import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { posts } from "@/lib/posts";

export default function BlogPage() {
  return (
    <div className="bg-cobalt pt-28">
      <div className="section-wrapper max-w-2xl">
        <h1 className="heading-lordish text-5xl sm:text-6xl mb-2">
          External Monologues
        </h1>
        <p className="text-pink/50 text-xs tracking-widest font-built uppercase mb-12">
          Thoughts, process, and the occasional rant
        </p>

        <div className="divider" />

        <div className="flex flex-col gap-8">
          {posts.map((post) => (
            <article key={post.slug} className="card group">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-pink/40 text-xs tracking-widest font-built uppercase">
                  {post.date}
                </span>
                <span className="w-px h-3 bg-pink/20" />
                <span className="text-teal text-xs tracking-widest font-built uppercase">
                  {post.category}
                </span>
              </div>

              <h2 className="heading-lordish text-3xl sm:text-4xl mb-4 group-hover:text-teal transition-colors duration-200">
                {post.title}
              </h2>

              <p className="text-pink/60 text-sm font-built leading-relaxed tracking-wide mb-6 max-w-2xl">
                {post.excerpt}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-xs tracking-widest text-teal font-built uppercase hover:text-pink transition-colors duration-200"
              >
                Read full post <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}