"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  IconGraduation,
  IconPaper,
  IconAward,
  IconDownload,
  IconGithub,
  IconLinkedin,
  IconMail,
  IconChevronRight,
  IconCheck,
} from "@/components/Icons";

export default function HomePage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [transcriptTab, setTranscriptTab] = useState<"en" | "fa">("en");
  const [activeDocumentModal, setActiveDocumentModal] = useState<{
    title: string;
    badge?: string;
    details: string;
    src?: string;
    alt?: string;
    downloadUrl?: string;
    downloadLabel?: string;
    hasDualVersion?: boolean;
    englishSrc?: string;
    englishPdf?: string;
    persianSrc?: string;
    persianPdf?: string;
    englishDownloadLabel?: string;
    persianDownloadLabel?: string;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDocumentModal(null);
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === "p" || e.key === "P")) {
        e.preventDefault();
        window.print();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("reyhane.code@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#fafaf9] text-zinc-900">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": "https://reyhane-code.github.io/#website",
                url: "https://reyhane-code.github.io/",
                name: "Reyhane Javidi Alsaadi — Academic Portfolio",
                inLanguage: "en-US",
                publisher: { "@id": "https://reyhane-code.github.io/#person" },
              },
              {
                "@type": "ProfilePage",
                "@id": "https://reyhane-code.github.io/#profilepage",
                url: "https://reyhane-code.github.io/",
                name: "Reyhane Javidi Alsaadi | Computer Engineering & Software Systems",
                isPartOf: { "@id": "https://reyhane-code.github.io/#website" },
                mainEntity: { "@id": "https://reyhane-code.github.io/#person" },
                primaryImageOfPage: {
                  "@id": "https://reyhane-code.github.io/#portrait",
                },
                inLanguage: "en-US",
              },
              {
                "@type": "Person",
                "@id": "https://reyhane-code.github.io/#person",
                name: "Reyhane Javidi Alsaadi",
                alternateName: ["Reyhane Javidi", "ریحانه جاویدی السعدی"],
                givenName: "Reyhane",
                familyName: "Javidi Alsaadi",
                url: "https://reyhane-code.github.io/",
                mainEntityOfPage: {
                  "@id": "https://reyhane-code.github.io/#profilepage",
                },
                image: { "@id": "https://reyhane-code.github.io/#portrait" },
                email: "mailto:reyhane.code@gmail.com",
                jobTitle: "Computer Engineering Scholar",
                description:
                  "Top 5% Computer Engineering scholar (19.16/20 GPA) interested in Computer Vision, Machine Learning, Efficient Deep Learning, and Full-Stack Software Systems.",
                affiliation: {
                  "@type": "EducationalOrganization",
                  name: "Department of Computer Engineering, Dr. Shariaty Technical University, Tehran",
                },
                alumniOf: {
                  "@type": "EducationalOrganization",
                  name: "Dr. Shariaty Technical University",
                },
                award: [
                  "University Presidential Letter of Commendation (Ref: 5039/202/1615)",
                  "Top 5% Cohort Distinction / Dean's Honor Roll",
                  "Official Teaching Assistantship in Game Development",
                ],
                sameAs: [
                  "https://github.com/reyhane-code",
                  "https://www.linkedin.com/in/reyhane-javidi",
                ],
                knowsAbout: [
                  "Computer Vision",
                  "Machine Learning",
                  "PyTorch",
                  "Next.js",
                  "React",
                  "TypeScript",
                  "NestJS",
                  "PostgreSQL",
                  "Redis",
                  "LaTeX",
                ],
              },
              {
                "@type": "ImageObject",
                "@id": "https://reyhane-code.github.io/#portrait",
                url: "https://reyhane-code.github.io/reyhane-javidi.webp",
                contentUrl: "https://reyhane-code.github.io/reyhane-javidi.webp",
                encodingFormat: "image/webp",
                width: 750,
                height: 1000,
                caption: "Portrait of Reyhane Javidi Alsaadi, Computer Engineering Scholar",
                representativeOfPage: true,
              },
            ],
          }),
        }}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 border-b border-zinc-200/90 bg-[#fafaf9] text-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Bio Details */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-medium tracking-wide">
                <span className="w-2 h-2 bg-[#E30613] rounded-xs" />
                <span>Seeking Funded M.Sc. / Direct-Ph.D. (Fall 2027 / Spring 2028) • B.Sc. Expected Feb 2027</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 font-sans">
                  Reyhane Javidi Alsaadi
                </h1>
                <p className="text-lg sm:text-xl text-zinc-700 font-medium tracking-tight">
                  Computer Engineering Scholar &amp; Software Systems Developer
                </p>
                <p className="text-xs text-zinc-500 font-mono flex items-center space-x-2 pt-0.5">
                  <IconGraduation className="w-4 h-4 text-zinc-600" />
                  <span>Department of Computer Engineering, Dr. Shariaty Technical University, Tehran</span>
                </p>
              </div>

              <p className="text-zinc-700 text-base leading-relaxed max-w-2xl">
                Computer Engineering scholar interested in <strong className="text-zinc-950 font-semibold">Computer Vision</strong>, <strong className="text-zinc-950 font-semibold">Machine Learning</strong>, and <strong className="text-zinc-950 font-semibold">Full-Stack Web Systems</strong>. Rank 1 in cohort, university Teaching Assistant, and recipient of a Presidential Letter of Commendation.
              </p>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1 max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  <a
                    href="/Reyhane_Javidi_Alsaadi_CV.pdf"
                    target="_blank"
                    className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded bg-zinc-950 text-white font-medium text-xs hover:bg-zinc-800 transition-colors shadow-xs text-center"
                  >
                    <IconDownload className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Download CV (PDF)</span>
                  </a>

                  <Link
                    href="/cv"
                    className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded bg-white text-zinc-900 font-medium text-xs hover:bg-zinc-100 border border-zinc-300 hover:border-zinc-950 transition-colors text-center"
                  >
                    <IconPaper className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                    <span className="truncate">View Web CV</span>
                  </Link>

                  <Link
                    href="/projects/"
                    className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded bg-white text-zinc-900 font-medium text-xs hover:bg-zinc-100 border border-zinc-300 hover:border-zinc-950 transition-colors text-center"
                  >
                    <IconChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                    <span className="truncate">Software Projects</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center justify-center space-x-1.5 px-2.5 py-2.5 rounded bg-zinc-100 text-zinc-800 font-mono text-xs hover:bg-zinc-200 border border-zinc-200 transition-colors text-center cursor-pointer"
                    title="Click to copy: reyhane.code@gmail.com"
                  >
                    {copiedEmail ? (
                      <>
                        <IconCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="text-emerald-700 font-sans font-semibold truncate">Email Copied!</span>
                      </>
                    ) : (
                      <>
                        <IconMail className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                        <span className="truncate">reyhane.code@gmail.com</span>
                      </>
                    )}
                  </button>

                  <a
                    href="https://github.com/reyhane-code"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded bg-zinc-100 text-zinc-900 font-medium text-xs hover:bg-zinc-200 border border-zinc-200 transition-colors text-center"
                    title="GitHub: reyhane-code"
                  >
                    <IconGithub className="w-3.5 h-3.5 text-zinc-800 shrink-0" />
                    <span className="truncate">GitHub Profile</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/reyhane-javidi"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded bg-zinc-100 text-zinc-900 font-medium text-xs hover:bg-zinc-200 border border-zinc-200 transition-colors text-center"
                    title="LinkedIn: reyhane-javidi"
                  >
                    <IconLinkedin className="w-3.5 h-3.5 text-[#0A66C2] shrink-0" />
                    <span className="truncate">LinkedIn Profile</span>
                  </a>
                </div>
              </div>

              {/* 4 Core Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-zinc-200 divide-x divide-y sm:divide-y-0 divide-zinc-200 bg-white max-w-2xl shadow-xs mt-4">
                <div className="p-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">B.Sc. GPA</div>
                  <div className="text-xl font-bold text-zinc-950 font-mono mt-0.5">19.16 <span className="text-xs font-normal text-zinc-500">/ 20</span></div>
                  <div className="text-[11px] text-zinc-600 mt-0.5">Rank 1 • Top 5% Distinction</div>
                </div>
                <div className="p-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">A.Sc. GPA</div>
                  <div className="text-xl font-bold text-zinc-950 font-mono mt-0.5">18.96 <span className="text-xs font-normal text-zinc-500">/ 20</span></div>
                  <div className="text-[11px] text-zinc-600 mt-0.5">Rank 1 • Conferred Feb 2024</div>
                </div>
                <div className="p-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">University Honor</div>
                  <div className="text-xl font-bold text-zinc-950 font-mono mt-0.5">Presidential</div>
                  <div className="text-[11px] text-zinc-600 mt-0.5">Commendation Letter</div>
                </div>
                <div className="p-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Academic Service</div>
                  <div className="text-xl font-bold text-zinc-950 font-mono mt-0.5">Teaching Asst.</div>
                  <div className="text-[11px] text-zinc-600 mt-0.5">Game Development</div>
                </div>
              </div>
            </div>

            {/* Profile Picture Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-64 sm:w-72 border border-zinc-200 bg-white p-2.5 shadow-xs">
                <div className="relative overflow-hidden bg-zinc-100 aspect-[4/5]">
                  <picture>
                    <source srcSet="/reyhane-javidi.webp" type="image/webp" />
                    <img
                      src="/reyhane-javidi.jpg"
                      alt="Reyhane Javidi Alsaadi — Computer Engineering Scholar"
                      title="Reyhane Javidi Alsaadi"
                      width={750}
                      height={1000}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </picture>
                </div>
                <div className="p-3 bg-white border-t border-zinc-200 mt-2">
                  <div className="font-bold text-zinc-950 text-sm tracking-tight">Reyhane Javidi Alsaadi</div>
                  <div className="text-xs text-zinc-500 font-mono mt-0.5">Computer Engineering Scholar</div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-zinc-600 pt-2 border-t border-zinc-100">
                    <span>Tehran, IR</span>
                    <span className="text-zinc-950 font-medium">B.Sc. Exp. Feb 2027</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* 01. ACADEMIC & RESEARCH INTERESTS */}
        <section id="research-interests" className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#E30613] rounded-xs" />
              <h2 className="text-xs font-mono font-bold text-zinc-950 uppercase tracking-wider">
                01 // Academic Interests
              </h2>
            </div>
            <span className="text-xs text-zinc-500 font-mono">M.Sc. / Ph.D. Inquiry Areas</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-zinc-200 bg-white p-6 shadow-xs space-y-3">
              <div className="flex items-center space-x-2 border-b border-zinc-100 pb-2">
                <span className="w-2 h-2 rounded-xs bg-zinc-950" />
                <h3 className="font-bold text-zinc-950 text-sm">Computer Vision</h3>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Visual representation learning, image recognition under real-world distribution shifts, and practical vision pipelines built with PyTorch.
              </p>
            </div>

            <div className="border border-zinc-200 bg-white p-6 shadow-xs space-y-3">
              <div className="flex items-center space-x-2 border-b border-zinc-100 pb-2">
                <span className="w-2 h-2 rounded-xs bg-zinc-950" />
                <h3 className="font-bold text-zinc-950 text-sm">Machine Learning &amp; Efficient AI</h3>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Statistical learning methods, model efficiency, and reliable inference under computational and memory constraints.
              </p>
            </div>

            <div className="border border-zinc-200 bg-white p-6 shadow-xs space-y-3">
              <div className="flex items-center space-x-2 border-b border-zinc-100 pb-2">
                <span className="w-2 h-2 rounded-xs bg-zinc-950" />
                <h3 className="font-bold text-zinc-950 text-sm">Distributed Web Systems</h3>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Scalable backend services, relational schema design, caching strategies, and automated CI/CD deployment workflows.
              </p>
            </div>

            <div className="border border-zinc-200 bg-white p-6 shadow-xs space-y-3">
              <div className="flex items-center space-x-2 border-b border-zinc-100 pb-2">
                <span className="w-2 h-2 rounded-xs bg-zinc-950" />
                <h3 className="font-bold text-zinc-950 text-sm">Applied Software Engineering</h3>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Clean system architecture, reproducible engineering workflows, and responsive user-facing web applications.
              </p>
            </div>
          </div>
        </section>

        {/* 02. ACADEMIC EDUCATION & OFFICIAL TRANSCRIPTS */}
        <section id="education" className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#E30613] rounded-xs" />
              <h2 className="text-xs font-mono font-bold text-zinc-950 uppercase tracking-wider">
                02 // Academic Education &amp; Official Transcripts
              </h2>
            </div>
            <span className="text-xs text-zinc-500 font-mono">B.Sc. &amp; A.Sc. Official Records</span>
          </div>

          {/* 1. BACHELOR'S DEGREE */}
          <div className="border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-zinc-200 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-950 text-white text-[10px] font-mono uppercase tracking-wider font-semibold">
                    Kardani-be-Karshenasi Track
                  </span>
                  <span className="text-xs font-mono text-zinc-500">2024 — Expected Feb 2027</span>
                </div>
                <h3 className="text-xl font-bold text-zinc-950 tracking-tight mt-1">
                  Bachelor of Science (B.Sc.) in Computer Engineering — Software
                </h3>
                <p className="text-xs text-zinc-600 font-mono mt-0.5">
                  Two-year post-A.Sc. continuation program • Dr. Shariaty Technical University, Tehran, Iran
                </p>
              </div>
              <div>
                <button
                  onClick={() => {
                    setActiveDocumentModal({
                      title: "B.Sc. Academic Transcript Record",
                      badge: "B.Sc. GPA: 19.16 / 20.00",
                      details: "Official Academic Record • 55 graded credits completed • Rank 1 cohort distinction.",
                      hasDualVersion: true,
                      englishSrc: "/bsc_transcript_en.png",
                      englishPdf: "/Reyhane_Javidi_BSc_Transcript_English.pdf",
                      englishDownloadLabel: "Download Unofficial English (PDF)",
                      persianSrc: "/bsc_transcript_scan.png",
                      persianPdf: "/bachelorDegreeNumbers.pdf",
                      persianDownloadLabel: "Download Original Scan (PDF)",
                    });
                    setTranscriptTab("en");
                  }}
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-medium transition-colors shadow-2xs cursor-pointer"
                >
                  <IconPaper className="w-3.5 h-3.5" />
                  <span>Inspect B.Sc. Transcript (Unofficial EN / Scan)</span>
                </button>
              </div>
            </div>

            <div className="border border-zinc-200 bg-zinc-50/60 p-4 text-xs text-zinc-700 leading-relaxed">
              <span className="font-bold text-zinc-950 uppercase tracking-wider font-mono text-[11px] block mb-1">
                Core CS &amp; AI Coursework (19.16 / 20.00 Cumulative GPA • 55 Graded Credits Passed)
              </span>
              Algorithm Design, Artificial Intelligence, AI Laboratory, Theory of Automata, Software Engineering, and IoT (<strong className="text-zinc-950">20.00 / 20</strong>); Probability &amp; Statistics (<strong className="text-zinc-950">19.50 / 20</strong>); Discrete Mathematics (<strong className="text-zinc-950">19.00 / 20</strong>). Complete course-by-course grades are viewable in the transcript modal.
            </div>
          </div>

          {/* 2. ASSOCIATE DEGREE */}
          <div className="border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-zinc-200 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-200 text-zinc-900 text-[10px] font-mono uppercase tracking-wider font-semibold">
                    Conferred Degree (70 Credits)
                  </span>
                  <span className="text-xs font-mono text-zinc-500">2022 — 2024</span>
                </div>
                <h3 className="text-xl font-bold text-zinc-950 tracking-tight mt-1">
                  Associate of Science (A.Sc.) in Computer Software Applications
                </h3>
                <p className="text-xs text-zinc-600 font-mono mt-0.5">
                  Department of Computer Engineering, Dr. Shariaty Technical University, Tehran, Iran
                </p>
              </div>
              <div>
                <button
                  onClick={() => {
                    setActiveDocumentModal({
                      title: "Associate Academic Transcript Record",
                      badge: "A.Sc. GPA: 18.96 / 20.00",
                      details: "Official Academic Record • 70 units completed • Conferred Degree (Feb 2024).",
                      hasDualVersion: true,
                      englishSrc: "/asc_transcript_en.png",
                      englishPdf: "/Reyhane_Javidi_Associate_Transcript_English.pdf",
                      englishDownloadLabel: "Download Unofficial English (PDF)",
                      persianSrc: "/asc_transcript_scan.png",
                      persianPdf: "/associateDegreeNumbers.pdf",
                      persianDownloadLabel: "Download Original Scan (PDF)",
                    });
                    setTranscriptTab("en");
                  }}
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-medium transition-colors shadow-2xs cursor-pointer"
                >
                  <IconPaper className="w-3.5 h-3.5" />
                  <span>Inspect Associate Transcript (Unofficial EN / Scan)</span>
                </button>
              </div>
            </div>

            <div className="border border-zinc-200 bg-zinc-50/60 p-4 text-xs text-zinc-700 leading-relaxed">
              <span className="font-bold text-zinc-950 uppercase tracking-wider font-mono text-[11px] block mb-1">
                Foundational CS &amp; Systems Coursework (18.96 / 20.00 Cumulative GPA • 70 Credits Conferred)
              </span>
              Data Structures, Advanced Programming, Database Systems, Digital Logic Circuits, Operating Systems Lab, and Final Capstone (<strong className="text-zinc-950">20.00 / 20</strong>); Computer Networks (<strong className="text-zinc-950">19.50 / 20</strong>); Network Security (<strong className="text-zinc-950">19.25 / 20</strong>). Full record available via the transcript button.
            </div>
          </div>
        </section>

        {/* 03. UNIVERSITY HONORS & ACADEMIC MENTORSHIP */}
        <section id="honors" className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#E30613] rounded-xs" />
              <h2 className="text-xs font-mono font-bold text-zinc-950 uppercase tracking-wider">
                03 // University Honors &amp; Academic Mentorship
              </h2>
            </div>
            <span className="text-xs text-zinc-500 font-mono">Formal Verification Records</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-zinc-200 bg-white p-6 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                  <span className="text-xs font-mono text-zinc-950 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                    <IconAward className="w-3.5 h-3.5 text-[#E30613]" />
                    <span>University Presidential Honor</span>
                  </span>
                  <span className="text-[10px] font-mono text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">
                    Ref: 5039/202/1615
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-950">
                  Presidential Letter of Commendation
                </h3>
                <p className="text-xs text-zinc-500 font-mono">
                  Conferred &amp; Sealed by President of Dr. Shariaty Technical University • 2026
                </p>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Formally awarded by university leadership in recognition of instructional excellence as Teaching Assistant in Game Development, recognizing collaborative academic contribution with faculty member Prof. Toktam Zoghi and dedicated mentorship of peer engineering students.
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-100">
                <button
                  onClick={() => {
                    setActiveDocumentModal({
                      title: "Presidential Letter of Commendation (Ref: 5039/202/1615)",
                      badge: "University President Seal",
                      details: "Official Letter of Commendation conferred by the President of Dr. Shariaty Technical University, recognizing exemplary teaching assistantship and mentorship in Game Development.",
                      hasDualVersion: true,
                      englishSrc: "/commendation_letter_en.png",
                      englishPdf: "/Reyhane_Javidi_Commendation_Letter_English.pdf",
                      englishDownloadLabel: "Download Unofficial English (PDF)",
                      persianSrc: "/letterOfCommendation.jpg",
                      persianPdf: "/letterOfCommendation.jpg",
                      persianDownloadLabel: "Download Original Parchment (JPG)",
                    });
                    setTranscriptTab("en");
                  }}
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-medium transition-colors shadow-2xs cursor-pointer"
                >
                  <IconPaper className="w-3.5 h-3.5" />
                  <span>Inspect Commendation Letter (Unofficial EN / Scan)</span>
                </button>
              </div>
            </div>

            <div className="border border-zinc-200 bg-white p-6 shadow-xs space-y-4 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                  <span className="text-xs font-mono text-zinc-950 font-bold uppercase tracking-wider flex items-center space-x-1.5">
                    <IconGraduation className="w-3.5 h-3.5 text-zinc-700" />
                    <span>Academic Affairs Certificate</span>
                  </span>
                  <span className="text-[10px] font-mono text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">
                    Term: Spring 2026 (Feb–Jul 2026)
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-950">
                  Teaching Assistant (TA) — Game Development
                </h3>
                <p className="text-xs text-zinc-500 font-mono">
                  Supervised by Prof. Toktam Zoghi • Department of Computer Engineering
                </p>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Designed practical course assignments, graded student code submissions with technical feedback, held weekly Q&amp;A and debugging office hours for 40+ students, and defined and evaluated final course capstone projects under Prof. Toktam Zoghi.
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-100">
                <button
                  onClick={() => {
                    setActiveDocumentModal({
                      title: "Teaching Assistant Verification Certificate",
                      badge: "Office of Academic Affairs Seal",
                      details: "Official certificate of teaching assistantship issued by Prof. Toktam Zoghi and authenticated with the seal of the Office of Academic Affairs, Dr. Shariaty Technical University.",
                      hasDualVersion: true,
                      englishSrc: "/ta_certificate_en.png",
                      englishPdf: "/Reyhane_Javidi_TA_Certificate_English.pdf",
                      englishDownloadLabel: "Download Unofficial English (PDF)",
                      persianSrc: "/teachingAssistantCertificate.png",
                      persianPdf: "/teachingAssistantCertificate.pdf",
                      persianDownloadLabel: "Download Original Certificate (PDF)",
                    });
                    setTranscriptTab("en");
                  }}
                  className="inline-flex items-center space-x-2 px-3.5 py-2 rounded bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-medium transition-colors shadow-2xs cursor-pointer"
                >
                  <IconPaper className="w-3.5 h-3.5" />
                  <span>Inspect TA Certificate (Unofficial EN / Scan)</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 04. SOFTWARE ENGINEERING PROJECTS */}
        <section id="engineering" className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#E30613] rounded-xs" />
              <h2 className="text-xs font-mono font-bold text-zinc-950 uppercase tracking-wider">
                04 // Software Engineering Projects
              </h2>
            </div>
            <Link
              href="/projects/"
              className="text-xs text-zinc-900 hover:text-zinc-600 flex items-center space-x-1 font-mono font-semibold"
            >
              <span>Explore All Projects</span>
              <IconChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="border border-zinc-200 bg-white p-6 sm:p-7 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-zinc-200 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-zinc-950 text-white text-[10px] font-mono uppercase tracking-wider font-semibold">
                    Full-Stack Web Systems
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-800 border border-zinc-200 text-[10px] font-mono">
                    Next.js 16 &amp; React 19
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-800 border border-zinc-200 text-[10px] font-mono">
                    Node.js / NestJS • PostgreSQL • Redis
                  </span>
                </div>
                <h3 className="text-xl font-bold text-zinc-950 tracking-tight mt-1.5">
                  Full-Stack Web Platforms &amp; Scalable Microservices Architecture
                </h3>
                <p className="text-xs text-zinc-600 font-mono mt-0.5">
                  Modern Web Engineering • Automated CI/CD • RESTful Service Architecture
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <a
                  href="https://github.com/reyhane-code"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded bg-zinc-950 text-white font-medium text-xs hover:bg-zinc-800 transition-colors shadow-2xs"
                >
                  <IconGithub className="w-3.5 h-3.5" />
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 border border-zinc-200 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 bg-white text-xs">
              <div className="p-4 space-y-1.5">
                <span className="font-bold text-zinc-950 font-mono text-[11px] block uppercase">1. Modern Frontend Architecture</span>
                <p className="text-zinc-600 leading-relaxed text-[11px]">
                  Built with Next.js 16 App Router, TypeScript, and Tailwind CSS. Static export architecture with zero layout shift, sub-second loads, and automated GitHub Actions CI/CD.
                </p>
              </div>

              <div className="p-4 space-y-1.5">
                <span className="font-bold text-zinc-950 font-mono text-[11px] block uppercase">2. Modular Backend Services</span>
                <p className="text-zinc-600 leading-relaxed text-[11px]">
                  Engineered layered microservices and RESTful APIs using Node.js and NestJS, enforcing strict dependency injection, request validation, and domain separation.
                </p>
              </div>

              <div className="p-4 space-y-1.5">
                <span className="font-bold text-zinc-950 font-mono text-[11px] block uppercase">3. Relational Data &amp; Caching</span>
                <p className="text-zinc-600 leading-relaxed text-[11px]">
                  Modeled relational database schemas in PostgreSQL with index optimization; integrated in-memory Redis stores for caching, session stores, and rate-limiting.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 05. TECHNICAL COMPETENCIES */}
        <section id="skills" className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#E30613] rounded-xs" />
              <h2 className="text-xs font-mono font-bold text-zinc-950 uppercase tracking-wider">
                05 // Technical Competencies
              </h2>
            </div>
            <span className="text-xs text-zinc-500 font-mono">Taxonomy of Capabilities</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-zinc-200 divide-y md:divide-y-0 md:divide-x divide-zinc-200 bg-white shadow-xs">
            <div className="p-5 space-y-3">
              <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-wider font-mono">AI &amp; Data Science</h3>
              <ul className="space-y-1.5 text-xs text-zinc-600">
                <li>• <strong className="text-zinc-900">Python</strong>, PyTorch, TorchVision</li>
                <li>• <strong className="text-zinc-900">Computer Vision</strong> &amp; Deep Learning</li>
                <li>• <strong className="text-zinc-900">Machine Learning</strong> &amp; Statistics</li>
                <li>• Scikit-Learn, <strong className="text-zinc-900">NumPy</strong>, SciPy</li>
              </ul>
            </div>

            <div className="p-5 space-y-3">
              <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-wider font-mono">Web &amp; Full-Stack Development</h3>
              <ul className="space-y-1.5 text-xs text-zinc-600">
                <li>• <strong className="text-zinc-900">Next.js 16</strong> (App Router, Static Export) &amp; React 19</li>
                <li>• <strong className="text-zinc-900">TypeScript</strong> &amp; JavaScript (ES6+)</li>
                <li>• <strong className="text-zinc-900">Tailwind CSS</strong>, Responsive UI/UX</li>
                <li>• <strong className="text-zinc-900">Node.js</strong>, NestJS, PostgreSQL &amp; Redis</li>
              </ul>
            </div>

            <div className="p-5 space-y-3">
              <h3 className="text-xs font-bold text-zinc-950 uppercase tracking-wider font-mono">Engineering &amp; Writing Tools</h3>
              <ul className="space-y-1.5 text-xs text-zinc-600">
                <li>• <strong className="text-zinc-900">Git</strong> &amp; GitHub Actions (CI/CD)</li>
                <li>• <strong className="text-zinc-900">Linux / Bash</strong> &amp; CLI Tooling</li>
                <li>• <strong className="text-zinc-900">LaTeX</strong> &amp; BibTeX</li>
                <li>• Vite, npm / pnpm</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 06. PROSPECTIVE ADVISORS & GRADUATE OUTREACH */}
        <section id="outreach" className="border border-zinc-200 bg-white p-8 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-200 pb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-zinc-100 border border-zinc-200 text-zinc-800 text-xs font-mono font-medium">
                <span className="w-2 h-2 bg-[#E30613] rounded-xs" />
                <span>Graduate Admissions &amp; Lab Outreach</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                Prospective Faculty &amp; Research Lab Inquiries
              </h2>
              <p className="text-sm text-zinc-600 max-w-2xl leading-relaxed">
                Expected to complete the B.Sc. in <strong className="text-zinc-950">Feb 2027</strong>. Primarily targeting <strong className="text-zinc-950">funded thesis-based M.Sc.</strong> (or <strong className="text-zinc-950">direct-entry Ph.D.</strong>) programs for <strong className="text-zinc-950">Fall 2027 or Spring 2028</strong> intake, seeking full <strong className="text-zinc-950">RA / TA or fellowship funding</strong>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 min-w-[240px]">
              <a
                href="mailto:reyhane.code@gmail.com?subject=Prospective%20Graduate%20Research%20Inquiry%20-%20Reyhane%20Javidi%20Alsaadi&body=Dear%20Reyhane,%0A%0AWe%20reviewed%20your%20academic%20portfolio...%0A%0ABest%20regards,"
                className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded bg-zinc-950 text-white font-medium text-xs hover:bg-zinc-800 transition-colors shadow-xs"
              >
                <IconMail className="w-4 h-4" />
                <span>Initiate Inquiry</span>
              </a>

              <a
                href="/Reyhane_Javidi_Alsaadi_CV.pdf"
                target="_blank"
                className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded bg-white text-zinc-900 border border-zinc-300 hover:border-zinc-950 hover:bg-zinc-50 text-xs font-medium transition-colors"
              >
                <IconDownload className="w-4 h-4 text-zinc-600" />
                <span>Download Academic CV (PDF)</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-zinc-200 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 bg-white text-xs text-zinc-600">
            <div className="p-4 space-y-1">
              <span className="font-bold text-zinc-950 font-mono text-[11px] block uppercase">Virtual Interview Availability</span>
              <p className="text-zinc-600 leading-relaxed text-[11px]">
                Available for virtual technical and academic interviews via Google Meet or Zoom — <strong>flexible across international time zones</strong> (including North America, Europe, East Asia, and Oceania).
              </p>
            </div>

            <div className="p-4 space-y-1">
              <span className="font-bold text-zinc-950 font-mono text-[11px] block uppercase">Academic Documents &amp; Scans</span>
              <p className="text-zinc-600 leading-relaxed text-[11px]">
                Unofficial English translations and original Persian university scans (transcripts, commendation letter, TA certificate) are inspectable in Section 02 &amp; 03 above; no document has been officially or sworn-translated yet.
              </p>
            </div>

            <div className="p-4 space-y-1">
              <span className="font-bold text-zinc-950 font-mono text-[11px] block uppercase">Languages &amp; Testing</span>
              <p className="text-zinc-600 leading-relaxed text-[11px]">
                <strong>English:</strong> Professional Academic Proficiency (IELTS Academic in preparation).<br />
                <strong>Persian (Farsi):</strong> Native Proficiency.
              </p>
            </div>

            <div className="p-4 space-y-1">
              <span className="font-bold text-zinc-950 font-mono text-[11px] block uppercase">Direct Communication</span>
              <p className="text-zinc-600 leading-relaxed text-[11px]">
                Direct primary contact: <a href="mailto:reyhane.code@gmail.com" className="text-zinc-950 underline font-mono font-medium">reyhane.code@gmail.com</a>.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* DOCUMENT INSPECTOR MODAL */}
      {activeDocumentModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm transition-all"
          onClick={() => setActiveDocumentModal(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92vh] flex flex-col bg-white border border-zinc-300 rounded-md overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 bg-zinc-50">
              <div className="flex items-center space-x-2 overflow-hidden">
                <span className="w-2 h-2 rounded-full bg-[#E30613] shrink-0" />
                <span className="text-xs font-mono text-zinc-950 font-bold uppercase tracking-wider truncate">
                  {activeDocumentModal.title}
                </span>
                {activeDocumentModal.badge && (
                  <span className="text-xs font-mono bg-zinc-200 px-2 py-0.5 rounded text-zinc-800 font-semibold whitespace-nowrap">
                    {activeDocumentModal.badge}
                  </span>
                )}
              </div>
              <button
                onClick={() => setActiveDocumentModal(null)}
                className="px-2.5 py-1 rounded bg-zinc-200 hover:bg-zinc-300 text-zinc-900 text-xs font-mono transition-colors shrink-0 cursor-pointer"
                aria-label="Close modal"
              >
                ✕ Close (Esc)
              </button>
            </div>

            {activeDocumentModal.hasDualVersion && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-zinc-100 border-b border-zinc-200">
                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => setTranscriptTab("en")}
                    className={`px-3 py-1.5 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${transcriptTab === "en"
                      ? "bg-zinc-950 text-white shadow-2xs font-semibold"
                      : "bg-white text-zinc-700 hover:bg-zinc-200 border border-zinc-300"
                      }`}
                  >
                    English Academic Translation (Unofficial)
                  </button>
                  <button
                    onClick={() => setTranscriptTab("fa")}
                    className={`px-3 py-1.5 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${transcriptTab === "fa"
                      ? "bg-zinc-950 text-white shadow-2xs font-semibold"
                      : "bg-white text-zinc-700 hover:bg-zinc-200 border border-zinc-300"
                      }`}
                  >
                    Original Persian Document
                  </button>
                </div>
              </div>
            )}

            <div className="overflow-auto p-4 flex items-center justify-center bg-zinc-100/90 h-[68vh] min-h-[380px] sm:min-h-[520px] max-h-[72vh] relative">
              <img
                src={
                  activeDocumentModal.hasDualVersion
                    ? transcriptTab === "en"
                      ? activeDocumentModal.englishSrc
                      : activeDocumentModal.persianSrc
                    : activeDocumentModal.src
                }
                alt={
                  activeDocumentModal.hasDualVersion
                    ? transcriptTab === "en"
                      ? "English Academic Translation"
                      : "Original Persian Document"
                    : activeDocumentModal.alt
                }
                className="max-w-full max-h-full object-contain rounded border border-zinc-200 shadow-sm bg-white"
                loading="eager"
              />
            </div>

            <div className="p-4 bg-white border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-0.5 text-xs text-zinc-700 max-w-xl">
                {activeDocumentModal.hasDualVersion ? (
                  transcriptTab === "en" ? (
                    <p className="leading-relaxed">
                      <strong className="text-zinc-950 font-semibold">Unofficial English Translation:</strong> Self-prepared for preliminary academic review; no documents have been officially or sworn-translated yet. The original Persian university record is viewable in the adjacent tab.
                    </p>
                  ) : (
                    <p className="leading-relaxed">
                      <strong className="text-zinc-950 font-semibold">Official University Document:</strong> Authentic original record issued and authenticated by Dr. Shariaty Technical University.
                    </p>
                  )
                ) : (
                  <p className="leading-relaxed">{activeDocumentModal.details}</p>
                )}
              </div>

              <div className="shrink-0">
                {activeDocumentModal.hasDualVersion ? (
                  <a
                    href={transcriptTab === "en" ? activeDocumentModal.englishPdf : activeDocumentModal.persianPdf}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2 rounded bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-medium transition-colors shadow-2xs cursor-pointer"
                  >
                    <IconDownload className="w-3.5 h-3.5 text-white" />
                    <span>
                      {transcriptTab === "en"
                        ? (activeDocumentModal.englishDownloadLabel || "Download Unofficial English (PDF)")
                        : (activeDocumentModal.persianDownloadLabel || "Download Original Document")}
                    </span>
                  </a>
                ) : (
                  activeDocumentModal.downloadUrl && (
                    <a
                      href={activeDocumentModal.downloadUrl}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-medium transition-colors shadow-2xs cursor-pointer"
                    >
                      <IconDownload className="w-3.5 h-3.5 text-white" />
                      <span>{activeDocumentModal.downloadLabel || "Download Document"}</span>
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
