import Link from "next/link";
import { ExternalLink, ShoppingBag, Mail } from "lucide-react";

/* ─── Replace "#" with real URLs ─── */
const stageMusic = {
  large: [
    { title: "Symphony No. 1 in Teal", href: "#" },
    { title: "Concerto for Alto Saxophone", href: "#" },
    { title: "Overture: The Infinite Now", href: "#" },
  ],
  chamber: [
    { title: "String Quartet No. 2", href: "#" },
    { title: "Wind Quintet: Drift", href: "#" },
    { title: "Trio for Sax, Violin & Piano", href: "#" },
  ],
  electroacoustic: [
    { title: "Spectral Drift", href: "#" },
    { title: "Urban Pastoral", href: "#" },
    { title: "Resonance Fields", href: "#" },
  ],
  fixedMedia: [
    { title: "Ambient Suite No. 1", href: "#" },
    { title: "Tape Study: Detroit", href: "#" },
    { title: "Noise Canvas", href: "#" },
  ],
  other: [
    { title: "Jazz Improvisation Suite", href: "#" },
    { title: "Soul Arrangements Vol. 1", href: "#" },
    { title: "Experimental Sketches", href: "#" },
  ],
};

const danceMedia = [
  { title: "Movement Score I", href: "#" },
  { title: "Choreographic Study: Water", href: "#" },
  { title: "Film Score: Unnamed Project", href: "#" },
];

// Replace with your real SoundCloud embed src
const SOUNDCLOUD_EMBED =
  "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/kameron-sheffield&color=%23327186&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true";

function MusicLink({ title, href }: { title: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between group border-b border-pink/10 py-3 hover:border-pink/40 transition-colors"
    >
      <span className="text-pink/80 text-sm font-built tracking-wide group-hover:text-pink transition-colors">
        {title}
      </span>
      <ExternalLink
        size={14}
        className="text-pink/30 group-hover:text-teal transition-colors flex-shrink-0"
      />
    </a>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-10">
      <h3 className="font-lordish text-teal text-2xl mb-4 border-l-2 border-teal pl-4">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function MusicPage() {
  return (
    <div className="bg-cobalt pt-28">
      <div className="section-wrapper max-w-2xl">
        {/* Page header */}
        <h1 className="heading-lordish text-5xl sm:text-6xl mb-4">My Music</h1>
        <p className="text-pink/60 text-sm font-built tracking-widest leading-relaxed mb-4 max-w-xl">
          Scores and parts are available to purchase at my{" "}
          <a
            href="https://kamsheff.bigcartel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal underline underline-offset-2 hover:text-pink transition-colors inline-flex items-center gap-1"
          >
            Online Store <ShoppingBag size={12} />
          </a>
          . If you don&apos;t find a score for a piece you&apos;re interested
          in, please fill out my{" "}
          <Link
            href="/hire"
            className="text-teal underline underline-offset-2 hover:text-pink transition-colors inline-flex items-center gap-1"
          >
            Contact Form <Mail size={12} />
          </Link>
          .
        </p>

        <div className="divider" />

        {/* ── Music for the Stage ── */}
        <h2 className="heading-lordish text-3xl sm:text-4xl mb-8">
          Music for the Stage
        </h2>

        <Section title="Large Works">
          {stageMusic.large.map((item) => (
            <MusicLink key={item.title} {...item} />
          ))}
        </Section>

        <Section title="Chamber Music">
          {stageMusic.chamber.map((item) => (
            <MusicLink key={item.title} {...item} />
          ))}
        </Section>

        <Section title="Electroacoustic">
          {stageMusic.electroacoustic.map((item) => (
            <MusicLink key={item.title} {...item} />
          ))}
        </Section>

        <Section title="Fixed Media">
          {stageMusic.fixedMedia.map((item) => (
            <MusicLink key={item.title} {...item} />
          ))}
        </Section>

        <Section title="Other Genres">
          {stageMusic.other.map((item) => (
            <MusicLink key={item.title} {...item} />
          ))}
        </Section>

        <div className="divider" />

        {/* ── Music for Dance and Media ── */}
        <h2 className="heading-lordish text-3xl sm:text-4xl mb-8">
          Music for Dance and Media
        </h2>

        {/* SoundCloud embed */}
        <div className="mb-8 border border-pink/20 overflow-hidden">
          <iframe
            width="100%"
            height="166"
            scrolling="no"
            allow="autoplay"
            src={SOUNDCLOUD_EMBED}
            className="block"
          />
        </div>

        <Section title="Works">
          {danceMedia.map((item) => (
            <MusicLink key={item.title} {...item} />
          ))}
        </Section>
      </div>
    </div>
  );
}