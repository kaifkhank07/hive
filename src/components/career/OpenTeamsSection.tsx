"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import Heading from "../utils/Heading";

interface OpenTeam {
  name: string;
  locations: string;
  summary: string;
}

const openTeams: OpenTeam[] = [
  {
    name: "Community & operations",
    locations: "Mumbai · Noida · Ahmedabad",
    summary:
      "Lead day-to-day residence experience, student onboarding, resident events, and property operations.",
  },
  {
    name: "Sales & admissions",
    locations: "Mumbai",
    summary:
      "Guide students and parents through hostel tours, room selection, and admissions across campuses.",
  },
  {
    name: "Marketing & brand",
    locations: "Mumbai",
    summary:
      "Shape The Hive's visual identity, campus activations, social storytelling, and digital campaigns.",
  },
  {
    name: "Food & hospitality",
    locations: "All cities",
    summary:
      "Oversee dining quality, nutrition, hygiene standards, and warm everyday hospitality for residents.",
  },
  {
    name: "Partnerships",
    locations: "Mumbai",
    summary:
      "Build long-term relationships with universities, student clubs, and local lifestyle brands.",
  },
];

export default function OpenTeamsSection() {
  const [expandedTeam, setExpandedTeam] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedTeam, setSelectedTeam] = useState(openTeams[0].name);
  const [resumeName, setResumeName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleToggleTeam = (teamName: string) => {
    setExpandedTeam((prev) => (prev === teamName ? null : teamName));
    setSelectedTeam(teamName);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResumeName(file ? file.name : "");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setIsSubmitted(true);
    setFullName("");
    setEmail("");
    setResumeName("");
  };

  return (
    <section className="w-full py-6 pb-16 sm:py-8 sm:pb-20 lg:py-14 lg:pb-24">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Open Teams List */}
          <div className="space-y-6 lg:col-span-7 xl:col-span-8">
            <Heading firstText="Open teams." />

            <div className="divide-y divide-black/15 border-t border-b border-black/15">
              {openTeams.map((team) => {
                const isOpen = expandedTeam === team.name;
                return (
                  <div key={team.name} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => handleToggleTeam(team.name)}
                      className="flex w-full cursor-pointer flex-col items-start gap-2.5 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="font-unbounded text-[20px] sm:text-[24px] font-semibold text-black">
                        {team.name}
                      </span>

                      <div className="flex w-full items-center justify-between gap-2.5 sm:w-auto sm:shrink-0 sm:justify-end sm:gap-3">
                        <span className="rounded-full border border-black/25 bg-white px-3 py-1 text-[12px] sm:text-[14px] font-medium text-brown">
                          {team.locations}
                        </span>
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-black/30 text-black transition-colors hover:bg-black hover:text-yellow"
                          aria-label={isOpen ? "Collapse team" : "Expand team"}
                        >
                          {isOpen ? (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-3.5 w-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              aria-hidden="true"
                            >
                              <path d="M5 12h14" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-3.5 w-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              aria-hidden="true"
                            >
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                          )}
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <p className="mt-3 max-w-2xl text-[14px] sm:text-[16px] leading-relaxed text-brown">
                        {team.summary}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Apply in a minute Form */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="rounded-[24px] bg-dark-brown p-6 text-white shadow-sm sm:p-7">
              <h3 className="font-unbounded text-lg font-bold text-white sm:text-xl">
                Apply in a minute
              </h3>

              {isSubmitted ? (
                <div className="mt-6 space-y-4 rounded-2xl border border-white/15 bg-white/5 p-5 text-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="mx-auto h-9 w-9 text-yellow"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <div className="space-y-1">
                    <p className="font-unbounded text-sm font-semibold text-white">
                      Application received
                    </p>
                    <p className="text-xs text-white/75">
                      Thanks for applying for {selectedTeam}. Our team will get
                      back to you shortly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="cursor-pointer rounded-xl bg-yellow px-4 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-90"
                  >
                    Submit another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-full-name"
                      className="block text-[11px] font-medium text-white/75"
                    >
                      Full name
                    </label>
                    <input
                      id="career-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-brown/45 focus:outline-none focus:ring-2 focus:ring-yellow"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-email"
                      className="block text-[11px] font-medium text-white/75"
                    >
                      Email
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-brown/45 focus:outline-none focus:ring-2 focus:ring-yellow"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-team"
                      className="block text-[11px] font-medium text-white/75"
                    >
                      Team
                    </label>
                    <div className="relative">
                      <select
                        id="career-team"
                        value={selectedTeam}
                        onChange={(e) => setSelectedTeam(e.target.value)}
                        className="w-full appearance-none rounded-xl bg-white px-3.5 py-2.5 pr-9 text-sm text-black focus:outline-none focus:ring-2 focus:ring-yellow"
                      >
                        {openTeams.map((team) => (
                          <option key={team.name} value={team.name}>
                            {team.name}
                          </option>
                        ))}
                      </select>
                      <svg
                        viewBox="0 0 24 24"
                        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-black/60"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-resume"
                      className="block text-[11px] font-medium text-white/75"
                    >
                      Resume
                    </label>
                    <label
                      htmlFor="career-resume"
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white/80 transition-colors hover:bg-white/15"
                    >
                      <span className="truncate">
                        {resumeName || "Upload a file"}
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 shrink-0 text-white/70"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" x2="12" y1="3" y2="15" />
                      </svg>
                      <input
                        id="career-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="mt-1 w-full cursor-pointer rounded-xl bg-yellow px-4 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
                  >
                    Send application
                  </button>

                  <p className="text-[11px] text-white/55">
                    Takes less than 60 seconds · We reply to every applicant.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
