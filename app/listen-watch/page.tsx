import ImageSlider from "@/components/ImageSlider";
import { ExternalLink } from "lucide-react";

function MediaLink({ title, href }: { title: string; href: string }) {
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

const composerWorks = [
  { title: "Spectral Drift — Live Premiere", href: "#" },
  { title: "Urban Pastoral (Recording)", href: "#" },
  { title: "String Quartet No. 2 — Full Performance", href: "#" },
];

const performerWorks = [
  { title: "Kameron Sheffield — Live at Detroit Jazz Fest", href: "#" },
  { title: "Duo Recital — UMKC", href: "#" },
  { title: "Interlochen Showcase Performance", href: "#" },
];

const AUDIO_LINK = "https://soundcloud.com/kameron-sheffield";
const VIDEO_LINK = "https://www.youtube.com/@kozmicmusic";

export default function ListenWatchPage() {
  return (
    <div className="bg-cobalt pt-28">
      <div className="section-wrapper max-w-2xl">
        <h1 className="heading-lordish text-5xl sm:text-6xl mb-4">
          Featured Works
        </h1>
        <p className="text-pink/50 text-xs tracking-widest font-built uppercase mb-12">
          Listen · Watch · Explore
        </p>

        <div className="divider" />

        {/* ── Composer ── */}
        <div className="mb-16">
          <h2 className="heading-lordish text-3xl sm:text-4xl mb-2">
            Kameron, the Composer
          </h2>
          <p className="text-pink/40 text-xs tracking-widest font-built uppercase mb-6">
            Original compositions and scores
          </p>
          {composerWorks.map((w) => (
            <MediaLink key={w.title} {...w} />
          ))}
        </div>

        {/* ── Performer ── */}
        <div className="mb-16">
          <h2 className="heading-lordish text-3xl sm:text-4xl mb-2">
            Kameron, the Performer
          </h2>
          <p className="text-pink/40 text-xs tracking-widest font-built uppercase mb-6">
            Live performances and recordings
          </p>
          {performerWorks.map((w) => (
            <MediaLink key={w.title} {...w} />
          ))}
        </div>

        <div className="divider" />

        {/* ── All Media ── */}
        <div className="mb-16">
          <h2 className="heading-lordish text-3xl sm:text-4xl mb-8">
            All Media
          </h2>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href={AUDIO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="link-pill flex items-center gap-2"
            >
              Audio <ExternalLink size={12} />
            </a>
            <a
              href={VIDEO_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="link-pill flex items-center gap-2"
            >
              Video <ExternalLink size={12} />
            </a>
          </div>

          {/* Photo gallery slider */}
          <h3 className="font-lordish text-teal text-2xl mb-4 border-l-2 border-teal pl-4">
            Photo Gallery
          </h3>
          <ImageSlider />
        </div>
      </div>
    </div>
  );
}