import { FlutterCursor } from "@/components/ui/FlutterCursor";
import { Intro } from "@/components/layout/Intro";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { SITE_URL, profile } from "@/content/profile";
import "./globals.css";

// Type system: Bricolage Grotesque for display, Instrument Sans for everything else.
const body = Instrument_Sans({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const display = Bricolage_Grotesque({ variable: "--font-display-sans", subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap" });

const description =
  profile.summary;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kh Faiaz Hasan | Flutter Developer for Android, iOS and AI",
    template: "%s | Kh Faiaz Hasan",
  },
  description,
  keywords: ["Flutter Developer", "Mobile App Developer", "Android App Development", "iOS App Development", "AI Integration", "Remote Flutter Developer", "Firebase", "Bangladesh"],
  authors: [{ name: profile.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Kh Faiaz Hasan",
    title: "Kh Faiaz Hasan | Flutter Developer",
    description,
  },
  twitter: { card: "summary_large_image", title: "Kh Faiaz Hasan | Flutter Developer", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#edf6ff" };

// Runs before paint so a saved theme never flashes the default one.
const themeBoot = `try{var t=localStorage.getItem("theme");if(t==="sky"||t==="neon")document.documentElement.dataset.theme=t;if(t==="neon")document.querySelector('meta[name="theme-color"]')?.setAttribute("content","#100F0D");if(location.pathname!=="/"||location.hash||sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Flutter Developer",
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  image: `${SITE_URL}${profile.photoSquare}`,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "GC University Dhaka" },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["Flutter", "Dart", "Android", "iOS", "Firebase", "GitHub", "React", "REST APIs", "AI API Integration"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="sky" suppressHydrationWarning className={`${body.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <FlutterCursor />
        <Intro />
        {children}
      </body>
    </html>
  );
}
