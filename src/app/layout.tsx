import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  metadataBase: new URL("https://reyhane-code.github.io"),
  title: "Reyhane Javidi Alsaadi | Computer Engineering & Software Systems",
  description:
    "Computer Engineering Scholar (Rank 1, 19.16/20 GPA; B.Sc. expected Feb 2027) interested in Computer Vision, Machine Learning, and Full-Stack Software Systems. Seeking funded thesis-based M.Sc. or direct Ph.D. positions.",
  alternates: {
    canonical: "https://reyhane-code.github.io/",
  },
  keywords: [
    "Reyhane Javidi Alsaadi",
    "Computer Engineering",
    "Computer Vision",
    "Machine Learning",
    "Full-Stack Engineering",
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Redis",
    "Dr. Shariaty Technical University",
  ],
  authors: [{ name: "Reyhane Javidi Alsaadi", url: "mailto:reyhane.code@gmail.com" }],
  creator: "Reyhane Javidi Alsaadi",
  publisher: "Reyhane Javidi Alsaadi",
  openGraph: {
    title: "Reyhane Javidi Alsaadi | Computer Engineering & Software Systems",
    description:
      "Rank 1 Computer Engineering scholar (19.16/20 GPA; B.Sc. expected Feb 2027) seeking funded M.Sc. / direct Ph.D. research assistantships in Computer Vision & Software Systems.",
    url: "https://reyhane-code.github.io/",
    type: "website",
    siteName: "Reyhane Javidi Alsaadi - Academic Portfolio",
    locale: "en_US",
    images: [
      {
        url: "https://reyhane-code.github.io/reyhane-javidi.jpg",
        width: 750,
        height: 1000,
        type: "image/jpeg",
        alt: "Reyhane Javidi Alsaadi — Computer Engineering Scholar",
      },
      {
        url: "https://reyhane-code.github.io/reyhane-javidi.webp",
        width: 750,
        height: 1000,
        type: "image/webp",
        alt: "Reyhane Javidi Alsaadi — Computer Engineering Scholar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reyhane Javidi Alsaadi | Computer Engineering & Software Systems",
    description:
      "Rank 1 Computer Engineering scholar (19.16/20 GPA; B.Sc. expected Feb 2027) seeking funded M.Sc. / direct Ph.D. research assistantships in Computer Vision & Software Systems.",
    images: [
      {
        url: "https://reyhane-code.github.io/reyhane-javidi.jpg",
        alt: "Reyhane Javidi Alsaadi — Computer Engineering Scholar",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-full flex flex-col bg-[#fafaf9] text-zinc-900 selection:bg-zinc-950 selection:text-white">
        {/* Printable Academic CV for Ctrl+P / Browser Print */}
        <div className="hidden print:block print:w-full print:m-0 print:p-0 print-cv-container" aria-hidden="true">
          <div className="print-cv-page">
            <img src="/cv_print_p1.png" alt="Reyhane Javidi Alsaadi Academic CV - Page 1" className="w-full h-auto block" />
          </div>
        </div>

        <div className="flex-1 flex flex-col print:hidden">
          <Navbar />
          <div className="flex-1 bg-[#fafaf9]">{children}</div>
          <Footer />
          <BackToTop />
        </div>
      </body>
    </html>
  );
}
