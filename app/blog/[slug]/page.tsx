import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { posts, getPostBySlug } from "@/lib/posts";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

// Generates all static routes at build time
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

// Dynamic metadata per post
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Kozmic Music`,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const paragraphs = post.body.split("\n\n").filter(Boolean);

  return (
    <div className="bg-cobalt pt-28">
      <div className="section-wrapper max-w-3xl">

        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs tracking-widest text-pink/40 font-built uppercase hover:text-pink transition-colors duration-200 mb-12"
        >
          <ArrowLeft size={14} /> All Monologues
        </Link>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-pink/40 text-xs tracking-widest font-built uppercase">
            {post.date}
          </span>
          <span className="w-px h-3 bg-pink/20" />
          <span className="text-teal text-xs tracking-widest font-built uppercase">
            {post.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="heading-lordish text-5xl sm:text-6xl mb-12">
          {post.title}
        </h1>

        <div className="divider" />

        {/* Body */}
        <div className="flex flex-col gap-6">
          {paragraphs.map((para, i) => (
            <p
              key={i}
              className="text-pink/80 text-base font-built leading-loose tracking-wide"
            >
              {para}
            </p>
          ))}
        </div>

        <div className="divider" />

        {/* Footer nav */}
        <div className="flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs tracking-widest text-pink/40 font-built uppercase hover:text-pink transition-colors duration-200"
          >
            <ArrowLeft size={14} /> All Monologues
          </Link>
          <Link
            href="/hire"
            className="link-pill"
          >
            Get in Touch
          </Link>
        </div>

      </div>
    </div>
  );
}