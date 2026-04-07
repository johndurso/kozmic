"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

// Replace with your actual Formspree endpoint
const FORMSPREE_URL = "https://formspree.io/f/xlgoazzv";

const services = [
  {
    category: "Woodwinds",
    items: [
      "Saxophone (Beginner to Advanced)",
      "Doubling for Saxophonists (Clarinet and Flute)",
    ],
  },
  {
    category: "Composition & Theory",
    items: ["Music Composition and Production", "Music Theory"],
  },
];

export default function HirePage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="bg-cobalt pt-28">
      <div className="section-wrapper max-w-2xl">
        {/* Header */}
        <h1 className="heading-lordish text-5xl sm:text-6xl mb-2">
          Hire Me
        </h1>
        <p className="text-pink/50 text-xs tracking-widest font-built uppercase mb-2">
          Or just say hi I guess…
        </p>

        <div className="divider" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — Info */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="heading-lordish text-3xl mb-4">
                Let&apos;s Make Sounds Together!
              </h2>
              <p className="text-pink/70 text-sm font-built leading-relaxed tracking-wide mb-4">
                Fill out the form to inquire about lessons and commissions.
              </p>
              <p className="text-pink/60 text-sm font-built leading-relaxed tracking-wide">
                Currently, my space for commissions is limited, but I am always
                interested in discussing any sort of projects my expertise can
                be helpful with. High priority goes to collaborative works
                and/or electronic/electroacoustic music.
              </p>
            </div>

            {/* Lessons */}
            <div>
              <h3 className="font-lordish text-teal text-2xl mb-4 border-l-2 border-teal pl-4">
                Private Instruction
              </h3>
              {services.map((s) => (
                <div key={s.category} className="mb-4">
                  <p className="text-pink/40 text-xs tracking-widest font-built uppercase mb-2">
                    {s.category}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="text-pink/70 text-sm font-built flex items-start gap-2"
                      >
                        <span className="text-teal mt-1">◆</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Lesson details */}
            <div className="card flex flex-col gap-3">
              <h3 className="font-lordish text-pink text-xl">Lesson Details</h3>
              {[
                "60 minutes in duration",
                "Complimentary 30-minute introductory lesson for all new students",
                "In person OR via Zoom / teleconferencing",
                "Payment: Cash, Check, or PayPal",
              ].map((detail) => (
                <p
                  key={detail}
                  className="text-pink/60 text-xs font-built tracking-wide flex items-start gap-2"
                >
                  <span className="text-teal mt-0.5">◆</span>
                  {detail}
                </p>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {status === "success" ? (
              <div className="card flex flex-col items-center text-center gap-4 py-16">
                <CheckCircle size={48} className="text-teal" />
                <h3 className="font-lordish text-pink text-3xl">
                  Message Sent!
                </h3>
                <p className="text-pink/60 text-sm font-built tracking-wide">
                  Thanks for reaching out. I&apos;ll be in touch soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="link-pill mt-4"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {[
                  { name: "name", label: "Your Name", type: "text" },
                  { name: "email", label: "Email Address", type: "email" },
                  { name: "phone", label: "Phone (optional)", type: "tel" },
                ].map(({ name, label, type }) => (
                  <div key={name} className="flex flex-col gap-1">
                    <label
                      htmlFor={name}
                      className="text-xs tracking-widest text-pink/50 font-built uppercase"
                    >
                      {label}
                    </label>
                    <input
                      id={name}
                      name={name}
                      type={type}
                      required={name !== "phone"}
                      className="bg-transparent border border-pink/30 focus:border-pink/70
                                 text-pink text-sm font-built tracking-wide px-4 py-3
                                 outline-none transition-colors placeholder:text-pink/20"
                      placeholder={label}
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="interest"
                    className="text-xs tracking-widest text-pink/50 font-built uppercase"
                  >
                    I&apos;m interested in…
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    required
                    className="bg-cobalt border border-pink/30 focus:border-pink/70
                               text-pink text-sm font-built tracking-wide px-4 py-3
                               outline-none transition-colors"
                  >
                    <option value="">Select an option</option>
                    <option value="commission">Commission / Composition</option>
                    <option value="lessons-sax">Saxophone Lessons</option>
                    <option value="lessons-doubling">Doubling Lessons</option>
                    <option value="lessons-theory">
                      Music Theory / Composition Lessons
                    </option>
                    <option value="performance">Performance Booking</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="other">Other / Just Saying Hi</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="message"
                    className="text-xs tracking-widest text-pink/50 font-built uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="bg-transparent border border-pink/30 focus:border-pink/70
                               text-pink text-sm font-built tracking-wide px-4 py-3
                               outline-none transition-colors resize-none placeholder:text-pink/20"
                    placeholder="Tell me about your project, questions, or just say hello…"
                  />
                </div>

                {status === "error" && (
                  <p className="text-red-400 text-xs font-built tracking-widest">
                    Something went wrong. Please try again or email directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex items-center justify-center gap-3 bg-teal hover:bg-teal/80
                             text-cobalt font-built tracking-widest uppercase text-sm
                             px-8 py-4 transition-colors disabled:opacity-50"
                >
                  {status === "loading" ? (
                    "Sending…"
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}