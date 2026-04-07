import Link from "next/link";
import Image from "next/image";
import { Music2 } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/KozmicWithAK/",
    icon: <SocialIcon name="facebook" size={18} />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/kamkozmic/",
    icon: <SocialIcon name="instagram" size={18} />,
  },
  {
    label: "SoundCloud — KozmicMusic",
    href: "https://soundcloud.com/kameron-sheffield",
    icon: <Music2 size={18} />,
  },
  {
    label: "SoundCloud — Kozmic2sic",
    href: "https://soundcloud.com/kameron-sheffield2",
    icon: <Music2 size={18} />,
  },
];

export default function Footer() {
  return (
    <footer className="bg-cobalt border-t border-pink/20 py-14">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4 items-start">
          <Image
            src="/images/pink-blue-3d-logo.png"
            alt="Kozmic Music"
            width={150}
            height={52}
            className="h-12 w-auto object-contain"
          />
          <p className="text-pink/50 text-xs tracking-widest leading-relaxed font-built uppercase">
            Kozmic Music Detroit USA
          </p>
        </div>

        {/* Quick links */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs tracking-widest text-pink/40 uppercase font-built mb-1">
            Navigate
          </h3>
          {[
            { href: "/music", label: "My Music" },
            { href: "/listen-watch", label: "Listen / Watch" },
            { href: "/blog", label: "Monologues" },
            { href: "/calendar", label: "Calendar" },
            { href: "/hire", label: "Hire Me" },
            {
              href: "https://kamsheff.bigcartel.com",
              label: "Buy Stuff",
              external: true,
            },
          ].map(({ href, label, external }) =>
            external ? (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-widest text-pink/60 hover:text-pink uppercase font-built transition-colors"
              >
                {label}
              </a>
            ) : (
              <Link
                key={href}
                href={href}
                className="text-xs tracking-widest text-pink/60 hover:text-pink uppercase font-built transition-colors"
              >
                {label}
              </Link>
            )
          )}
        </div>

        {/* Socials */}
        <div className="flex flex-col gap-3">
          <h3 className="text-xs tracking-widest text-pink/40 uppercase font-built mb-1">
            Connect
          </h3>
          {socials.map(({ label, href, icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs tracking-widest text-pink/60 hover:text-pink uppercase font-built transition-colors"
            >
              {icon}
              {label}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-12 pt-6 border-t border-pink/10">
        <p className="text-pink/30 text-xs tracking-widest text-center font-built uppercase">
          © {new Date().getFullYear()} Kozmic Music · Kameron Sheffield · All
          Rights Reserved
        </p>
      </div>
    </footer>
  );
}