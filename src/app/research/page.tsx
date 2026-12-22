import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { IconArrowLeft, IconMail } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Academic Interests | Reyhane Javidi Alsaadi",
  description:
    "Academic and technical interests in Computer Vision, Machine Learning, Efficient Deep Learning, and Software Systems by Reyhane Javidi Alsaadi.",
  alternates: {
    canonical: "https://reyhane-code.github.io/research/",
  },
};

export default function ResearchCatalogPage() {
  return (
    <main className="min-h-screen bg-[#fafaf9] text-zinc-900 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-4 border-b border-zinc-200 pb-6">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-xs font-mono text-zinc-500 hover:text-zinc-950 transition-colors"
        >
          <IconArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Author CV &amp; Dossier</span>
        </Link>
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-zinc-700">
            <span className="w-2 h-2 bg-[#E30613] rounded-xs" />
            <span>01 // ACADEMIC INTERESTS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
            Research Interests
          </h1>
        </div>
        <p className="text-sm text-zinc-600 max-w-2xl leading-relaxed">
          Areas of interest for graduate study (M.Sc. / direct-entry Ph.D.) in Computer Science and Computer Engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-6 border border-zinc-200 bg-white space-y-2 shadow-xs">
          <h2 className="font-bold text-zinc-950 text-base">Computer Vision</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Visual representation learning, image recognition under real-world distribution shifts, and practical vision pipelines.
          </p>
        </div>
        <div className="p-6 border border-zinc-200 bg-white space-y-2 shadow-xs">
          <h2 className="font-bold text-zinc-950 text-base">Machine Learning &amp; Efficient AI</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Statistical learning methods, model compression, and reliable inference under computational and memory constraints.
          </p>
        </div>
        <div className="p-6 border border-zinc-200 bg-white space-y-2 shadow-xs">
          <h2 className="font-bold text-zinc-950 text-base">Distributed Web Systems</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Scalable backend services, relational schema design, caching strategies, and automated CI/CD workflows.
          </p>
        </div>
        <div className="p-6 border border-zinc-200 bg-white space-y-2 shadow-xs">
          <h2 className="font-bold text-zinc-950 text-base">Applied Software Engineering</h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Clean system architecture, reproducible engineering workflows, and accessible user-facing software.
          </p>
        </div>
      </div>

      <div>
        <a
          href="mailto:reyhane.code@gmail.com?subject=Graduate%20Research%20Inquiry"
          className="inline-flex items-center space-x-2 px-4 py-2 rounded bg-zinc-950 text-white font-medium text-xs hover:bg-zinc-800 transition-colors"
        >
          <IconMail className="w-3.5 h-3.5" />
          <span>Contact for Academic Inquiries</span>
        </a>
      </div>
    </main>
  );
}
