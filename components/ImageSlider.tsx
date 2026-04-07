"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Replace src values with your actual photo paths under /public/images/gallery/
const images = [
  { src: "/images/gallery/photo-1.jpg", alt: "Kameron Sheffield performing" },
  { src: "/images/gallery/photo-2.jpg", alt: "Kozmic Music live" },
  { src: "/images/gallery/photo-3.jpg", alt: "Studio session" },
  { src: "/images/gallery/photo-4.jpg", alt: "Saxophone close-up" },
  { src: "/images/gallery/photo-5.jpg", alt: "On stage" },
  { src: "/images/gallery/photo-6.jpg", alt: "Backstage" },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent((prev) => (prev + dir + images.length) % images.length);
      setTimeout(() => setIsAnimating(false), 400);
    },
    [isAnimating]
  );

  // Auto-advance every 5 s
  useEffect(() => {
    const id = setInterval(() => go(1), 5000);
    return () => clearInterval(id);
  }, [go]);

  return (
    <div className="relative w-full aspect-video overflow-hidden bg-cobalt border border-pink/20">
      {images.map((img, i) => (
        <div
          key={img.src}
          className={`absolute inset-0 transition-opacity duration-500 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 80vw"
          />
        </div>
      ))}

      {/* Controls */}
      <button
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-cobalt/70 hover:bg-cobalt
                   text-pink p-2 transition-colors"
        aria-label="Previous"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-cobalt/70 hover:bg-cobalt
                   text-pink p-2 transition-colors"
        aria-label="Next"
      >
        <ChevronRight size={22} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === current ? "bg-pink" : "bg-pink/30"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}