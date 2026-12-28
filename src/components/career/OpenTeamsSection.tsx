"use client";

import {
  useState,
  useEffect,
  useRef,
  type FormEvent,
  type ChangeEvent,
} from "react";
import Heading from "../utils/Heading";
import { useCareerStore } from "@/store/useCareerStore";
import { info_data } from "@/data/info";

const MAX_RESUME_SIZE = 25 * 1024 * 1024; // 25MB (matches backend MAX_PDF_SIZE)

export default function OpenTeamsSection() {
  const {
    publicVacancies,
    isLoadingPublicVacancies,
    publicVacanciesError,
    fetchPublicVacancies,
    submitCareerApplication,
    isSubmitting,
  } = useCareerStore();

  const [expandedVacancyId, setExpandedVacancyId] = useState<string | null>(
    null
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedVacancyId, setSelectedVacancyId] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedTeamTitle, setSubmittedTeamTitle] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    void fetchPublicVacancies();
  }, [fetchPublicVacancies]);

  const effectiveSelectedVacancyId =
    publicVacancies.some((v) => v.id === selectedVacancyId)
      ? selectedVacancyId
      : "";

  const handleToggleTeam = (vacancyId: string) => {
    setExpandedVacancyId((prev) => (prev === vacancyId ? null : vacancyId));
    setSelectedVacancyId(vacancyId);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setResumeFile(null);
      return;
    }

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setFormError("Only PDF resume files are allowed.");
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > MAX_RESUME_SIZE) {
      setFormError("Resume file size must be less than 25MB.");
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setFormError(null);
    setResumeFile(file);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setFormError("Please enter your full name.");
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (!effectiveSelectedVacancyId) {
      setFormError("Please select an open team.");
      return;
    }

    if (!resumeFile) {
      setFormError("Please upload your resume in PDF format.");
      return;
    }

    setFormError(null);

    const formData = new FormData();
    formData.append("name", trimmedName);
    formData.append("email", trimmedEmail);
    formData.append("vacancy", effectiveSelectedVacancyId);
    formData.append("resume", resumeFile);

    const res = await submitCareerApplication(formData);
    if (!res.success) {
      setFormError(
        res.message || "Unable to submit application. Please try again."
      );
      return;
    }

    const matchedVacancy = publicVacancies.find(
      (v) => v.id === effectiveSelectedVacancyId
    );
    setSubmittedTeamTitle(matchedVacancy?.title || "the selected team");
    setIsSubmitted(true);
    setFullName("");
    setEmail("");
    setSelectedVacancyId("");
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const hasActiveVacancies = publicVacancies.length > 0;

  return (
    <section className="w-full py-6 pb-16 sm:py-8 sm:pb-20 lg:py-14 lg:pb-24">
      <div className="max-w-width mx-auto px-4 sm:px-6 lg:px-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Open Teams List */}
          <div className="space-y-6 lg:col-span-7 xl:col-span-8">
            <Heading firstText="Open teams." />

            {isLoadingPublicVacancies ? (
              <div className="divide-y divide-black/15 border-t border-b border-black/15">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4 py-5 animate-pulse"
                  >
                    <div className="h-6 w-48 rounded bg-beige/70" />
                    <div className="h-7 w-28 rounded-full bg-beige/70" />
                  </div>
                ))}
              </div>
            ) : publicVacanciesError ? (
              <div className="rounded-2xl border border-black/15 bg-cream/60 p-6 text-sm text-brown flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <span>{publicVacanciesError}</span>
                <button
                  type="button"
                  onClick={() => void fetchPublicVacancies()}
                  className="w-fit cursor-pointer rounded-full bg-black px-4 py-2 text-xs font-semibold text-yellow transition-opacity hover:opacity-90"
                >
                  Try again
                </button>
              </div>
            ) : !hasActiveVacancies ? (
              <div className="rounded-2xl border border-black/15 bg-cream/60 p-6 text-sm text-brown">
                No open vacancies right now. Please check back soon.
              </div>
            ) : (
              <div className="divide-y divide-black/15 border-t border-b border-black/15">
                {publicVacancies.map((team) => {
                  const isOpen = expandedVacancyId === team.id;
                  return (
                    <div key={team.id} className="py-4 sm:py-5">
                      <button
                        type="button"
                        onClick={() => handleToggleTeam(team.id)}
                        className="flex w-full cursor-pointer flex-col items-start gap-2.5 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <span className="font-unbounded text-[20px] sm:text-[24px] font-semibold text-black">
                          {team.title}
                        </span>

                        <div className="flex w-full items-center justify-between gap-2.5 sm:w-auto sm:shrink-0 sm:justify-end sm:gap-3">
                          {team.locations.length > 0 && (
                            <span className="rounded-full border border-black/25 bg-white px-3 py-1 text-[12px] sm:text-[14px] font-medium text-brown">
                              {team.locations.map((loc) => loc.city).join(" · ")}
                            </span>
                          )}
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
                        <p className="mt-3 w-full text-sm leading-relaxed text-brown">
                          {team.summary}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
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
                      Thanks for applying for {submittedTeamTitle}. Our team
                      will get back to you shortly.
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
              ) : !isLoadingPublicVacancies && !hasActiveVacancies ? (
                <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4 text-xs leading-relaxed text-white/75">
                  Applications are currently paused while no active roles are
                  listed. Please check back soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  {formError && (
                    <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2.5 text-xs font-medium text-rose-200">
                      {formError}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-full-name"
                      className="block text-[12px] font-medium text-white/75"
                    >
                      Full name
                    </label>
                    <input
                      id="career-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-brown/45 focus:outline-none focus:ring-2 focus:ring-yellow disabled:opacity-60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-email"
                      className="block text-[12px] font-medium text-white/75"
                    >
                      Email
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSubmitting}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-brown/45 focus:outline-none focus:ring-2 focus:ring-yellow disabled:opacity-60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-team"
                      className="block text-[12px] font-medium text-white/75"
                    >
                      Team
                    </label>
                    <div className="relative">
                      <select
                        id="career-team"
                        required
                        value={effectiveSelectedVacancyId}
                        onChange={(e) => setSelectedVacancyId(e.target.value)}
                        disabled={isSubmitting || !hasActiveVacancies}
                        className="w-full appearance-none rounded-xl bg-white px-3.5 py-2.5 pr-9 text-sm text-black focus:outline-none focus:ring-2 focus:ring-yellow disabled:opacity-60"
                      >
                        <option value="">Select a team</option>
                        {publicVacancies.map((team) => (
                          <option key={team.id} value={team.id}>
                            {team.title}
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
                      className="block text-[12px] font-medium text-white/75"
                    >
                      Resume (PDF)
                    </label>
                    <label
                      htmlFor="career-resume"
                      className="flex cursor-pointer items-center justify-between rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white/80 transition-colors hover:bg-white/15"
                    >
                      <span className="truncate">
                        {resumeFile ? resumeFile.name : "Upload PDF resume"}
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
                        ref={fileInputRef}
                        id="career-resume"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handleFileChange}
                        disabled={isSubmitting}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !hasActiveVacancies}
                    className="mt-1 w-full cursor-pointer rounded-xl bg-yellow px-4 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Submitting..." : "Send application"}
                  </button>

                  <p className="text-[13px] text-white/55">
                    Or mail us at{" "}
                    <a
                      href={`mailto:${info_data.email}`}
                      className="hover:text-white/75 transition-color"
                    >{info_data.email}</a>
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
