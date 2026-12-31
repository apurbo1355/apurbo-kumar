import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL, education, profile } from "./data/portfolio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const siteTitle = "Apurbo Kumar | Researcher, Mathematics Trainer & Engineering Student";
const siteDescription =
  "Apurbo Kumar is an undergraduate researcher at BUET and IIT Guwahati working on artificial intelligence, machine learning, computer vision and engineering, with international roles in mathematical olympiads.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: siteTitle, template: "%s | Apurbo Kumar" },
  description: siteDescription,
  applicationName: "Apurbo Kumar",
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: { canonical: "/" },
  keywords: [
    "Apurbo Kumar",
    "AI researcher",
    "Machine Learning",
    "Computer Vision",
    "Deep Learning",
    "Mathematical Olympiad",
    "IMO 2026 Deputy Leader",
    "BUET",
    "IIT Guwahati",
    "Civil Engineering",
    "Research Portfolio",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: SITE_URL,
    siteName: "Apurbo Kumar",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Apurbo Kumar" }],
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07111f" },
    { media: "(prefers-color-scheme: light)", color: "#f4f7fb" },
  ],
};

/** Applies the saved theme before first paint so there is no flash. Dark is the default. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme")==="light"?"light":"dark";var e=document.documentElement;e.classList.remove("light","dark");e.classList.add(t);}catch(_){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}${profile.image}`,
  email: `mailto:${profile.email}`,
  jobTitle: "Undergraduate Researcher",
  description: profile.summary,
  affiliation: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.university })),
  knowsAbout: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Computer Vision", "Reinforcement Learning", "Mathematics", "Civil Engineering"],
  sameAs: [...profile.researchProfiles.map((p) => p.href), ...profile.socials.filter((s) => !s.href.startsWith("mailto:")).map((s) => s.href)],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
