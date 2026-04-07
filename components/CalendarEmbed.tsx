"use client";

import { useEffect, useState } from "react";
import { CalendarDays, MapPin, Clock, ExternalLink } from "lucide-react";

interface Show {
  date: string;
  time: string;
  event: string;
  venue: string;
  city: string;
  tickets: string;
}

// Correctly parses a single CSV row, respecting quoted fields that contain commas
function parseCSVRow(row: string): string[] {
  const cols: string[] = [];
  let current = "";
  let insideQuotes = false;

  for (let i = 0; i < row.length; i++) {
    const char = row[i];

    if (char === '"') {
      // Handle escaped quotes ("")
      if (insideQuotes && row[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === "," && !insideQuotes) {
      cols.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  cols.push(current.trim());
  return cols;
}

function parseCSV(text: string): Show[] {
  const lines = text.trim().split("\n");
  // Skip the header row
  const [, ...rows] = lines;

  return rows
    .map((row) => {
      const cols = parseCSVRow(row);
      return {
        date:    cols[0] ?? "",
        time:    cols[1] ?? "",
        event:   cols[2] ?? "",
        venue:   cols[3] ?? "",
        city:    cols[4] ?? "",
        tickets: cols[5] ?? "",
      };
    })
    .filter((s) => s.date && s.event);
}

export default function CalendarEmbed() {
  const [shows, setShows] = useState<Show[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/calendar")
      .then((r) => {
        if (!r.ok) throw new Error("Network error");
        return r.text();
      })
      .then((text) => {
        setShows(parseCSV(text));
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <p className="text-pink/50 text-sm tracking-widest font-built animate-pulse">
        Loading calendar…
      </p>
    );

  if (error)
    return (
      <p className="text-pink/50 text-sm tracking-widest font-built">
        Calendar unavailable — please check back soon.
      </p>
    );

  if (shows.length === 0)
    return (
      <div className="card text-center py-16">
        <CalendarDays size={40} className="mx-auto mb-4 text-pink/30" />
        <p className="text-pink/50 text-sm tracking-widest font-built uppercase">
          No upcoming shows scheduled
        </p>
        <p className="text-pink/30 text-xs tracking-widest font-built mt-2 uppercase">
          Check back soon
        </p>
      </div>
    );

  return (
    <div className="flex flex-col gap-4">
      {shows.map((show, i) => (
        <div
          key={i}
          className="card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex items-start gap-4">
            {/* Date badge */}
            <div className="flex flex-col items-center min-w-[56px] border border-pink/30 p-2 text-center">
              <span className="text-xs tracking-widest text-pink/50 font-built uppercase">
                {show.date.split(" ")[0]}
              </span>
              <span className="text-2xl font-lordish text-pink leading-none">
                {show.date.split(" ")[1]?.replace(",", "")}
              </span>
            </div>

            {/* Event details */}
            <div className="flex flex-col gap-1">
              <p className="text-pink font-lordish text-xl leading-tight">
                {show.event}
              </p>
              <p className="text-pink/60 text-xs tracking-widest font-built flex items-center gap-1">
                <MapPin size={12} />
                {show.venue}
                {show.city ? ` · ${show.city}` : ""}
              </p>
              {show.time && (
                <p className="text-pink/60 text-xs tracking-widest font-built flex items-center gap-1">
                  <Clock size={12} />
                  {show.time}
                </p>
              )}
            </div>
          </div>

          {show.tickets && (
            <a
              href={show.tickets}
              target="_blank"
              rel="noopener noreferrer"
              className="link-pill flex items-center gap-2 self-start sm:self-center"
            >
              Tickets <ExternalLink size={12} />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}