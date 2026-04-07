import Link from "next/link";
import Image from "next/image";
import SocialIcon from "@/components/SocialIcon";
import { posts } from "@/lib/posts";
import {
  Music2,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const recentPosts = [...posts]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 3);

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/KozmicWithAK/",
    icon: <SocialIcon name="facebook" size={20} />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/kamkozmic/",
    icon: <SocialIcon name="instagram" size={20} />,
  },
  {
    label: "SoundCloud — KozmicMusic",
    href: "https://soundcloud.com/kameron-sheffield",
    icon: <Music2 size={20} />,
  },
  {
    label: "SoundCloud — Kozmic2sic",
    href: "https://soundcloud.com/kameron-sheffield2",
    icon: <Music2 size={20} />,
  },
];

const elements = [
  {
    word: "Meraki",
    lang: "Greek",
    meaning: "soul, passion, genuineness",
  },
  {
    word: "Duende",
    lang: "Spanish",
    meaning: "expression, connection, storytelling",
  },
  {
    word: "Épater le Bourgeois",
    lang: "French",
    meaning: "progress, forward momentum, shock value",
  },
  {
    word: "Sisu",
    lang: "Finnish",
    meaning: "resilience through struggle",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-cobalt px-6">
        {/* Subtle teal radial glow */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 60%, #327186 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center gap-8 max-w-3xl">
          <Image
            src="/images/pink-blue-3d-logo.png"
            alt="Kozmic Music"
            width={420}
            height={145}
            className="w-72 sm:w-96 md:w-[420px] h-auto"
            priority
          />

          <p className="text-pink/70 text-xs sm:text-sm tracking-[0.3em] font-built uppercase">
            Kameron Sheffield · Saxophonist &amp; Composer · Detroit, USA
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-4">
            <Link href="/music" className="link-pill">
              My Music
            </Link>
            <Link href="/listen-watch" className="link-pill">
              Listen / Watch
            </Link>
            <Link href="/hire" className="link-pill">
              Hire Me
            </Link>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-10 bg-pink/30" />
          <span className="text-pink/30 text-xs tracking-widest font-built uppercase">
            Scroll
          </span>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="bg-cobalt">
        <div className="section-wrapper">
          <h2 className="heading-lordish text-4xl sm:text-5xl mb-10">
            Hello, hello, hello!
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="flex flex-col gap-6 text-pink/80 text-sm leading-relaxed tracking-wide font-built">
              <p>
                KozmicMusic is the home for all of the artistic projects I
                create, produce, or am otherwise involved in. Obviously, music
                is the focus, but you&apos;ll also find photos, video projects,
                and some of my writings.
              </p>
              <p>
                I am a multi-instrumentalist, composer, and collaborative artist
                who specializes in creating works with an emphasis on{" "}
                <em>affect</em> and <em>atmosphere</em>. My focus is to create
                pieces with a level of detail that allows audiences to be
                transported to places both familiar and unknown. This includes
                recording and manipulating everyday sounds and ambiance that
                then invoke a sense of pastiche and nostalgia.
              </p>
              <p className="text-pink/50 italic">Bear with me while I get weird here…</p>
              <p>
                Consider the zeitgeist for a moment. As human beings, we are all
                connected by a set of universal experiences — of course, we
                don&apos;t all live through the same lives and level of
                experience, but the commonalities usually far outweigh the
                differences. My goal is to locate and resonate with these common
                points because, in the end, humans are the same energy contained
                in different wrappers.
              </p>
              <p className="text-pink/50 italic">Rant over.</p>
              <p className="text-pink/60 text-xs">
                Major training: University of Missouri—Kansas City (BM,
                Composition ℅ &apos;19) · Interlochen Arts Academy (Saxophone
                Major, ℅ &apos;14)
              </p>
            </div>

            {/* 4 Elements */}
            <div className="flex flex-col gap-4">
              <h3 className="heading-lordish text-2xl mb-2">
                4 Elements of My Process
              </h3>
              {elements.map((el) => (
                <div key={el.word} className="card">
                  <p className="font-lordish text-teal text-2xl leading-tight mb-1">
                    {el.word}
                  </p>
                  <p className="text-pink/40 text-xs tracking-widest font-built uppercase mb-1">
                    {el.lang}
                  </p>
                  <p className="text-pink/70 text-sm font-built tracking-wide">
                    {el.meaning}
                  </p>
                </div>
              ))}
              <p className="text-pink/40 text-xs tracking-widest font-built leading-relaxed mt-2">
                These words were chosen from different languages because their
                meaning transcends their translation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider max-w-5xl mx-auto px-6" />

      {/* ── WHAT'S NEW ── */}
      <section id="whats-new" className="bg-cobalt">
        <div className="section-wrapper">
          <h2 className="heading-lordish text-4xl sm:text-5xl mb-10">
            What&apos;s New
          </h2>

          {/* Recent Blog Posts */}
          <div className="mb-14">
            <h3 className="text-xs tracking-widest text-pink/40 uppercase font-built mb-6">
              Recent Monologues
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="card group flex flex-col gap-3 hover:border-pink/60 transition-colors"
                >
                  <p className="text-pink/40 text-xs tracking-widest font-built uppercase">
                    {post.date}
                  </p>
                  <h4 className="font-lordish text-pink text-xl leading-tight group-hover:text-teal transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-pink/60 text-sm font-built leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <span className="text-xs tracking-widest text-teal font-built uppercase flex items-center gap-1">
                    Read more <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/blog" className="link-pill">
                All Monologues
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xs tracking-widest text-pink/40 uppercase font-built mb-6">
              Find Me Online
            </h3>
            <div className="flex flex-wrap gap-4">
              {socials.map(({ label, href, icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card flex items-center gap-3 hover:border-pink/60 transition-colors cursor-pointer"
                >
                  <span className="text-teal">{icon}</span>
                  <span className="text-pink/70 text-xs tracking-widest font-built uppercase hover:text-pink transition-colors">
                    {label}
                  </span>
                  <ExternalLink size={12} className="text-pink/30" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}