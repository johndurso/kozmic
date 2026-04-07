import CalendarEmbed from "@/components/CalendarEmbed";
import { CalendarDays } from "lucide-react";

export default function CalendarPage() {
  return (
    <div className="bg-cobalt pt-28">
      <div className="section-wrapper max-w-2xl">
        <div className="flex items-center gap-4 mb-4">
          <CalendarDays size={32} className="text-teal" />
          <h1 className="heading-lordish text-5xl sm:text-6xl">
            Performance Calendar
          </h1>
        </div>
        <p className="text-pink/50 text-xs tracking-widest font-built uppercase mb-12">
          Upcoming shows and events
        </p>

        <div className="divider" />

        <CalendarEmbed />

        <div className="mt-16 card text-center">
          <p className="text-pink/50 text-sm font-built tracking-widest">
            Want to book Kameron for your event?
          </p>
          <a
            href="/hire"
            className="link-pill mt-4 inline-block"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}